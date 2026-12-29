"use strict";

const $ = id => document.getElementById(id);
const icons = {
  logo: 'M12 5v4m0 0H5v5m7-5h7v5 M10 2h4v4h-4z M3 14h4v4H3z M17 14h4v4h-4z',
  layout: 'M3 4h18v16H3zM9 4v16',
  menu: 'M4 6h16M4 12h16M4 18h16',
  "chevron-right": 'm9 18 6-6-6-6',
  "arrow-down": 'M12 4v15m-5-5 5 5 5-5',
  keyboard: 'M2 5h20v14H2zM6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M9 15h6',
  "check-circle": 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 12l3 3 5-6',
  check: 'm5 12 4 4L19 6',
  activity: 'M3 17h3v4H3zm7-7h3v11h-3zm7-7h3v18h-3z',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18',
  bulb: 'M9 19h6m-5 3h4m-5-6v-2a6 6 0 1 1 6 0v2z',
  book: 'M12 6C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 2zm0 0v14',
  play: 'M8 5v14l11-7z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  pause: 'M8 5v14m8-14v14',
  back: 'M6 5v14m13-14v14L9 12z',
  next: 'M18 5v14M5 5v14l10-7z',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  timer: 'M12 8v5l3 2m-3-11a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM10 2h4',
  close: 'm6 6 12 12M6 18 18 6',
  array: 'M3 7h18v10H3zM9 7v10m6-10v10',
  link: 'm9 15 6-6m-8 8-2 2a4 4 0 0 1-5-5l5-5a4 4 0 0 1 5 0m7-2 2-2a4 4 0 0 1 5 5l-5 5a4 4 0 0 1-5 0',
  stack: 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5',
  queue: 'M2 8h16v8H2zm5 0v8m6-8v8m5-4h4m-2-2 2 2-2 2',
  tree: 'M12 6v4M5 15v-3h14v3M10 2h4v4h-4zM3 15h4v4H3zM17 15h4v4h-4z',
  branch: 'M12 7v4m0 0-6 5m6-5 6 5M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM6 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm12 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
  route: 'M5 7h11a4 4 0 0 1 0 8H5m3-3-3 3 3 3',
  graph: 'm6 7 10 1m-9 2 5 8m5-8-3 7M4 5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm14 1a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-5 11a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z',
  hash: 'M5 9h15M4 15h15M10 3 7 21M17 3l-3 18',
  sort: 'M4 20V12m5 8V8m5 12V5m5 15V3',
  shuffle: 'M3 7h3l12 10h3m-3-3 3 3-3 3M3 17h3l3-3m5-5 4-2h3m-3-3 3 3-3 3',
  external: 'M14 4h6v6m0-6-9 9m8-1v8H4V5h8',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });

const codeFor = {
  sorting: ["for end = n − 1 down to 1:", "  for j = 0 to end − 1:", "    if A[j] > A[j + 1]:", "      swap(A[j], A[j + 1])", "  if no swaps: break", "return A"],
  "quick-sort": ["if lo >= hi: return", "pivot = A[hi]; boundary = lo", "for i = lo to hi − 1: compare A[i] with pivot", "  if A[i] < pivot: swap(A[i], A[boundary]); boundary++", "swap(A[boundary], A[hi])", "quicksort(lo, boundary − 1)", "quicksort(boundary + 1, hi)"],
  "merge-sort": ["if lo >= hi: return", "mid = floor((lo + hi) / 2)", "sort(lo, mid); sort(mid + 1, hi)", "copy the two sorted halves", "compare the heads; take left on ties", "write the selected value to A[k]", "repeat until both halves are exhausted"],
  "heap-sort": ["for i = floor(n / 2) − 1 down to 0: siftDown(i, n)", "heap is ready", "for end = n − 1 down to 1:", "  swap(A[0], A[end]); shrink heap to end", "  siftDown(0, end)", "siftDown: find largest of parent and children", "  if a child is larger: swap and continue"],
  "insertion-sort": ["for i = 1 to n − 1:", "  key = A[i]; j = i", "  while j > 0 and A[j − 1] > key:", "    A[j] = A[j − 1]; j = j − 1", "  A[j] = key"],
  "selection-sort": ["for start = 0 to n − 2:", "  min = start", "  for i = start + 1 to n − 1: compare A[i] with A[min]", "    if A[i] < A[min]: min = i", "  if min != start: swap(A[start], A[min])"],
  "shell-sort": ["for gap = floor(n / 2), halving until 1:", "  for i = gap to n − 1: key = A[i]; j = i", "    while j >= gap and A[j − gap] > key:", "      A[j] = A[j − gap]; j = j − gap", "    A[j] = key", "  gap = floor(gap / 2)"],
  "radix-sort": ["offset = max(0, −min(A))", "for place = 1, 10, 100, …:", "  append each value to bucket[digit(value + offset, place)]", "  collect buckets from 0 to 9 in FIFO order", "  A = collected values"],
  "binary-insertion": ["for i = 1 to n − 1: remember A[i]", "  binary search for first key > remembered key", "  shift elements right to free the position", "  insert the remembered key"],
  "cocktail-sort": ["lo = 0; hi = n − 1", "sweep right and swap inverted neighbors", "settle maximum; hi = hi − 1", "sweep left and swap inverted neighbors", "settle minimum; lo = lo + 1"],
  find: ["for each element from the start:", "  if element == target: return position", "return not found"],
  read: ["return A[index]"],
  "array-add": ["shift A[index..n−1] right by one", "A[index] = value"],
  "array-remove": ["removed = A[index]", "shift trailing elements left; return removed"],
  "linked-add": ["locate tail", "append new node after tail"],
  "stack-add": ["locate top", "push value onto top"],
  "stack-remove": ["removed = top()", "pop top; return removed"],
  "queue-add": ["locate rear", "enqueue value at rear"],
  "queue-remove": ["removed = front()", "dequeue front; return removed"],
  tree: ["node = root", "while node exists:", "  if target == node.key: return node", "  node = left if target < node.key else right", "if inserting: attach node at empty position", "return not found"],
  huffman: ["pool = weighted leaf nodes", "while size(pool) > 1: take two minima", "  merge them and put the parent back", "root = only tree in pool", "for leaf: read path bits (left 0, right 1)", "return prefix codes"],
  hash: ["bucket = key mod 5", "for each k in table[bucket]:", "  if k == key: return k", "if inserting: append key to bucket", "return not found"],
  preBuild: ["if subtree is empty: return null", "root = preorder.first", "split inorder at root", "left = build(left segments)", "right = build(right segments)", "return root"],
  postBuild: ["if subtree is empty: return null", "root = postorder.last", "split inorder at root", "left = build(left segments)", "right = build(right segments)", "return root"],
  levelBuild: ["if subtree is empty: return null", "root = levelorder.first", "split inorder; filter levelorder by subtree", "left = build(left segments)", "right = build(right segments)", "return root"],
  pre: ["if node is null: return", "visit(node); traverse(node.left)", "traverse(node.right)", "return to parent"],
  in: ["if node is null: return", "traverse(node.left)", "visit(node); traverse(node.right)", "return to parent"],
  post: ["if node is null: return", "traverse(node.left)", "traverse(node.right)", "visit(node); return to parent"],
  level: ["queue = [root]", "while queue is not empty:", "  visit(queue.pop_front())", "  enqueue its children (left, right)"],
  bfs: ["queue = [start]; mark start as seen", "while queue is not empty:", "  visit front; enqueue unseen neighbors", "  mark each neighbor when enqueued"],
  dfs: ["visit(start)", "if vertex is unseen:", "  mark and record vertex", "  recursively visit unseen neighbors"],
};

