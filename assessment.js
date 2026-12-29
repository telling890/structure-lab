"use strict";

const quizTopics = new Map(reviewSubjects.flatMap(subject => subject.chapters.flatMap((chapter, index) => chapter.topics.map(topic =>
  [topic.id, { subject, chapter, chapterId: String(index + 1), topic }]))));
const choices = [...quizTopics].flatMap(([id, context], topicIndex) => reviewData.questions[id].map(([stem, source, explanation], index) => {
  const options = [...source];
  const answer = (7 * topicIndex + index + 2) % options.length;
  [options[0], options[answer]] = [options[answer], options[0]];
  return { kind: "choice", id: `${id}-q${index + 1}`, topicId: id, stem, options, answer, explanation, points: 2, ...context };
}));
const problemTypes = { choice: "单项选择", calculation: "计算题", comprehensive: "综合题" };
const writtenQuestions = Object.entries({ calculation: reviewData.written.calculations, comprehensive: reviewData.written.comprehensive })
  .flatMap(([kind, problems]) => problems.map(({ id, topic, title, stem, parts, explanation }) => ({
    id, topicId: topic, title, stem, parts, explanation, kind,
    points: parts.reduce((n, part) => n + part.points, 0),
    ...quizTopics.get(topic),
  })));
const quizItems = [...choices, ...writtenQuestions];
const quizById = new Map(quizItems.map(item => [item.id, item]));
const mockPapers = reviewData.written.papers.map(paper => {
  const ids = [...paper.choice, ...paper.written];
  return { ...paper, ids, points: ids.reduce((n,id) => n + quizById.get(id).points, 0) };
});

function normalizedNumber(raw) {
  const text = String(raw ?? "").normalize("NFKC").trim().replace(/[−–]/g, "-");
  if (/^-?0x[\da-f]+$/i.test(text)) return text.startsWith("-") ? -Number(text.slice(1)) : Number(text);
  if (/^-?0b[01]+$/i.test(text)) return text.startsWith("-") ? -Number(text.slice(1)) : Number(text);
  const decimal = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
  if (decimal.test(text)) return Number(text);
  const parts = text.split("/").map(value => value.trim());
  if (parts.length === 2 && parts.every(value => decimal.test(value)) && Number(parts[1]) !== 0) return Number(parts[0]) / Number(parts[1]);
  return NaN;
}

function matchesNumber(raw, correct) {
  const value = normalizedNumber(raw);
  return Number.isFinite(value) && Math.abs(value - correct) <= 1e-8;
}

function matchesSequence(raw, expected) {
  const value = String(raw ?? "").normalize("NFKC").replace(/[()[\]{}]/g, "").trim().split(/[\s,，、;；→]+/).filter(Boolean);
  return value.length === expected.length && value.every((token, i) => matchesNumber(token, expected[i]));
}

function answerPresent(item, draft) {
  return item.kind === "choice" ? Number.isInteger(draft) && draft >= 0 && draft < item.options.length
    : Array.isArray(draft) && draft.some(value => typeof value === "string" && value.trim());
}

function scoreQuestion(item, draft, marks) {
  if (item.kind === "choice") return { earned: draft === item.answer ? item.points : 0, pending: 0 };
  const parts = item.parts.map(({ answer, points, rubric }, index) => {
    const value = draft?.[index];
    if (!value?.trim()) return { earned: 0, pending: 0, blank: true };
    if (rubric) {
      const score = marks?.[index];
      return Number.isInteger(score) && score >= 0 && score <= points ? { earned: score, pending: 0 } : { earned: 0, pending: points };
    }
    const correct = Array.isArray(answer) ? matchesSequence(value, answer) : matchesNumber(value, answer);
    return { earned: correct ? points : 0, pending: 0 };
  });
  return { parts, earned: parts.reduce((sum, part) => sum + part.earned, 0), pending: parts.reduce((sum, part) => sum + part.pending, 0) };
}

function questionResponse(item, draft, submitted, name, order = [0, 1, 2, 3]) {
  if (item.kind === "choice") {
    return `<fieldset class="quiz-options" ${submitted ? "disabled" : ""}><legend class="sr-only">选择一个答案</legend>
      ${order.map((i, position) => `<label class="quiz-option ${submitted && i === item.answer ? "right" : submitted && i === draft ? "wrong" : ""}">
        <input type="radio" name="${name}" value="${i}" ${i === draft ? "checked" : ""}><span>${"ABCD"[position]}</span><span>${htmlText(item.options[i])}</span>
      </label>`).join("")}
    </fieldset>`;
  }
  return `<div class="written-answers">${item.parts.map((part,i) => `<label>
    <span>第 ${i + 1} 问 · ${htmlText(part.prompt)} <small>${part.points} 分</small></span>
    ${part.rubric
      ? `<textarea name="${name}" data-part="${i}" rows="4" maxlength="3000" ${submitted ? "readonly" : ""}>${htmlText(draft?.[i] ?? "")}</textarea>`
      : `<input name="${name}" data-part="${i}" type="text" maxlength="160" placeholder="${Array.isArray(part.answer) ? "用空格分隔各数" : "填数字或分数"}" value="${htmlText(draft?.[i] ?? "")}" ${submitted ? "readonly" : ""}>`}
  </label>`).join("")}</div>`;
}

function questionFeedback(item, draft, marks, score, gradeAction, order = [0, 1, 2, 3]) {
  const state = score.pending ? "待自评" : score.earned === item.points ? "回答正确" : score.earned > 0 ? "部分正确" : "回答错误";
  const heads = item.kind === "choice" ? ` · 答案 ${"ABCD"[order.indexOf(item.answer)]}` : ` · 已评 ${score.earned} / ${item.points} 分`;
  const details = item.parts ? `<ol class="written-feedback">${item.parts.map(({ answer, points, rubric },i) => {
    const part = score.parts[i];
    const grade = part.pending ? `<label class="manual-score">按评分点自评
      <select data-manual-part="${i}" aria-label="第 ${i+1} 问自评分">
        <option value="">请选择</option>${Array.from({length: points+1}, (_,p) => `<option value="${p}">${p} 分</option>`).join("")}
      </select></label>` : `<small>${part.earned} / ${points} 分${part.blank ? " · 未作答" : ""}</small>`;
    return `<li><p><strong>参考答案</strong> ${htmlText(Array.isArray(answer) ? answer.join("、") : answer)}</p>
      ${rubric ? `<ul>${rubric.map(line => `<li>${htmlText(line)}</li>`).join("")}</ul>` : ""}${grade}</li>`;
  }).join("")}</ol>` : "";
  return `<div class="quiz-feedback ${score.pending ? "pending" : score.earned === item.points ? "correct" : "incorrect"}">
    <strong role="status">${state}${heads}</strong><p>${htmlText(item.explanation)}</p>${details}
    ${score.pending ? `<button class="quiet-button" type="button" ${gradeAction}>确认自评分</button>` : ""}
    <a href="#review?subject=${item.subject.slug}&topic=${item.topicId}">查看考点及对应实验 ${icon("chevron-right")}</a>
  </div>`;
}

function updateDraft(item, saved, input) {
  if (item.kind === "choice") return Number(input.value);
  const draft = Array.isArray(saved) ? [...saved] : [];
  draft[Number(input.dataset.part)] = input.value;
  return draft;
}

function readManualScores(container) {
  const entries = [...container.querySelectorAll("[data-manual-part]")];
  if (entries.some(input => input.value === "")) {
    entries.find(input => !input.value).focus();
    return null;
  }
  return Object.fromEntries(entries.map(input => [input.dataset.manualPart, Number(input.value)]));
}
