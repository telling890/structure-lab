"use strict";

const quizTopics = new Map(reviewSubjects.flatMap(subject => subject.chapters.flatMap((chapter, index) => chapter.topics.map(topic =>
  [topic.id, { subject, chapter, chapterId: String(index + 1), topic }]))));
const quizItems = [...quizTopics].flatMap(([id, context], topicIndex) => reviewData.questions[id].map(([stem, source, explanation], index) => {
  const options = [...source];
  const answer = (7 * topicIndex + index + 2) % options.length;
  [options[0], options[answer]] = [options[answer], options[0]];
  return { id: `${id}-q${index + 1}`, topicId: id, stem, options, answer, explanation, ...context };
}));
const quizById = new Map(quizItems.map(item => [item.id, item]));
const quizKey = "tells-408-practice-v1";

function readPractice() {
  try {
    const saved = JSON.parse(localStorage.getItem(quizKey) || "{}");
    const history = Object.fromEntries(Object.entries(saved.history || {}).filter(([id, value]) => quizById.has(id) &&
      Number.isInteger(value?.tries) && Number.isInteger(value.correct) && value.tries >= value.correct));
    const round = saved.round;
    if (round && Array.isArray(round.ids) && round.ids.length && round.ids.every(id => quizById.has(id)) &&
      Number.isInteger(round.cursor) && round.cursor >= 0 && round.cursor < round.ids.length && round.answers && round.drafts) {
      return { history, round };
    }
    return { history, round: null };
  } catch {
    return { history: {}, round: null };
  }
}

const practiceState = readPractice();

function savePractice() {
  try { localStorage.setItem(quizKey, JSON.stringify(practiceState)); }
  catch { /* The current tab still retains its in-memory answers. */ }
}

function practiceSelect(id, options, current) {
  const field = $(id);
  const selected = current ?? field.value;
  field.replaceChildren(...options.map(([value, label]) => new Option(label, value)));
  if (options.some(([value]) => value === selected)) field.value = selected;
}

function syncPracticeFilters(params = null) {
  const topic = params && quizTopics.get(params.get("topic"));
  const subjectName = topic?.subject.slug ?? params?.get("subject");
  practiceSelect("practice-subject", [["","四科混练"], ...reviewSubjects.map(s => [s.slug,s.name])], subjectName);
  const subject = reviewSubjects.find(s => s.slug === $("practice-subject").value);
  const chapters = subject ? subject.chapters.map((c,i) => [String(i+1),c.title]) : [];
  practiceSelect("practice-chapter", [["","全部章节"], ...chapters], topic?.chapterId ?? params?.get("chapter"));
  const chapter = $("practice-chapter").value;
  const topics = [...quizTopics].filter(([,c]) => (!subject || c.subject === subject) && (!chapter || c.chapterId === chapter))
    .filter(() => subject).map(([id,c]) => [id,c.topic.title]);
  practiceSelect("practice-topic", [["","全部考点"], ...topics], topic?.topic.id ?? params?.get("topic"));
  $("practice-chapter").disabled = !subject;
  $("practice-topic").disabled = !subject;
  if (params) $("practice-mode").value = params.get("mode") === "wrong" ? "wrong" : "normal";
  renderPracticeCoverage();
}

function eligibleQuestions() {
  const subject = $("practice-subject").value;
  const chapter = $("practice-chapter").value;
  const topic = $("practice-topic").value;
  const wrong = $("practice-mode").value === "wrong";
  return quizItems.filter(q => (!subject || q.subject.slug === subject) && (!chapter || q.chapterId === chapter) &&
    (!topic || q.topicId === topic) && (!wrong || practiceState.history[q.id]?.wrong));
}

function renderPracticeCoverage() {
  const history = Object.values(practiceState.history);
  const wrong = history.filter(record => record.wrong).length;
  const attempts = history.reduce((n, record) => n + record.tries, 0);
  const correct = history.reduce((n, record) => n + record.correct, 0);
  $("practice-counts").innerHTML = `<div><b>${quizItems.length}</b><span>选择题</span></div><div><b>${history.length}</b><span>已做过</span></div>
    <div><b>${wrong}</b><span>待重做错题</span></div><div><b>${attempts ? Math.round(100 * correct / attempts) + "%" : "—"}</b><span>答题正确率</span></div>`;
  const eligible = eligibleQuestions().length;
  $("practice-eligible").textContent = `符合条件 ${eligible} 题`;
  $("practice-start").disabled = !eligible;
}

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const order = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[order]] = [copy[order], copy[i]];
  }
  return copy;
}

function balancedRound(items, length) {
  const queues = reviewSubjects.map(subject => shuffled(items.filter(item => item.subject === subject)));
  const result = [];
  while (result.length < length && queues.some(queue => queue.length)) {
    for (const queue of queues) if (queue.length && result.length < length) result.push(queue.pop());
  }
  return result;
}

function startPractice() {
  const items = eligibleQuestions();
  if (!items.length) return;
  const size = $("practice-length").value === "all" ? items.length : Math.min(Number($("practice-length").value), items.length);
  const picked = balancedRound(items, size);
  practiceState.round = { ids: picked.map(q => q.id), cursor: 0, answers: {}, drafts: {}, summary: false };
  savePractice();
  renderPracticeRound(true);
}