const sortAlgorithms = {
  sorting: bubble, "quick-sort": quickSort, "merge-sort": mergeSort, "heap-sort": heapSort,
  "insertion-sort": insertionSort, "selection-sort": selectionSort, "shell-sort": shellSort, "radix-sort": radixSort,
  "binary-insertion": binaryInsertion, "cocktail-sort": cocktailSort,
};
const writeSorts = new Set(["merge-sort", "insertion-sort", "shell-sort", "binary-insertion"]);
const sortMetrics = id => id === "radix-sort" ? { 分配: 0, 收集: 0 } : { 比较: 0, [writeSorts.has(id) ? "写入" : "交换"]: 0 };
const sortLimit = id => id === "radix-sort" ? 999 : 99;
const byId = Object.fromEntries(lessons.map(lesson => [lesson.id, lesson]));
const progressKey = "structure-lab-progress";
function readCompletedLabs() {
  try {
    const values = JSON.parse(studyStorage.read(progressKey) || "[]");
    return Array.isArray(values) ? values.filter(id => Object.hasOwn(byId, id)) : [];
  } catch { return []; }
}
let completed = new Set(readCompletedLabs());
const groups = [...new Set(lessons.map(lesson => lesson.group))];
const collectionEpisodes = collectionGroups.flatMap(([group, entries]) => entries.map(([name, id, lesson, mode]) => ({ group, name, id, lesson, mode })));
let topic;
let frames;
let step;
let timer = null;
let code;
let traversalRoot;
let pageView = "lesson";
let graphModel;

function renderNav() {
  const nav = $("course-nav");
  const previousTop = nav.scrollTop;
  nav.innerHTML = groups.map(group => `<section class="nav-group"><h2>${group}</h2>${
    lessons.filter(lesson => lesson.group === group).map(lesson => `<a class="nav-item" href="#${lesson.id}" ${pageView === "lesson" && topic.id === lesson.id ? 'aria-current="page"' : ""}>${icon(lesson.icon)}<span>${lesson.name}</span><span class="nav-trailing">${completed.has(lesson.id) ? icon("check") : pageView === "lesson" && topic.id === lesson.id ? icon("chevron-right") : ""}</span></a>`).join("")
  }</section>`).join("");
  nav.scrollTop = previousTop;
  const selected = nav.querySelector("[aria-current]");
  if (selected && nav.clientHeight) {
    const bounds = nav.getBoundingClientRect();
    const activeBounds = selected.getBoundingClientRect();
    if (activeBounds.top < bounds.top) nav.scrollTop -= bounds.top - activeBounds.top + 6;
    else if (activeBounds.bottom > bounds.bottom) nav.scrollTop += activeBounds.bottom - bounds.bottom + 6;
  }
  $("progress-count").textContent = `${completed.size} / ${lessons.length}`;
  $("progress-fill").style.width = `${completed.size / lessons.length * 100}%`;
  $("progress-message").textContent = completed.size === lessons.length ? "已完成全部课程。" : "完成实验，记录你的学习进度。";
  $("complete-button").setAttribute("aria-pressed", completed.has(topic.id));
  $("complete-button").lastElementChild.textContent = completed.has(topic.id) ? "已学完成" : "标记为已学";
}

function renderCode() {
  $("code-lines").replaceChildren(...code.map(text => {
    const item = document.createElement("li");
    const codeLine = document.createElement("code");
    for (const word of text.split(/\b(for|if|to|else|while|return|break|then|down)\b/g)) {
      if (/^(for|if|to|else|while|return|break|then|down)$/.test(word)) {
        const span = document.createElement("span");
        span.className = "code-keyword";
        span.textContent = word;
        codeLine.append(span);
      } else codeLine.append(word);
    }
    item.append(codeLine);
    return item;
  }));
}

function status(frame, id) {
  if (frame.active?.includes(id)) return "active";
  if (frame.changed?.includes(id)) return "changed";
  if (frame.done?.includes(id)) return "done";
  return "";
}

