"use strict";

const mockKey = "tells-408-mocks-v1";
const papersById = new Map(mockPapers.map(paper => [paper.id, paper]));

function loadMockStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(mockKey) || "{}");
    const attempts = Object.fromEntries(Object.entries(saved.attempts || {}).filter(([id, attempt]) =>
      papersById.has(id) && Number.isFinite(attempt?.start) && Number.isFinite(attempt.deadline) &&
      attempt.deadline > attempt.start && attempt.answers && attempt.marks && attempt.flags && attempt.recorded));
    const active = attempts[saved.active] && !attempts[saved.active].submitted ? saved.active : null;
    return { active, attempts };
  } catch {
    return { active: null, attempts: {} };
  }
}

let mocks = loadMockStore();
let selectedPaper = mockPapers[0]?.id;

function saveMock() {
  try { localStorage.setItem(mockKey, JSON.stringify(mocks)); }
  catch { /* Keep working in the current tab when browser storage is unavailable. */ }
}

function currentMock() { return mocks.attempts[selectedPaper]; }

function formatExamTime(seconds) {
  const count = Math.max(0, seconds);
  return `${Math.floor(count / 60)}:${String(count % 60).padStart(2,"0")}`;
}

function examChoiceOrder(item) {
  if (item.kind !== "choice") return undefined;
  const seed = Array.from(item.stem).reduce((value, char) =>
    (Math.imul(value, 31) + char.codePointAt(0)) >>> 0, 0);
  const order = [0, 1, 2, 3];
  // Keep display order stable across reloads without changing saved option IDs.
  for (let i = order.length - 1; i > 0; i--) {
    const j = (seed >>> (3 * i)) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function startMock() {
  if (mocks.active) return;
  const minutes = Number($("mock-minutes").value);
  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
    $("mock-message").textContent = "计时长度必须为 1–180 分钟。";
    $("mock-minutes").focus();
    return;
  }
  const start = Date.now();
  mocks.attempts[selectedPaper] = {
    start, deadline: start + minutes * 60000, cursor: 0, submitted: null,
    answers: {}, marks: {}, flags: {}, recorded: {}, reason: null, reviewing: false,
  };
  mocks.active = selectedPaper;
  $("mock-message").textContent = "";
  saveMock();
  renderMock(true);
}

function examAnswered(paper, attempt) {
  return paper.ids.filter(id => answerPresent(quizById.get(id), attempt.answers[id])).length;
}

function storeExamQuestion(id, attempt) {
  if (attempt.recorded[id]) return;
  const item = quizById.get(id);
  const score = scoreQuestion(item, attempt.answers[id], attempt.marks[id]);
  if (score.pending) return;
  recordPracticeResult(id, score.earned === item.points);
  attempt.recorded[id] = true;
}

function submitMock(reason) {
  const id = mocks.active;
  if (!id) return;
  const attempt = mocks.attempts[id];
  if (attempt.submitted) return;
  if (Date.now() >= attempt.deadline) reason = "timeout";
  const newer = loadMockStore().attempts[id];
  if (newer?.start === attempt.start && newer.submitted) {
    mocks = loadMockStore();
    if (!$("mock").hidden) renderMock();
    return;
  }
  attempt.submitted = Math.min(Date.now(), attempt.deadline);
  attempt.reason = reason;
  attempt.reviewing = false;
  for (const question of papersById.get(id).ids) storeExamQuestion(question, attempt);
  mocks.active = null;
  savePractice();
  saveMock();
  const dialog = $("mock-submit-dialog");
  if (dialog.open) dialog.close();
  if (!$("mock").hidden) renderMock(true);
}

function checkMockClock() {
  if (mocks.active) {
    const remaining = Math.ceil((mocks.attempts[mocks.active].deadline - Date.now()) / 1000);
    if (remaining <= 0) submitMock("timeout");
    else if ($("mock-clock")) {
      $("mock-clock").textContent = formatExamTime(remaining);
      $("mock-clock").classList.toggle("low-time", remaining <= 300);
    }
  }
}

function renderMock(focus = false) {
  const paper = papersById.get(selectedPaper);
  const attempt = currentMock();
  const running = Boolean(mocks.active);
  const menu = $("mock-paper");
  menu.value = selectedPaper;
  menu.disabled = running;
  $("mock-minutes").disabled = running;
  $("mock-start").hidden = running;
  $("mock-start").textContent = attempt?.submitted ? "重做本卷" : "开始计时";
  const target = $("mock-round");
  if (!attempt) {
    target.innerHTML = '<div class="panel practice-empty">选择卷别和时长，开始计时后可在答题卡中自由切题。手动交卷或时间用完后开放解析。</div>';
    return;
  }
  const answered = examAnswered(paper, attempt);
  const elapsed = attempt.submitted ? formatExamTime(Math.ceil((attempt.submitted - attempt.start) / 1000)) : "";
  const scores = attempt.submitted ? paper.ids.map(id => {
    const item = quizById.get(id);
    return { id, item, ...scoreQuestion(item, attempt.answers[id], attempt.marks[id]) };
  }) : [];
  const earned = scores.reduce((sum, score) => sum + score.earned, 0);
  const pending = scores.reduce((sum, score) => sum + score.pending, 0);
  const summary = attempt.submitted
    ? `<section class="panel mock-result">
        <h3 id="mock-result-heading" tabindex="-1">${paper.title} · ${attempt.reason === "timeout" ? "时间到，已自动交卷" : "已交卷"}</h3>
        <p>用时 ${elapsed}，已作答 ${answered} / ${paper.ids.length} 题。</p>
        <div class="mock-score"><strong>${earned} / ${paper.points}</strong><span>${pending ? `已评得分 · 另有 ${pending} 分书写部分待自评` : "总分（含已提交的自评分）"}</span></div>
        <div class="mock-subject-scores">${reviewSubjects.map(subject => {
          const group = scores.filter(score => score.item.subject === subject);
          return `<span>${subject.name} ${group.reduce((n,s) => n+s.earned,0)} / ${group.reduce((n,s) => n+s.item.points,0)}</span>`;
        }).join("")}</div>
        <div class="practice-controls"><button class="play-button" data-mock="review">${attempt.reviewing ? "收起解析" : "查看试卷解析"}</button>
          <a class="quiet-button" href="#practice?mode=wrong">进入错题重做</a></div>
      </section>`
    : `<section class="panel mock-timer"><div><strong>${paper.title}</strong><p id="mock-answered">已作答 ${answered} / ${paper.ids.length} 题</p></div>
        <output id="mock-clock" aria-label="剩余时间">${formatExamTime(Math.ceil((attempt.deadline-Date.now())/1000))}</output>
        <button class="play-button" data-mock="submit">交卷</button></section>`;
  if (attempt.submitted && !attempt.reviewing) {
    target.innerHTML = summary;
    if (focus) $("mock-result-heading").focus({ preventScroll: true });
    return;
  }
  const item = quizById.get(paper.ids[attempt.cursor]);
  const order = examChoiceOrder(item);
  const submitted = Boolean(attempt.submitted);
  const score = submitted ? scores[attempt.cursor] : null;
  const palette = `<section class="panel mock-palette"><h3>答题卡</h3><div>${paper.ids.map((id,i) => {
    const question = quizById.get(id);
    const state = !submitted ? answerPresent(question,attempt.answers[id]) ? "filled" : "" :
      scores[i].pending ? "pending" : scores[i].earned === question.points ? "filled" : "incorrect";
    return `<button type="button" class="mock-number ${state}" data-mock="jump" data-index="${i}" aria-pressed="${i === attempt.cursor}" aria-label="第 ${i+1} 题${attempt.flags[id] ? "，已标记" : ""}">${i+1}${attempt.flags[id] ? "·" : ""}</button>`;
  }).join("")}</div></section>`;
  target.innerHTML = summary + `<div class="mock-workspace"><section class="panel practice-question">
    <div class="practice-kicker"><span>${item.subject.name} · ${problemTypes[item.kind]}</span><span>第 ${attempt.cursor + 1} / ${paper.ids.length} 题 · ${item.points} 分</span></div>
    <h3 id="mock-stem" tabindex="-1">${htmlText(item.title || item.stem)}</h3>${item.title ? `<p>${htmlText(item.stem)}</p>` : ""}
    ${questionResponse(item, attempt.answers[item.id], submitted, "mock-answer", order)}
    ${submitted ? questionFeedback(item, attempt.answers[item.id], attempt.marks[item.id], score, 'data-mock="manual"', order) : ""}
    <div class="practice-controls">
      <button class="quiet-button" data-mock="previous" ${attempt.cursor ? "" : "disabled"}>上一题</button>
      <button class="quiet-button" data-mock="next" ${attempt.cursor < paper.ids.length - 1 ? "" : "disabled"}>下一题</button>
      ${submitted ? "" : `<button class="quiet-button" data-mock="flag" aria-pressed="${Boolean(attempt.flags[item.id])}">${attempt.flags[item.id] ? "取消标记" : "标记此题"}</button>`}
    </div>
  </section>${palette}</div>`;
  if (focus) $("mock-stem").focus({ preventScroll: true });
}

function openMock(params) {
  selectedPaper = mocks.active || (papersById.has(params.get("paper")) ? params.get("paper") : selectedPaper);
  $("mock-minutes").value = papersById.get(selectedPaper).minutes;
  if (!$("mock-paper").options.length) $("mock-paper").replaceChildren(...mockPapers.map(paper => new Option(paper.title, paper.id)));
  $("mock-message").textContent = "";
  checkMockClock();
  renderMock();
}

function setupMock() {
  $("mock-paper").addEventListener("change", event => {
    if (mocks.active) return;
    selectedPaper = event.target.value;
    $("mock-minutes").value = papersById.get(selectedPaper).minutes;
    $("mock-message").textContent = "";
    renderMock();
  });
  $("mock-start").addEventListener("click", startMock);
  $("mock-confirm").addEventListener("click", () => submitMock("manual"));
  $("mock-round").addEventListener("input", event => {
    if (event.target.name !== "mock-answer" || !mocks.active) return;
    const attempt = currentMock();
    if (Date.now() >= attempt.deadline) { submitMock("timeout"); return; }
    const paper = papersById.get(selectedPaper);
    const id = paper.ids[attempt.cursor];
    attempt.answers[id] = updateDraft(quizById.get(id), attempt.answers[id], event.target);
    const button = $("mock-round").querySelector(`[data-index="${attempt.cursor}"]`);
    $("mock-answered").textContent = `已作答 ${examAnswered(paper, attempt)} / ${paper.ids.length} 题`;
    button.classList.toggle("filled", answerPresent(quizById.get(id), attempt.answers[id]));
    saveMock();
  });
  $("mock-round").addEventListener("click", event => {
    const button = event.target.closest("button[data-mock]");
    if (!button) return;
    const attempt = currentMock();
    const paper = papersById.get(selectedPaper);
    if (mocks.active && Date.now() >= attempt.deadline) { submitMock("timeout"); return; }
    const id = paper.ids[attempt.cursor];
    switch (button.dataset.mock) {
      case "submit":
        $("mock-submit-count").textContent = `已作答 ${examAnswered(paper, attempt)} / ${paper.ids.length} 题。交卷后将开放解析，答卷不再改动。`;
        $("mock-submit-dialog").showModal();
        return;
      case "jump": attempt.cursor = Number(button.dataset.index); break;
      case "previous": attempt.cursor--; break;
      case "next": attempt.cursor++; break;
      case "flag": attempt.flags[id] = !attempt.flags[id]; break;
      case "review": attempt.reviewing = !attempt.reviewing; break;
      case "manual": {
        const marks = readManualScores($("mock-round"));
        if (!marks) return;
        attempt.marks[id] = { ...attempt.marks[id], ...marks };
        storeExamQuestion(id, attempt);
        savePractice();
        break;
      }
    }
    saveMock();
    renderMock(true);
  });
  setInterval(checkMockClock, 400);
  window.addEventListener("storage", event => {
    if (event.key !== mockKey) return;
    mocks = loadMockStore();
    if (mocks.active) selectedPaper = mocks.active;
    if (!$("mock").hidden) renderMock();
  });
}
