"use strict";

const quizKey = "tells-408-practice-v1";

function readPractice() {
  try {
    const saved = JSON.parse(studyStorage.read(quizKey) || "{}");
    const history = Object.fromEntries(Object.entries(saved.history || {}).filter(([id, value]) => quizById.has(id) &&
      Number.isInteger(value?.tries) && Number.isInteger(value.correct) && value.tries >= value.correct));
    const round = saved.round;
    if (round && Array.isArray(round.ids) && round.ids.length && round.ids.every(id => quizById.has(id)) &&
      Number.isInteger(round.cursor) && round.cursor >= 0 && round.cursor < round.ids.length && round.answers && round.drafts) {
      return { history, round: { ...round, marks: round.marks || {} } };
    }
    return { history, round: null };
  } catch {
    return { history: {}, round: null };
  }
}

let practiceState = readPractice();

function savePractice() {
  studyStorage.write(quizKey, practiceState);
}

function recordPracticeResult(id, right) {
  const record = practiceState.history[id] || { tries: 0, correct: 0 };
  practiceState.history[id] = { tries: record.tries + 1, correct: record.correct + Number(right), wrong: !right };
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
  if (params) {
    $("practice-mode").value = params.get("mode") === "wrong" ? "wrong" : "normal";
    const kind = params.get("kind");
    $("practice-kind").value = Object.hasOwn(problemTypes, kind) ? kind : "";
  }
  renderPracticeCoverage();
}

function eligibleQuestions() {
  const subject = $("practice-subject").value;
  const chapter = $("practice-chapter").value;
  const topic = $("practice-topic").value;
  const wrong = $("practice-mode").value === "wrong";
  const kind = $("practice-kind").value;
  return quizItems.filter(q => (!kind || q.kind === kind) && (!subject || q.subject.slug === subject) && (!chapter || q.chapterId === chapter) &&
    (!topic || q.topicId === topic) && (!wrong || practiceState.history[q.id]?.wrong));
}

function renderPracticeCoverage() {
  const history = Object.values(practiceState.history);
  const wrong = history.filter(record => record.wrong).length;
  const attempts = history.reduce((n, record) => n + record.tries, 0);
  const correct = history.reduce((n, record) => n + record.correct, 0);
  $("practice-counts").innerHTML = `<div><b>${quizItems.length}</b><span>训练题</span></div><div><b>${history.length}</b><span>已评分</span></div>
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
  practiceState.round = { ids: picked.map(q => q.id), cursor: 0, answers: {}, drafts: {}, marks: {}, summary: false };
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
  const graded = round.ids.filter(id => Object.hasOwn(round.answers,id)).map(id => {
    const item = quizById.get(id);
    return { score: scoreQuestion(item, round.answers[id], round.marks[id]), points: item.points };
  });
  const pending = graded.filter(result => result.score.pending).length;
  const correct = graded.filter(result => !result.score.pending && result.score.earned === result.points).length;
  if (round.summary) {
    container.innerHTML = `<section class="panel practice-question">
      <h3 id="practice-stem" tabindex="-1">本轮结果</h3>
      <p>已答 ${count} / ${round.ids.length}，答对 ${correct} 题，未得满分 ${count - correct - pending} 题${pending ? `，待自评 ${pending} 题` : ""}。</p>
      <div class="practice-controls"><button class="quiet-button" data-quiz="return">返回题目</button>
      <button class="quiet-button" data-quiz="wrong">筛选待重做错题</button></div>
    </section>`;
  } else {
    const item = quizById.get(round.ids[round.cursor]);
    const submitted = Object.hasOwn(round.answers,item.id);
    const chosen = submitted ? round.answers[item.id] : round.drafts[item.id];
    const score = submitted ? scoreQuestion(item, chosen, round.marks[item.id]) : null;
    const feedback = submitted ? questionFeedback(item, chosen, round.marks[item.id], score, 'data-quiz="manual"') : "";
    container.innerHTML = `<section class="panel practice-question">
      <div class="practice-kicker"><span>${item.subject.name} · ${item.topic.title} · ${problemTypes[item.kind]}</span><span>第 ${round.cursor + 1} / ${round.ids.length} 题 · 已答 ${count}</span></div>
      <h3 id="practice-stem" tabindex="-1">${htmlText(item.title || item.stem)}</h3>
      ${item.title ? `<p>${htmlText(item.stem)}</p>` : ""}
      ${questionResponse(item, chosen, submitted, "practice-answer")}${feedback}
      <div class="practice-controls">
        <button class="quiet-button" data-quiz="previous" ${round.cursor ? "" : "disabled"}>上一题</button>
        <button class="play-button" data-quiz="grade" ${submitted || !answerPresent(item, chosen) ? "disabled" : ""}>提交答案</button>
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
  window.addEventListener("studychange", ({ detail }) => {
    if (detail !== null && detail !== quizKey) return;
    practiceState = readPractice();
    if ($("practice").hidden) return;
    renderPracticeCoverage();
    renderPracticeRound();
  });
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
  $("practice-kind").addEventListener("change", renderPracticeCoverage);
  $("practice-start").addEventListener("click", startPractice);
  $("practice-round").addEventListener("input", event => {
    if (event.target.name !== "practice-answer") return;
    const round = practiceState.round;
    const id = round.ids[round.cursor];
    if (Object.hasOwn(round.answers,id)) return;
    const item = quizById.get(id);
    round.drafts[id] = updateDraft(item, round.drafts[id], event.target);
    $("practice-round").querySelector('[data-quiz="grade"]').disabled = !answerPresent(item, round.drafts[id]);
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
        const item = quizById.get(id);
        if (Object.hasOwn(round.answers,id) || !answerPresent(item, round.drafts[id])) return;
        const chosen = round.drafts[id];
        round.answers[id] = chosen;
        const score = scoreQuestion(item, chosen);
        if (!score.pending) recordPracticeResult(id, score.earned === item.points);
        renderPracticeCoverage();
        break;
      }
      case "manual": {
        const id = round.ids[round.cursor];
        const item = quizById.get(id);
        if (!Object.hasOwn(round.answers,id) || !scoreQuestion(item, round.answers[id], round.marks[id]).pending) return;
        const marks = readManualScores($("practice-round"));
        if (!marks) return;
        round.marks[id] = { ...round.marks[id], ...marks };
        const score = scoreQuestion(item, round.answers[id], round.marks[id]);
        if (!score.pending) recordPracticeResult(id, score.earned === item.points);
        renderPracticeCoverage();
        break;
      }
    }
    savePractice();
    renderPracticeRound(true);
  });
}