function drawChart(f) {
  const low = Math.floor(Math.min(0, ...f.data) / 20) * 20;
  const high = Math.ceil(Math.max(0, ...f.data) / 20) * 20 || (low === 0 ? 20 : 0);
  const span = high - low;
  const scale = value => (value - low) / span;
  const scales = [...new Set([low, low + span / 4, low + span / 2, high - span / 4, high, 0])]
    .filter(value => value === 0 || Math.abs(value) >= span * .09);
  const context = [
    f.range ? ["当前区间", `[${f.range.join(", ")}]`] : null,
    f.pivot != null ? ["基准", f.data[f.pivot], "pivot-chip"] : null,
    f.candidate != null ? ["候选最小值", f.data[f.candidate], "pivot-chip"] : null,
    f.splitAt != null ? ["切分位置", f.splitAt] : null,
    f.gap != null ? ["增量", f.gap] : null,
    f.group ? ["当前组下标", f.group.join("、")] : null,
    f.key != null ? ["暂存值", f.key, "pivot-chip"] : null,
  ].filter(Boolean);
  const intervalLabel = context.length ? `<div class="chart-context">${context.map(([name, value, css = ""]) =>
    `<span class="${css}">${name} <b>${value}</b></span>`).join("")}</div>` : "";
  const columns = f.data.map((value, i) => {
    const inRange = (f.range && i >= f.range[0] && i <= f.range[1]) || f.group?.includes(i);
    const splitClass = f.splitAt === i ? "split-edge" : "";
    const css = `chart-column ${inRange ? "in-range" : ""} ${splitClass}`;
    if (f.hole === i) return `<div class="${css}"><span class="chart-hole">空位</span><span class="chart-index">${i}</span></div>`;
    const written = f.written && i >= f.written[0] && i <= f.written[1] ? "written" : "";
    const classes = [written, status(f, i), f.pivot === i || f.candidate === i ? "pivot" : "", value < 0 ? "negative" : "", Math.abs(value) / span < .13 ? "low" : ""];
    return `<div class="${css}"><div class="chart-bar ${classes.join(" ")}" style="--bottom:${scale(Math.min(value, 0))};--height:${Math.abs(value) / span}"><b>${value}</b></div><span class="chart-index">${i}</span></div>`;
  });
  const visualValues = f.data.map((value, i) => f.hole === i ? "空位" : value);
  return `${intervalLabel}<div class="chart" aria-label="从左到右：${visualValues.join("、")}">
    <div class="chart-scale">${scales.map(value => `<span style="--p:${scale(value)}">${value}</span>`).join("")}</div>
    <div class="chart-lanes" style="--columns:${f.data.length}">
      <div class="chart-grid" aria-hidden="true">${scales.map(value => `<i class="${value === 0 ? "zero-line" : ""}" style="--p:${scale(value)}"></i>`).join("")}</div>
      ${columns.join("")}
    </div></div>`;
}

function drawMerge(f) {
  if (!f.merge) return drawChart(f);
  const { left, right, l, r } = f.merge;
  const buffer = (name, values, current) => `<div class="split-card"><h4>${name}</h4><div class="sequence-row"><div>${
    values.map((value, i) => `<b class="${i === current ? "active" : i < current ? "consumed" : ""}">${value}</b>`).join("")
  }</div></div></div>`;
  return drawChart(f) + `<div class="merge-buffers" aria-label="归并辅助区">${buffer("左段", left, l)}${buffer("右段", right, r)}</div>`;
}

function drawHeap(f) {
  const sorted = f.data.slice(f.heapSize);
  const summary = `<div class="chart-context heap-caption"><span>堆区 <b>${f.heapSize} 项</b></span><span>已就位 <b>${sorted.join("、") || "无"}</b></span></div>`;
  if (!f.heapSize) return summary + drawChart(f);
  const nodes = f.data.slice(0, f.heapSize).map((label, id) => {
    const depth = Math.floor(Math.log2(id + 1));
    const slots = 2 ** depth;
    return { id, label, x: 432 * (id - slots + 1.5) / slots, y: 24 + 46 * depth };
  });
  const edges = nodes.slice(1).map(({ id }) => [Math.floor((id - 1) / 2), id]);
  return summary + `<div class="heap-diagram">${drawNodes(f, { nodes, edges, width: 432, height: nodes.at(-1).y + 24 })}</div>` + drawChart(f);
}

function drawRadix(f) {
  if (!f.radix) return drawChart(f);
  const { digitName, offset, buckets, read, bucket, output } = f.radix;
  return `<div class="chart-context"><span>当前位 <b>${digitName}</b></span><span>分桶键 <b>${offset ? `原值 + ${offset}` : "原值"}</b></span></div>
    ${drawChart(f)}
    <div class="radix-grid" aria-label="十个基数桶">${buckets.map((values, digit) => `<div class="radix-bucket ${bucket === digit ? "active" : ""}">
      <strong>${digit} 号桶</strong><div>${values.map((value, i) => `<b class="${i < read[digit] ? "consumed" : ""}">${value}</b>`).join("") || "<small>空</small>"}</div>
    </div>`).join("")}</div>
    <div class="build-sequences">${segmentRows([["收集顺序", output]])}</div>`;
}

function drawSequence(f) {
  const type = topic.id;
  const data = f.data;
  if (type === "stack") {
    return `<div class="stack-diagram"><small>栈顶 · 入栈 / 出栈</small>${
      [...data].reverse().map((x, i) => `<b class="${status(f, data.length - i - 1)}">${x}</b>`).join("") || "<small>空栈</small>"
    }<small>栈底</small></div>`;
  }
  const items = data.map((value, i) => {
    let label = i;
    if (type === "queue") label = i === 0 ? "队首" : i === data.length - 1 ? "队尾" : "";
    if (type === "linked") label = i === 0 ? "head" : "";
    return `<div class="data-cell"><b class="${status(f, i)}">${value}</b><small>${label || (label === 0 ? "0" : " ")}</small></div>`;
  });
  const content = type === "linked" && items.length
    ? [...items, '<small>null</small>'].join('<span class="link-arrow">→</span>')
    : items.join("");
  return `<div class="${type === "linked" ? "linked" : "array"}-diagram">${content || '<span class="empty-stage">当前结构为空</span>'}</div>`;
}

