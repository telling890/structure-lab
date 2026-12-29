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

function drawBits(data) {
  if (!data.bits?.length) return "";
  return `<div class="bit-display">${data.bits.map(([label, values]) => `<div class="bit-row"><strong>${htmlText(label)}</strong><div>${values.map((value,i) =>
    `<b class="${data.bitIndex === i ? "active" : value === "分" || value === "1" ? "done" : ""}">${htmlText(value)}</b>`).join("")}</div></div>`).join("")}</div>`;
}

function drawClock(clock) {
  if (!clock) return "";
  const ticks = Array.from({ length: clock.now }, (_,i) => i+1);
  return `<div class="lab-table"><table class="clock-table"><caption class="sr-only">流水线周期图</caption><thead><tr>
    <th scope="col">指令</th>${ticks.map(i => `<th scope="col">${i}</th>`).join("")}</tr></thead><tbody>${clock.rows.map(([label,cells]) =>
      `<tr><th scope="row">${htmlText(label)}</th>${ticks.map(i => `<td class="${cells[i] === "停顿" ? "clock-stall" : cells[i] ? "clock-stage" : ""}">${htmlText(cells[i])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function drawTimeline(parts) {
  if (!parts?.length) return "";
  const lanes = [...new Set(parts.map(p => p.lane))];
  const end = Math.max(...parts.map(p => p.end));
  return `<div class="timeline-display"><div class="timeline-caption"><span>时刻 0</span><span>${Number(end.toFixed(3))}</span></div>${lanes.map(lane =>
    `<div class="time-lane"><strong>${htmlText(lane)}</strong><div class="time-track">${parts.filter(p => p.lane === lane).map(p =>
      `<b class="time-${["green","blue","neutral"].includes(p.tone) ? p.tone : "neutral"}" style="left:${100*p.start/end}%;width:${100*(p.end-p.start)/end}%" title="${htmlText(p.label)}：${Number(p.start.toFixed(3))}–${Number(p.end.toFixed(3))}">${htmlText(p.label)}</b>`).join("")}</div></div>`).join("")}</div>`;
}

function drawWave(wave) {
  if (!wave?.values.length) return "";
  const dx = 18;
  const width = wave.values.length * dx + 32;
  const y = value => value ? 22 : 61;
  const path = wave.values.map((value,i) => i ? `H ${16+i*dx} V ${y(value)}` : `M 16 ${y(value)}`).join(" ") + ` H ${width-16}`;
  return `<div class="wave-pane"><svg class="signal-wave" viewBox="0 0 ${width} 91" role="img" aria-label="半比特电平波形">
    ${wave.symbols.map((bit,i) => `<line x1="${16+2*i*dx}" y1="12" x2="${16+2*i*dx}" y2="67"/><text x="${16+(2*i+1)*dx}" y="84">${bit}</text>`).join("")}
    <path d="${path}"/></svg></div>`;
}

function drawCustomLab(f) {
  const data = f.data;
  const matrix = data.matrix ? `<div class="lab-table"><table><caption class="sr-only">当前状态表</caption><thead><tr>${data.matrix.columns.map(name =>
    `<th scope="col">${htmlText(name)}</th>`).join("")}</tr></thead><tbody>${data.matrix.rows.map((row, i) =>
    `<tr class="${data.activeRow === i ? "active-row" : ""}">${row.map((value, j) => j ? `<td class="${data.cell?.[0] === i && data.cell[1] === j ? "active-cell" : ""}">${htmlText(value)}</td>`
    : `<th scope="row">${htmlText(value)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>` : "";
  const facts = data.facts?.length ? `<dl class="lab-facts">${data.facts.map(([name,value]) => `<div><dt>${htmlText(name)}</dt><dd>${htmlText(value)}</dd></div>`).join("")}</dl>` : "";
  const leaves = data.leaves ? `<div class="lab-output"><strong>叶页链</strong>${data.leaves.map((keys,i) => `<b class="${i === data.leaf ? "active" : ""}">${keys.join(" | ")}</b>`).join("<span>→</span>")}</div>` : "";
  const output = data.output ? `<div class="lab-output"><strong>当前序列</strong>${data.output.length ? data.output.map(value => `<b>${htmlText(value)}</b>`).join("") : "<span>空</span>"}</div>` : "";
  const tree = data.tree ? drawNodes({ active: data.active }, treeLayout([data.tree])) : "";
  const diagram = data.graph ? drawLabGraph(data) : data.multi ? drawMultiTree(data.multi) : tree;
  return diagram + drawBits(data) + drawClock(data.clock) + drawTimeline(data.timeline) + drawWave(data.wave) + output + leaves + facts + matrix ||
    '<div class="array-diagram"><span class="empty-stage">推进一步，查看操作后的状态。</span></div>';
}
