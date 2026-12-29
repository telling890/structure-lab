"use strict";

const reviewSubjects = reviewData.subjects;
const reviewTopics = reviewSubjects.flatMap(subject => subject.chapters.flatMap(chapter => chapter.topics));
const labReviewTopics = new Map(reviewTopics.flatMap(topic => (topic.labs || []).map(([, lab]) => [lab, topic])));
const topicSubjects = new Map(reviewSubjects.flatMap(subject => subject.chapters.flatMap(chapter => chapter.topics.map(topic => [topic.id, subject.slug]))));
let reviewSubject = reviewSubjects[0];

const videoCourses = {
  "computer-organization": "https://www.bilibili.com/list/ml3396297748?bvid=BV1ps4y1d73V&oid=995248168",
  "operating-system": "https://www.bilibili.com/list/ml2789157325?bvid=BV1YE411D7nH&oid=70156862",
  "computer-network": "https://www.bilibili.com/list/ml2577526542?bvid=BV19E411D78Q&oid=70228743",
};

function renderStudyGuide(topic) {
  const guide = reviewData.guides[topic.id];
  const course = videoCourses[topicSubjects.get(topic.id)];
  const video = guide.bv ? `https://www.bilibili.com/video/${guide.bv}/` : course;
  const links = (topic.labs || []).flatMap(([, lab]) =>
    collectionEpisodes.filter(entry => entry.lesson === lab));
  return `<section class="review-guide">
    <h5>推演与答题步骤</h5><ol>${guide.steps.map(step => `<li>${htmlText(step)}</li>`).join("")}</ol>
    <p><strong>常见失分点</strong> ${htmlText(guide.pitfall)}</p>
    ${guide.supplement?.length ? `<h5>延伸考点</h5>
      <ul>${guide.supplement.map(({ label, body, href }) => `<li><strong>${htmlText(label)}</strong> ${htmlText(body)}
        ${href ? `<a class="review-video-link" href="${htmlText(href)}" target="_blank" rel="noopener">看讲解 ${icon("external")}</a>` : ""}</li>`).join("")}</ul>` : ""}
    <div class="review-videos"><h5>B 站讲解</h5>
      <a href="${htmlText(video)}" target="_blank" rel="noopener">${guide.bv ? htmlText(guide.video) : "打开王道公开课合集"} ${icon("external")}</a>
      ${course ? `<span>在分集查找 ${htmlText(guide.video)}</span>` : links.filter(entry => entry.id !== guide.bv).slice(0, 5).map(entry =>
        `<a href="https://www.bilibili.com/video/${entry.id}/" target="_blank" rel="noopener">${htmlText(entry.name)} ${icon("external")}</a>`).join("")}
    </div>
    ${guide.extraVideos?.length ? `<div class="review-videos"><h5>抖音补充 · 郑个小目标</h5>
      ${guide.extraVideos.map(({ label, href }) => `<a href="${htmlText(href)}" target="_blank" rel="noopener">${htmlText(label)} ${icon("external")}</a>`).join("")}
    </div>` : ""}
  </section>`;
}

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
  const labs = `<div class="review-labs" aria-label="考点练习与实验">
    <a class="catalog-practice practice-link" href="#practice?topic=${topic.id}">考点练习 · ${quizItems.filter(item => item.topicId === topic.id).length} 题 ${icon("chevron-right")}</a>
    ${(topic.labs || []).map(([name, id]) => `<a class="catalog-practice" href="#${id}">${htmlText(name)} ${icon("chevron-right")}</a>`).join("")}</div>`;
  return `<details class="review-topic" id="review-${topic.id}" ${selected === topic.id ? "open" : ""}>
      <summary><strong>${htmlText(topic.title)}</strong><span>${topic.minutes} 分钟 · ${topic.priority} 级</span></summary>
      <div class="review-topic-body">
        <ul class="review-goals">${topic.goals.map(goal => `<li>${htmlText(goal)}</li>`).join("")}</ul>
        ${renderReviewNotes(topic.content)}${renderStudyGuide(topic)}${practice}${labs}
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
  const chapters = reviewSubject.chapters.map((chapter, index) => ({
    ...chapter, index,
    topics: chapter.topics.filter(topic =>
      [topic.title, chapter.title, ...topic.tags, reviewData.guides[topic.id].video,
        ...(reviewData.guides[topic.id].supplement || []).map(note => note.label)]
        .some(word => word.toLowerCase().includes(matches))),
  })).filter(chapter => chapter.topics.length);
  const count = chapters.reduce((n, chapter) => n + chapter.topics.length, 0);
  $("review-description").textContent = reviewSubject.description;
  $("review-count").textContent = `显示 ${count} 个考点`;
  $("review-content").innerHTML = chapters.map(chapter =>
    `<section class="panel review-chapter"><header class="panel-header"><h3>${htmlText(chapter.title)}</h3>
      <a class="catalog-practice" href="#practice?subject=${reviewSubject.slug}&chapter=${chapter.index + 1}">章节练习</a></header>
      <p class="review-chapter-summary">${htmlText(chapter.summary)}</p>
      ${chapter.topics.map(topic => reviewTopicDetails(topic, selected)).join("")}
    </section>`).join("") || '<p>没有匹配的考点。</p>';
  return selected ? $("review-" + selected) : null;
}

function reviewRouteFor(labId) {
  const topic = labReviewTopics.get(labId);
  return topic ? `#review?subject=${topicSubjects.get(topic.id)}&topic=${topic.id}` : "#review";
}