function drawHash(f) {
  const buckets = Array.from({ length: 5 }, () => []);
  f.data.forEach(key => buckets[key % 5].push(key));
  return `<div class="hash-diagram">${buckets.map((chain, i) => `<div class="hash-row ${f.bucket === i ? "selected-bucket" : ""}">
    <b>[ ${i} ]</b><span class="link-arrow">→</span><div class="hash-chain">${chain.map(key => `<b class="${status(f, key)}">${key}</b>`).join('<span class="link-arrow">→</span>') || "<small>空桶</small>"}</div></div>`).join("")}</div>`;
}

function drawNodes(f, layout, edgeBits = false) {
  const { nodes, edges, width, height } = layout;
  if (!nodes.length) return '<div class="array-diagram"><span class="empty-stage">推进一步，确定根结点。</span></div>';
  const map = new Map(nodes.map(n => [n.id, n]));
  const lines = edges.map(([start, end, bit]) => {
    const a = map.get(start);
    const b = map.get(end);
    return `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>${edgeBits ? `<text class="edge-bit" x="${(a.x + b.x) / 2 + (bit === "0" ? -9 : 9)}" y="${(a.y + b.y) / 2}">${bit}</text>` : ""}`;
  }).join("");
  const dots = nodes.map(n => `<g class="${status(f, n.id)} ${n.red === undefined ? "" : n.red ? "tree-red" : "tree-black"}"><circle cx="${n.x}" cy="${n.y}" r="17"/><text x="${n.x}" y="${n.y}">${n.label}</text></g>`).join("");
  const output = f.output ? `<div class="graph-caption">已记录 <strong>${f.output.join(" → ") || "—"}</strong></div>` : "";
  return `<svg class="node-diagram" viewBox="0 0 ${width} ${height}" role="img" aria-label="结点：${nodes.map(n => n.label).join("、")}">${lines}${dots}</svg>${output}`;
}

function drawHuffman(f) {
  const forest = f.data;
  const labels = forest.map(root => `<span class="forest-root ${status(f, root.id)}">${root.symbol ? `${root.symbol} · ` : ""}${root.weight}</span>`).join("");
  const layout = treeLayout(forest);
  const symbols = new Map();
  function collect(node) {
    if (node.symbol) symbols.set(node.id, node.symbol);
    else { collect(node.left); collect(node.right); }
  }
  forest.forEach(collect);
  layout.nodes.forEach(n => { if (symbols.has(n.id)) n.label = symbols.get(n.id).length === 1 ? symbols.get(n.id) + ":" + n.label : symbols.get(n.id); });
  const table = f.codes ? `<table class="encoding"><caption class="sr-only">哈夫曼编码表</caption><thead><tr><th scope="col">符号</th><th scope="col">权值</th><th scope="col">编码</th><th scope="col">WPL 分项</th></tr></thead><tbody>${f.codes.map(x => `<tr><td>${x.symbol}</td><td>${x.weight}</td><td><code>${x.bits}</code></td><td>${x.weight} × ${x.bits.length} = ${x.weight * x.bits.length}</td></tr>`).join("")}</tbody></table>` : "";
  return `<div class="forest"><span>待选树根</span>${labels}</div>${drawNodes(f, layout, true)}${table}`;
}

function segmentRows(rows, active) {
  return rows.map(([name, values]) => `<div class="sequence-row"><span>${name}</span><div>${values.map(value =>
    `<b class="${value === active ? "active" : ""}">${value}</b>`).join("") || '<span class="sequence-empty">空</span>'}</div></div>`).join("");
}

function drawRebuild(f) {
  let details = "";
  if (f.split) {
    const { root, orderName, left, right, leftIn, rightIn } = f.split;
    details = `<div class="split-sequences">
      <section class="split-card"><h4>左子树</h4>${segmentRows([[orderName, left], ["中序", leftIn]])}</section>
      <div class="split-root"><span>根</span><b class="active">${root}</b></div>
      <section class="split-card"><h4>右子树</h4>${segmentRows([[orderName, right], ["中序", rightIn]])}</section>
    </div>`;
  } else if (f.segments) {
    details = `<div class="build-sequences">${segmentRows(f.segments, f.active?.[0])}</div>`;
  }
  const diagram = f.data ? drawNodes(f, treeLayout([f.data])) : "";
  return `<div class="build-diagram">${diagram}${details}</div>`;
}

function drawStage(f) {
  if (topic.lab) return drawCustomLab(f);
  switch (topic.id) {
    case "merge-sort": return drawMerge(f);
    case "heap-sort": return drawHeap(f);
    case "radix-sort": return drawRadix(f);
    case "graph": return drawTraversalGraph(f);
    case "tree": return drawNodes(f, treeLayout([bstRoot(f.data)]));
    case "rebuild": return drawRebuild(f);
    case "traversal": return drawNodes(f, treeLayout([f.data]));
    case "huffman": return drawHuffman(f);
    case "hash": return drawHash(f);
    default: return Object.hasOwn(sortAlgorithms, topic.id) ? drawChart(f) : drawSequence(f);
  }
}

function renderStep() {
  const f = frames[step];
  $("stage").innerHTML = drawStage(f);
  $("step-count").textContent = `步骤 ${String(step).padStart(2, "0")} / ${String(frames.length - 1).padStart(2, "0")}`;
  $("step-description").textContent = f.message;
  const metrics = f.metrics || (Object.hasOwn(sortAlgorithms, topic.id) ? sortMetrics(topic.id) : f.output ? { 已记录: f.output.length } : {});
  $("step-metrics").innerHTML = Object.entries(metrics).map(([key, value]) => `<span>${key}<b>${value}</b></span>`).join("");
  $("step-metrics").hidden = !Object.keys(metrics).length;
  Array.from($("code-lines").children).forEach((item, i) => {
    if (i === f.line) item.setAttribute("aria-current", "step");
    else item.removeAttribute("aria-current");
  });
  const last = frames.length - 1;
  $("seek").max = last;
  $("seek").value = step;
  $("seek").setAttribute("aria-valuetext", `第 ${step} 步，共 ${last} 步`);
  $("seek").disabled = last === 0;
  $("play").disabled = last === 0;
  $("previous").disabled = step === 0;
  $("next").disabled = step === last;
  $("reset").disabled = step === 0 && timer === null;
  const buttonText = timer !== null ? "暂停" : step === last && last ? "重播" : "播放";
  $("play-label").textContent = buttonText;
  $("play").setAttribute("aria-label", buttonText);
  $("play").firstElementChild.innerHTML = icon(timer === null ? "play" : "pause");
}