function renderPracticeRound(focus = false) {
  const container = $("practice-round");
  const round = practiceState.round;
  if (!round) {
    container.innerHTML = '<div class="panel practice-empty">选定范围后，点击「开始练习」。每题提交后会显示答案和解析。</div>';
    return;
  }
  const count = round.ids.filter(id => Object.hasOwn(round.answers,id)).length;
  const correct = round.ids.filter(id => round.answers[id] === quizById.get(id).answer).length;
  if (round.summary) {
    container.innerHTML = `<section class="panel practice-question">
      <h3 id="practice-stem" tabindex="-1">本轮结果</h3>
      <p>已答 ${count} / ${round.ids.length}，答对 ${correct} 题，答错 ${count - correct} 题。</p>
      <div class="practice-controls"><button class="quiet-button" data-quiz="return">返回题目</button>
      <button class="quiet-button" data-quiz="wrong">筛选待重做错题</button></div>
    </section>`;
  } else {
    const item = quizById.get(round.ids[round.cursor]);
    const submitted = Object.hasOwn(round.answers,item.id);
    const chosen = submitted ? round.answers[item.id] : round.drafts[item.id];
    const feedback = submitted ? `<div class="quiz-feedback ${chosen === item.answer ? "correct" : "incorrect"}" role="status">
      <strong>${chosen === item.answer ? "回答正确" : "回答错误"} · 答案 ${"ABCD"[item.answer]}</strong><p>${htmlText(item.explanation)}</p>
      <a href="#review?subject=${item.subject.slug}&topic=${item.topicId}">查看考点及对应实验 ${icon("chevron-right")}</a></div>` : "";
    container.innerHTML = `<section class="panel practice-question">
      <div class="practice-kicker"><span>${item.subject.name} · ${item.topic.title}</span><span>第 ${round.cursor + 1} / ${round.ids.length} 题 · 已答 ${count}</span></div>
      <h3 id="practice-stem" tabindex="-1">${htmlText(item.stem)}</h3>
      <fieldset class="quiz-options" ${submitted ? "disabled" : ""}><legend class="sr-only">选择一个答案</legend>
        ${item.options.map((option,i) => `<label class="quiz-option ${submitted && i === item.answer ? "right" : submitted && i === chosen ? "wrong" : ""}">
          <input type="radio" name="practice-answer" value="${i}" ${i === chosen ? "checked" : ""}><span>${"ABCD"[i]}</span><span>${htmlText(option)}</span>
        </label>`).join("")}
      </fieldset>${feedback}
      <div class="practice-controls">
        <button class="quiet-button" data-quiz="previous" ${round.cursor ? "" : "disabled"}>上一题</button>
        <button class="play-button" data-quiz="grade" ${submitted || chosen === undefined ? "disabled" : ""}>提交答案</button>
        ${round.cursor + 1 < round.ids.length ? '<button class="quiet-button" data-quiz="next">下一题</button>' : '<button class="quiet-button" data-quiz="summary">本轮结果</button>'}
      </div>
    </section>`;
  }
  if (focus) $("practice-stem").focus({ preventScroll: true });
}

function openPractice(params) {
  syncPracticeFilters(params);
  renderPracticeRound();
}

function setupPractice() {
  $("practice-subject").addEventListener("change", () => {
    $("practice-chapter").value = "";
    $("practice-topic").value = "";
    syncPracticeFilters();
  });
  $("practice-chapter").addEventListener("change", () => {
    $("practice-topic").value = "";
    syncPracticeFilters();
  });
  $("practice-topic").addEventListener("change", renderPracticeCoverage);
  $("practice-mode").addEventListener("change", renderPracticeCoverage);
  $("practice-start").addEventListener("click", startPractice);
  $("practice-round").addEventListener("change", event => {
    if (event.target.name !== "practice-answer") return;
    const round = practiceState.round;
    round.drafts[round.ids[round.cursor]] = Number(event.target.value);
    $("practice-round").querySelector('[data-quiz="grade"]').disabled = false;
    savePractice();
  });
  $("practice-round").addEventListener("click", event => {
    const button = event.target.closest("button[data-quiz]");
    if (!button) return;
    const round = practiceState.round;
    switch (button.dataset.quiz) {
      case "previous": round.cursor--; break;
      case "next": round.cursor++; break;
      case "summary": round.summary = true; break;
      case "return": round.summary = false; break;
      case "wrong":
        syncPracticeFilters(new URLSearchParams({ mode: "wrong", subject: "", chapter: "", topic: "" }));
        $("practice-mode").focus();
        return;
      case "grade": {
        const id = round.ids[round.cursor];
        if (Object.hasOwn(round.answers,id) || !Object.hasOwn(round.drafts,id)) return;
        const chosen = round.drafts[id];
        round.answers[id] = chosen;
        const right = chosen === quizById.get(id).answer;
        const record = practiceState.history[id] || { tries: 0, correct: 0 };
        practiceState.history[id] = { tries: record.tries + 1, correct: record.correct + Number(right), wrong: !right };
        renderPracticeCoverage();
        break;
      }
    }
    savePractice();
    renderPracticeRound(true);
  });
}
