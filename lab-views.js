"use strict";

const htmlText = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

function drawLabGraph(data) {
  const { vertices, edges, directed } = data.graph;
  const positions = new Map(vertices.map((v, i) => {
    const a = 2 * Math.PI * i / vertices.length - Math.PI / 2;
    return [v, [220 + 157 * Math.cos(a), 108 + 74 * Math.sin(a)]];
  }));
  const links = edges.map(({ u, v, w, key }) => {
    const [x1,y1] = positions.get(u);
    const [x2,y2] = positions.get(v);
    const distance = Math.hypot(x2-x1,y2-y1);
    const dx = (x2-x1)/distance;
    const dy = (y2-y1)/distance;
    const reverse = directed && edges.some(edge => edge.u === v && edge.v === u);
    const shift = reverse ? 6 : 0;
    const target = directed ? 23 : 16;
    const cls = data.activeEdges?.includes(key) ? "active-edge" : data.accepted?.includes(key) ? "chosen-edge" : "";
    return `<g class="${cls}"><line x1="${x1+16*dx-shift*dy}" y1="${y1+16*dy+shift*dx}" x2="${x2-target*dx-shift*dy}" y2="${y2-target*dy+shift*dx}" ${directed ? 'marker-end="url(#graph-arrow)"' : ""}/>${data.showWeights === false ? "" : `<text class="edge-bit" x="${(x1+x2)/2-(shift+6)*dy}" y="${(y1+y2)/2+(shift+6)*dx}">${w}</text>`}</g>`;
  }).join("");
  const points = vertices.map(v => {
    const [x,y] = positions.get(v);
    return `<g class="${status(data,v)}"><circle cx="${x}" cy="${y}" r="16"/><text x="${x}" y="${y}">${v}</text></g>`;
  }).join("");
  return `<svg class="node-diagram graph-lab" viewBox="0 0 440 217" role="img" aria-label="${directed ? "有向图" : "无向图"}"><defs><marker id="graph-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#436953"/></marker></defs>${links}${points}</svg>`;
}

function drawTraversalGraph(f) {
  const diagram = drawLabGraph({ ...f.data, active: f.active, changed: f.changed, done: f.done });
  return diagram + (f.output?.length ? `<div class="graph-caption">已记录 <strong>${f.output.join(" → ")}</strong></div>` : "");
}

function drawMultiTree(root) {
  if (!root?.keys.length) return "";
  const points = [];
  const edges = [];
  let leaf = 0;
  let height = 0;
  function place(node, depth) {
    height = Math.max(height, depth);
    const children = node.children.map(child => place(child, depth + 1));
    const x = children.length ? (children[0].x + children.at(-1).x) / 2 : 54 + leaf++ * 103;
    const item = { x, y: 30 + 55 * depth, label: node.keys.join(" | ") };
    points.push(item);
    for (const p of children) edges.push([item, p]);
    return item;
  }
  place(root, 0);
  return `<svg class="node-diagram multi-tree" viewBox="0 0 ${Math.max(leaf * 103 + 10, 110)} ${height * 55 + 60}" role="img" aria-label="多路树">${edges.map(([a,b]) =>
    `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`).join("")}${points.map(({x,y,label}) =>
    `<g><rect x="${x-49}" y="${y-13}" width="98" height="26" rx="4"/><text x="${x}" y="${y}">${htmlText(label)}</text></g>`).join("")}</svg>`;
}

function drawCustomLab(f) {
  const data = f.data;
  const matrix = data.matrix ? `<div class="lab-table"><table><caption class="sr-only">当前状态表</caption><thead><tr>${data.matrix.columns.map(name =>
    `<th scope="col">${htmlText(name)}</th>`).join("")}</tr></thead><tbody>${data.matrix.rows.map((row, i) =>
    `<tr>${row.map((value, j) => j ? `<td class="${data.cell?.[0] === i && data.cell[1] === j ? "active-cell" : ""}">${htmlText(value)}</td>`
    : `<th scope="row">${htmlText(value)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const facts = data.facts?.length ? `<dl class="lab-facts">${data.facts.map(([name,value]) => `<div><dt>${htmlText(name)}</dt><dd>${htmlText(value)}</dd></div>`).join("")}</dl>` : "";
  const leaves = data.leaves ? `<div class="lab-output"><strong>叶页链</strong>${data.leaves.map((keys,i) => `<b class="${i === data.leaf ? "active" : ""}">${keys.join(" | ")}</b>`).join("<span>→</span>")}</div>` : "";
  const output = data.output ? `<div class="lab-output"><strong>当前序列</strong>${data.output.length ? data.output.map(value => `<b>${htmlText(value)}</b>`).join("") : "<span>空</span>"}</div>` : "";
  const tree = data.tree ? drawNodes({ active: data.active }, treeLayout([data.tree])) : "";
  const diagram = data.graph ? drawLabGraph(data) : data.multi ? drawMultiTree(data.multi) : tree;
  return diagram + output + leaves + facts + matrix || '<div class="array-diagram"><span class="empty-stage">推进一步，查看操作后的状态。</span></div>';
}