function pause() {
  clearInterval(timer);
  timer = null;
}
function jump(value) {
  pause();
  step = Math.max(0, Math.min(value, frames.length - 1));
  renderStep();
}
function play() {
  if (timer !== null) { jump(step); return; }
  if (frames.length < 2) return;
  if (step === frames.length - 1) step = 0;
  step++;
  if (step < frames.length - 1) startTimer();
  renderStep();
}
function startTimer() {
  timer = setInterval(() => {
    step++;
    if (step >= frames.length - 1) pause();
    renderStep();
  }, 650 / Number($("speed").value));
}
function setRun(nextFrames, lines, advance = false) {
  pause();
  frames = nextFrames;
  code = lines;
  step = advance && frames.length > 1 ? 1 : 0;
  renderCode();
  renderStep();
  feedback("");
}

function feedback(message) {
  $("input-message").hidden = !message;
  $("input-message").textContent = message;
}
function tokens(text) { return text.trim().split(/[\s,，、]+/).filter(Boolean); }
function readInt(id, max, label, min = 0) {
  const value = $(id).value.trim();
  if (!/^\d+$/.test(value) || Number(value) < min || Number(value) > max) {
    throw new Error(`${label}应是 ${min} 到 ${max} 之间的整数。`);
  }
  return Number(value);
}
function readLabels(input) {
  const text = input.trim().toUpperCase();
  const result = /^[A-Z]{2,10}$/.test(text) ? [...text] : tokens(text);
  if (result.length < 1 || result.length > maxItems || result.some(x => !/^[A-Z0-9]{1,3}$/.test(x)) || new Set(result).size !== result.length) {
    throw new Error("请输入 1–10 个不同的结点标记。标记由 1–3 个字母或数字组成，可用空格隔开。");
  }
  return result;
}
const button = (action, label, glyph = "") => `<button class="quiet-button" type="button" data-action="${action}">${glyph ? icon(glyph) : ""}${label}</button>`;
const field = (id, label, value, options = "") => `<label class="values-label">${label}<input class="values-input" id="${id}" value="${value}" ${options}></label>`;
const numberField = (id, label, defaultValue) => `<label>${label}<input id="${id}" inputmode="numeric" value="${defaultValue}" size="3" maxlength="3"></label>`;

function toolsFor(id) {
  if (topic.lab) return topic.lab.fields.map(({ id: key, label, value, options }) => options
    ? `<label>${label}<select id="lab-${key}">${options.map(([code,name]) => `<option value="${code}">${name}</option>`).join("")}</select></label>`
    : field("lab-" + key, label, htmlText(value), 'maxlength="240"')).join("") + button("run-lab", "应用设置");
  if (Object.hasOwn(sortAlgorithms, id)) {
    const limit = sortLimit(id);
    const options = `maxlength="80" aria-label="排序数据" title="输入 2–10 个 −${limit} 到 ${limit} 的整数"`;
    return field("values", "数据", topic.seed.join(", "), options) + button("apply", "应用数据") + button("random", "随机数据", "shuffle");
  }
  switch (id) {
    case "rebuild": return `<label>已知 <select id="mode">${["pre", "post", "level"].map(kind => `<option value="${kind}">${orderNames[kind]} + 中序</option>`).join("")}</select></label>${field("order", "<span id='order-label'>先序</span>", buildDefaults.pre, 'maxlength="42"')}${field("inorder", "中序", buildDefaults.in, 'maxlength="42"')}${button("rebuild", "还原二叉树")}`;
    case "traversal": return `<label>遍历 <select id="mode">${Object.entries(orderNames).map(([key, name]) => `<option value="${key}">${name}</option>`).join("")}</select></label>${field("level-input", "层序建树", treeExample.map(x => x ?? "#").join(" "), 'maxlength="80" title="用 # 表示空位"')}${button("walk", "应用树形")}`;
    case "huffman": return field("symbols", "符号:权值", "A:5 B:9 C:12 D:13 E:16 F:45", 'maxlength="60"') + button("encode", "构造哈夫曼树");
    case "graph": return `<label>方法 <select id="mode"><option value="bfs">广度优先 BFS</option><option value="dfs">深度优先 DFS</option></select></label>
      <label>起点 <select id="origin"></select></label><label>方向 <select id="graph-direction"><option value="undirected">无向</option><option value="directed">有向</option></select></label>
      ${field("graph-vertices", "顶点", graphDefaults.vertices, 'maxlength="30"')}
      ${field("graph-edges", "边", graphDefaults.edges, 'maxlength="160" title="例如 A-B B-C"')}${button("apply-graph", "应用图形")}`;
    case "array": return numberField("value", "值", 38) + numberField("index", "下标", 2) + button("read", "读取") + button("find", "查找") + button("add", "插入") + button("remove", "删除") + button("restore", "还原示例");
    case "linked": return numberField("value", "值", 45) + button("find", "查找") + button("add", "追加到尾") + button("restore", "还原示例");
    case "stack": return numberField("value", "值", 65) + button("add", "入栈") + button("remove", "出栈") + button("restore", "还原示例");
    case "queue": return numberField("value", "值", 85) + button("add", "入队") + button("remove", "出队") + button("restore", "还原示例");
    default: return numberField("value", "键值", id === "tree" ? 32 : 17) + button("find", "查找") + button("add", "插入") + button("restore", "还原示例");
  }
}

