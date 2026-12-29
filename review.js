"use strict";

const reviewSubjects = reviewData.subjects;
const reviewTopics = reviewSubjects.flatMap(subject => subject.chapters.flatMap(chapter => chapter.topics));
const labReviewTopics = new Map(reviewTopics.flatMap(topic => (topic.labs || []).map(([, lab]) => [lab, topic])));
let reviewSubject = reviewSubjects[0];

function renderReviewNotes(text) {
  return text.split("\n").filter(Boolean).map(line => line.startsWith("## ")
    ? `<h5>${htmlText(line.slice(3))}</h5>`
    : `<p>${htmlText(line)}</p>`).join("");
}

function reviewTopicDetails(topic, selected) {
  const practice = topic.question
    ? `<section class="review-question"><h5>自测题</h5><p>${htmlText(topic.question.stem)}</p>
        <details><summary>查看答案与解析</summary><p><strong>${htmlText(topic.question.answer)}</strong></p>
        <p>${htmlText(topic.question.explanation)}</p></details></section>`
    : "";
  const labs = topic.labs?.length ? `<div class="review-labs" aria-label="关联实验">${topic.labs.map(([name, id]) =>
    `<a class="catalog-practice" href="#${id}">${htmlText(name)} ${icon("chevron-right")}</a>`).join("")}</div>` : "";
  return `<details class="review-topic" id="review-${topic.id}" ${selected === topic.id ? "open" : ""}>
      <summary><strong>${htmlText(topic.title)}</strong><span>${topic.minutes} 分钟 · ${topic.priority} 级</span></summary>
      <div class="review-topic-body">
        <ul class="review-goals">${topic.goals.map(goal => `<li>${htmlText(goal)}</li>`).join("")}</ul>
        ${renderReviewNotes(topic.content)}${practice}${labs}
      </div>
    </details>`;
}

function renderReview(params, query = "") {
  const slug = params.get("subject");
  reviewSubject = reviewSubjects.find(subject => subject.slug === slug) || reviewSubjects[0];
  const selected = query ? null : params.get("topic");
  const matches = query.trim().toLowerCase();
  $("review-subjects").innerHTML = reviewSubjects.map(subject =>
    `<a class="review-subject ${subject === reviewSubject ? "current" : ""}" href="#review?subject=${subject.slug}" ${subject === reviewSubject ? 'aria-current="page"' : ""}>
      <span class="subject-icon">${htmlText(subject.icon)}</span><strong>${htmlText(subject.name)}</strong>
      <span>${htmlText(subject.exam_weight)}</span>
    </a>`).join("");
  const chapters = reviewSubject.chapters.map(chapter => ({
    ...chapter,
    topics: chapter.topics.filter(topic =>
      [topic.title, chapter.title, ...topic.tags].some(word => word.toLowerCase().includes(matches))),
  })).filter(chapter => chapter.topics.length);
  const count = chapters.reduce((n, chapter) => n + chapter.topics.length, 0);
  $("review-description").textContent = reviewSubject.description;
  $("review-count").textContent = `显示 ${count} 个考点`;
  $("review-content").innerHTML = chapters.map(chapter =>
    `<section class="panel review-chapter"><header class="panel-header"><h3>${htmlText(chapter.title)}</h3></header>
      <p class="review-chapter-summary">${htmlText(chapter.summary)}</p>
      ${chapter.topics.map(topic => reviewTopicDetails(topic, selected)).join("")}
    </section>`).join("") || '<p>没有匹配的考点。</p>';
  return selected ? $("review-" + selected) : null;
}

function reviewRouteFor(labId) {
  const topic = labReviewTopics.get(labId);
  return topic ? `#review?subject=data-structure&topic=${topic.id}` : "#review";
}