function runSort(values) { setRun(sortAlgorithms[topic.id](values), codeFor[topic.id]); }
function runCustomLab() {
  const { fields, code: lines, run } = topic.lab;
  const input = Object.fromEntries(fields.map(({ id }) => [id, $("lab-" + id).value]));
  setRun(run(input), lines);
}
function runRebuild() {
  const order = readLabels($("order").value);
  const inorder = readLabels($("inorder").value);
  if (order.length !== inorder.length || order.some(x => !inorder.includes(x))) {
    throw new Error("两个序列必须包含相同的一组结点。");
  }
  const mode = $("mode").value;
  setRun(reconstruct(order, inorder, mode), codeFor[mode + "Build"]);
}
function runTraversal(updateTree = false) {
  if (updateTree) {
    const labels = tokens($("level-input").value.toUpperCase()).map(x => x === "#" ? null : x);
    const used = labels.filter(Boolean);
    if (!labels[0] || labels.length > 31 || used.length > maxItems || used.some(x => !/^[A-Z0-9]{1,3}$/.test(x)) || new Set(used).size !== used.length) {
      throw new Error("输入 1–10 个不同标记，每个标记用 1–3 位字母或数字。用 # 表示空位，总槽位最多 31 个。");
    }
    if (labels.some((id, i) => i && id && !labels[Math.floor((i - 1) / 2)])) {
      throw new Error("空结点下方不能有孩子。层序槽位下标 i 的孩子位于 2i+1 和 2i+2（从 0 开始）。");
    }
    traversalRoot = fromLevel(labels);
  }
  setRun(walkTree(traversalRoot, $("mode").value), codeFor[$("mode").value]);
}
function runHuffman() {
  const input = tokens($("symbols").value.toUpperCase());
  if (input.length < 2 || input.length > 7 || input.some(token => !/^[A-Z0-9]{1,3}[:：][1-9]\d{0,2}$/.test(token))) {
    throw new Error("请输入 2–7 个符号:权值，例如 A:5 B:9。权值范围为 1–999。");
  }
  const entries = input.map(token => {
    const [symbol, weight] = token.split(/[:：]/);
    return [symbol, Number(weight)];
  });
  if (new Set(entries.map(([key]) => key)).size !== entries.length) throw new Error("每个符号只能出现一次。");
  setRun(huffman(entries), codeFor.huffman);
}
function runGraph(update = false) {
  if (update) {
    const model = parseGraph($("graph-vertices").value, $("graph-edges").value, $("graph-direction").value === "directed");
    const start = $("origin").value;
    $("origin").replaceChildren(...model.vertices.map(v => new Option(v, v)));
    if (model.vertices.includes(start)) $("origin").value = start;
    graphModel = model;
  }
  const mode = $("mode").value;
  setRun(walkGraph($("origin").value, mode, graphModel), codeFor[mode]);
}

function runOperation(operation) {
  const id = topic.id;
  const data = [...(operation === "restore" ? topic.seed : frames[step].data)];
  const defaultCode = codeFor[id] || codeFor[id + "-add"] || codeFor.find;
  if (operation === "restore") {
    setRun([initial(data, "已还原示例数据。")], defaultCode);
    return;
  }
  const value = ["add", "find"].includes(operation) ? readInt("value", 99, "值") : null;
  if (operation === "add" && data.length >= maxItems && !(["tree", "hash"].includes(id) && data.includes(value))) {
    throw new Error(`实验最多容纳 ${maxItems} 个元素，可以先移除元素或还原示例。`);
  }
  if (id === "tree") { setRun(binarySearchTree(data, operation, value), codeFor.tree, true); return; }
  if (id === "hash") { setRun(hashTable(data, operation, value), codeFor.hash, true); return; }
  if (operation === "remove" && !data.length) throw new Error("当前结构为空。");
  if (operation === "read" && !data.length) throw new Error("当前数组为空，可以先插入一个元素。");
  const index = id === "array" && operation !== "find"
    ? readInt("index", operation === "add" ? data.length : data.length - 1, "下标")
    : operation === "add" || id === "stack" ? data.length - Number(operation === "remove") : 0;
  setRun(sequence(data, id, operation, value, index), codeFor[id + "-" + operation] || codeFor[operation], true);
}

function renderCatalog() {
  const query = $("catalog-search").value.trim().toLowerCase();
  const group = $("catalog-group").value;
  const matches = collectionEpisodes.filter(entry => (!group || entry.group === group) &&
    (!query || [entry.name, entry.id, byId[entry.lesson].name].some(v => v.toLowerCase().includes(query))));
  $("catalog-count").textContent = `显示 ${matches.length} / ${collectionEpisodes.length} 个分集`;
  $("catalog-list").innerHTML = collectionGroups.map(([key]) => {
    const items = matches.filter(entry => entry.group === key);
    if (!items.length) return "";
    return `<section class="panel catalog-group"><h3>${key} <span>${items.length}</span></h3><ul>${items.map(entry =>
      `<li><a class="catalog-original" href="https://www.bilibili.com/video/${entry.id}" target="_blank" rel="noopener">${entry.name} ${icon("external")}</a>
        <a class="catalog-practice" href="#${entry.lesson}${entry.mode ? `?mode=${entry.mode}` : ""}">${byId[entry.lesson].name} ${icon("chevron-right")}</a></li>`).join("")}</ul></section>`;
  }).join("") || "<p>没有匹配的分集。</p>";
}

function showView(view, title) {
  pause();
  topic ||= byId.sorting;
  pageView = view;
  for (const id of ["lesson", "collection", "review", "practice", "mock"]) $(id).hidden = id !== view;
  $("breadcrumb-topic").textContent = title;
}

function openCatalog() {
  showView("collection", "合集目录");
  document.title = "数据结构合集目录 · 结构实验室";
  $("collection-source").href = collectionSource;
  $("catalog-summary").textContent = `${collectionEpisodes.length} 个原视频入口，均可跳到对应的数据结构实验。算法原理和代码分集可共用一个实验。`;
  if (!$("catalog-group").options.length) {
    $("catalog-group").innerHTML = '<option value="">全部分区</option>' + collectionGroups.map(([name]) => `<option>${name}</option>`).join("");
  }
  renderCatalog();
  renderNav();
}

function openReview(params) {
  showView("review", "408 复习");
  document.title = params.has("subject") || params.has("topic")
    ? "408 复习 · 结构实验室"
    : "结构实验室 408｜考研四科复习、题库与模考";
  $("review-summary").textContent = `来自 tells-408 的 ${reviewSubjects.length} 科、${reviewTopics.length} 个考点，配有视频、解题步骤、${quizItems.length} 道练习与互动实验。`;
  $("review-search").value = "";
  const selected = renderReview(params);
  renderNav();
  return selected;
}

function openTopic(id, params = new URLSearchParams()) {
  topic = Object.hasOwn(byId, id) ? byId[id] : byId.sorting;
  showView("lesson", topic.name);
  document.title = `${topic.name} · 结构实验室`;
  $("lesson-title").textContent = topic.name;
  $("topic-category").textContent = topic.group;
  $("lesson-summary").textContent = topic.summary;
  $("data-tools").innerHTML = toolsFor(topic.id);
  const preset = params.get("mode");
  const modeControl = $("lab-mode") || $("mode");
  if (preset && modeControl && [...modeControl.options].some(option => option.value === preset)) {
    modeControl.value = preset;
    if (id === "expression" && preset === "postfix") $("lab-expression").value = "3 5 + 2 * 4 -";
  }
  if (id === "rebuild") {
    $("order").value = buildDefaults[$("mode").value];
    $("order").dataset.mode = $("mode").value;
    $("order-label").textContent = orderNames[$("mode").value];
  }
  const next = lessons[(lessons.indexOf(topic) + 1) % lessons.length];
  $("next-lesson").href = "#" + next.id;
  $("next-lesson").innerHTML = `下一课 · ${next.name} ${icon("chevron-right")}`;
  $("note-copy").innerHTML = topic.note.map(note => `<p>${note}</p>`).join("");
  if (topic.id === "traversal") $("note-copy").insertAdjacentHTML("beforeend", "<p>自定义树使用层序槽位：根在下标 0，两孩子在 2i+1、2i+2；用 # 表示空位。例如 A B # C。</p>");
  const related = collectionEpisodes.filter(entry => entry.lesson === topic.id).map(entry => [entry.name,entry.id]);
  const sources = [
    { credit: "哔哩哔哩 · 蓝不过海呀", base: "https://www.bilibili.com/video/", items: related.length ? related : topic.bilibili },
    { credit: "抖音 · 郑个小目标✨", base: "https://www.douyin.com/video/", items: topic.sources },
  ];
  for (const { credit, base, items } of sources) {
    if (!items) continue;
    $("note-copy").insertAdjacentHTML("beforeend", `<div class="lesson-sources"><strong>${credit}</strong>${
      items.map(([name, id]) => `<a href="${base}${id}" target="_blank" rel="noopener">${name} ${icon("external")}</a>`).join("")
    }</div>`);
  }
  $("note-copy").insertAdjacentHTML("beforeend", `<div class="lesson-sources"><a href="${reviewRouteFor(topic.id)}">${icon("book")} 对照 408 考点</a></div>`);
  $("complexity").innerHTML = Object.entries(topic.complexity).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("");
  const sorting = Object.hasOwn(sortAlgorithms, topic.id);
  const legend = sorting
    ? [["", "待处理"], ["active", topic.id === "radix-sort" ? "正在分桶 / 收集" : "正在比较"], ["done", "已就位"]]
    : [["", "待处理"], ["active", "当前结点 / 元素"], ["changed", "变化"], ["done", "已记录 / 找到"]];
  if (sorting && topic.id !== "radix-sort") legend.splice(2, 0, ["changed", writeSorts.has(topic.id) ? "正在写入" : "交换"]);
  if (topic.id === "quick-sort") legend.push(["pivot", "基准"]);
  if (topic.id === "selection-sort") legend.push(["pivot", "候选最小值"]);
  if (topic.id === "merge-sort") legend.push(["written", "已写回当前段"]);
  $("legend").innerHTML = topic.lab ? "" : legend.map(([style, label]) => `<span class="legend-item"><i class="${style}"></i>${label}</span>`).join("");
  $("legend").hidden = Boolean(topic.lab);
  if (sorting) runSort(topic.seed);
  else if (topic.lab) runCustomLab();
  else {
    switch (topic.id) {
      case "rebuild": runRebuild(); break;
      case "traversal": runTraversal(true); break;
      case "huffman": runHuffman(); break;
      case "graph": runGraph(true); break;
      default: runOperation("restore");
    }
  }
  renderNav();
}

function attempt(action) {
  try {
    action();
  } catch (error) {
    feedback(error.message);
  }
}
$("data-tools").addEventListener("click", event => {
  const trigger = event.target.closest("button[data-action]");
  if (!trigger) return;
  attempt(() => {
    const action = trigger.dataset.action;
    switch (action) {
      case "apply": {
        const values = tokens($("values").value.replace(/[−－]/g, "-"));
        const limit = sortLimit(topic.id);
        const digits = String(limit).length;
        if (values.length < 2 || values.length > maxItems || values.some(x => !/^[+-]?\d+$/.test(x) || x.replace(/^[+-]/, "").length > digits)) {
          throw new Error(`请输入 2–10 个 −${limit} 到 ${limit} 的整数，使用空格或逗号分隔。`);
        }
        runSort(values.map(Number));
        break;
      }
      case "random": {
        const limit = sortLimit(topic.id);
        const values = Array.from({ length: 8 }, () => 10 + Math.floor(Math.random() * (limit - 9)));
        $("values").value = values.join(", ");
        runSort(values);
        break;
      }
      case "rebuild": runRebuild(); break;
      case "walk": runTraversal(true); break;
      case "encode": runHuffman(); break;
      case "run-lab": runCustomLab(); break;
      case "apply-graph": runGraph(true); break;
      default: runOperation(action);
    }
  });
});
$("data-tools").addEventListener("change", event => {
  if (topic.id === "graph" && ["mode", "origin"].includes(event.target.id)) runGraph();
  if (event.target.id !== "mode") return;
  if (topic.id === "traversal") runTraversal();
  if (topic.id === "rebuild") {
    const mode = $("mode").value;
    const order = $("order");
    const sample = order.value === buildDefaults[order.dataset.mode] && $("inorder").value === buildDefaults.in;
    $("order-label").textContent = orderNames[mode];
    order.dataset.mode = mode;
    if (sample) {
      order.value = buildDefaults[mode];
      runRebuild();
    } else feedback(`已切换到${orderNames[mode]}和中序，请确认自定义序列后点击「还原二叉树」。`);
  }
});

$("play").addEventListener("click", play);
$("previous").addEventListener("click", () => jump(step - 1));
$("next").addEventListener("click", () => jump(step + 1));
$("reset").addEventListener("click", () => jump(0));
$("seek").addEventListener("input", event => jump(Number(event.target.value)));
$("speed").addEventListener("change", () => { if (timer !== null) { pause(); startTimer(); } });
$("hero-action").addEventListener("click", event => {
  if (pageView !== "lesson") return;
  event.preventDefault();
  $("lesson").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
});
$("complete-button").addEventListener("click", () => {
  if (completed.has(topic.id)) completed.delete(topic.id);
  else completed.add(topic.id);
  studyStorage.write(progressKey, [...completed]);
  renderNav();
});
$("shortcuts").addEventListener("click", () => $("shortcut-dialog").showModal());
const setMenu = open => {
  $("sidebar").classList.toggle("open", open);
  $("menu-button").setAttribute("aria-expanded", open);
};
$("menu-button").addEventListener("click", () => {
  const open = !$("sidebar").classList.contains("open");
  setMenu(open);
  if (open) ($("course-nav").querySelector("[aria-current]") || $("course-nav").querySelector("a"))?.focus();
});
$("course-nav").addEventListener("click", event => {
  const link = event.target.closest("a");
  if (!link) return;
  setMenu(false);
  if (location.hash === link.hash) {
    $("lesson").scrollIntoView();
    $("lesson-title").focus({ preventScroll: true });
  }
});
function routePage(scroll) {
  const [id, query] = location.hash.slice(1).split("?", 2);
  const params = new URLSearchParams(query);
  let heading;
  let selected;
  if (id === "collection") {
    openCatalog();
    heading = $("catalog-title");
  } else if (id === "review" || !id) {
    selected = openReview(params);
    heading = $("review-title");
  } else if (id === "practice") {
    showView("practice", "408 做题");
    openPractice(params);
    renderNav();
    document.title = "408 做题 · 结构实验室";
    heading = $("practice-title");
  } else if (id === "mock") {
    showView("mock", "408 模拟卷");
    openMock(params);
    renderNav();
    document.title = "408 模拟卷 · 结构实验室";
    heading = $("mock-title");
  } else if (Object.hasOwn(byId, id) || !topic) {
    openTopic(id, params);
    heading = $("lesson-title");
  }
  if (selected) {
    selected.scrollIntoView({ block: "start" });
    selected.querySelector("summary").focus({ preventScroll: true });
  } else if (scroll && heading) {
    $(pageView).scrollIntoView();
    heading.focus({ preventScroll: true });
  }
}
window.addEventListener("hashchange", () => routePage(true));
$("catalog-group").addEventListener("change", renderCatalog);
$("catalog-search").addEventListener("input", renderCatalog);
$("review-search").addEventListener("input", event => {
  renderReview(new URLSearchParams({ subject: reviewSubject.slug }), event.target.value);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("sidebar").classList.contains("open")) {
    setMenu(false);
    $("menu-button").focus();
  }
  if (pageView !== "lesson") return;
  if (event.altKey || event.ctrlKey || event.metaKey || document.querySelector("dialog[open]") || event.target.closest("input, select, textarea")) return;
  if (event.key === " " && event.target.closest("button, a")) return;
  const commands = { " ": play, ArrowLeft: () => jump(step - 1), ArrowRight: () => jump(step + 1), r: () => jump(0), R: () => jump(0) };
  if (!Object.hasOwn(commands, event.key)) return;
  event.preventDefault();
  commands[event.key]();
});

function paintHero() {
  const canvas = $("hero-tree");
  const ctx = canvas.getContext("2d");
  const points = [[375,65,42],[243,172,22],[507,172,68],[175,291,12],[304,291,32],[446,291,54],[576,291,76]];
  ctx.fillStyle = "#aec9a3";
  ctx.globalAlpha = .32;
  for (let x = 24; x < canvas.width; x += 26) {
    for (let y = 18; y < canvas.height; y += 26) {
      ctx.beginPath();
      ctx.arc(x, y, 1.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#91c59b";
  ctx.lineWidth = 2;
  points.slice(1).forEach(([x, y], index) => {
    const [px, py] = points[Math.floor(index / 2)];
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(x, y);
    ctx.stroke();
  });
  points.forEach(([x, y, value], index) => {
    ctx.fillStyle = index === 0 ? "#dff69f" : index === 2 ? "#96ca9f" : "#214f3c";
    ctx.beginPath();
    ctx.arc(x, y, index === 0 ? 34 : 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = index <= 2 ? "#b9e29c" : "#82ac8c";
    ctx.stroke();
    ctx.fillStyle = index === 0 || index === 2 ? "#1b4830" : "#e3f4df";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 25px Consolas, monospace";
    ctx.fillText(value, x, y + 1);
  });
}
paintHero();
setupPractice();
setupMock();
routePage(false);
window.addEventListener("studychange", ({ detail }) => {
  if (detail !== null && detail !== progressKey) return;
  completed = new Set(readCompletedLabs());
  renderNav();
});
