"use strict";

function parseGraph(nodesText, edgesText, directed) {
  const vertices = nodesText.trim().toUpperCase().split(/[\s,，]+/).filter(Boolean);
  if (vertices.length < 2 || vertices.length > 7 || vertices.some(v => !/^[A-Z]$/.test(v)) || new Set(vertices).size !== vertices.length) {
    throw new Error("请输入 2–7 个不同的单字母顶点，用空格分隔。");
  }
  const used = new Set();
  const edges = edgesText.trim().toUpperCase().split(/[\s,，]+/).filter(Boolean).map(spec => {
    const match = spec.match(/^([A-Z])[-＞>]([A-Z])(?::(\d{1,2}))?$/);
    if (!match || match[1] === match[2] || !vertices.includes(match[1]) || !vertices.includes(match[2])) {
      throw new Error("请输入合法的边，例如 A-B:4 或 A>B:4。顶点须在列表中，且不可自环。");
    }
    const [, u, v, weight] = match;
    const key = directed ? u + v : [u, v].sort().join("");
    if (used.has(key)) throw new Error("每对顶点之间同一方向只写一条边。");
    used.add(key);
    return { u, v, w: weight === undefined ? 1 : Number(weight), key };
  });
  return { vertices, edges, directed };
}

const labelDistance = value => Number.isFinite(value) ? value : "∞";
const vertexRow = (label, vertices, values) => [label, ...vertices.map(v => labelDistance(values.get(v)))];

function graphContext(model, intro) {
  const base = { graph: model };
  const frames = [frame(base, -1, intro)];
  const add = (line, message, view = {}) => frames.push(frame({ ...base, ...view }, line, message));
  return { frames, add };
}

function graphStorage(model, representation) {
  const { vertices, edges, directed } = model;
  const { frames, add } = graphContext(model, "依次读取边，观察每条边如何写入存储结构。");
  const adjacency = new Map(vertices.map(v => [v, []]));
  for (const { u, v, w, key } of edges) {
    adjacency.get(u).push([v, w]);
    if (!directed) adjacency.get(v).push([u, w]);
    const matrix = representation === "matrix" ? {
      columns: ["起点 / 终点", ...vertices],
      rows: vertices.map(from => [from, ...vertices.map(to => {
        if (from === to) return "—";
        return adjacency.get(from).find(([end]) => end === to)?.[1] ?? "·";
      })]),
    } : {
      columns: ["顶点", "邻接结点（权值）", directed ? "出度" : "度"],
      rows: vertices.map(from => [from, adjacency.get(from).map(([to, weight]) => `${to}(${weight})`).join(" → ") || "空", adjacency.get(from).length]),
    };
    add(1, directed ? `记录有向边 ${u} → ${v}。` : `记录无向边 ${u} — ${v}，两个端点各保存一项。`, { matrix, activeEdges: [key] });
  }
  add(2, `存储完成。共 ${vertices.length} 个顶点、${edges.length} 条边。`, { matrix: frames.at(-1).data.matrix });
  return frames;
}

function minimumSpanning(model, mode, start) {
  const { vertices, edges } = model;
  const { frames, add } = graphContext(model, "从加权无向图中选择边，目标是连通全部顶点且总权值最小。");
  const accepted = [];
  const reached = new Set([start]);
  let total = 0;
  const weights = () => ({ accepted: [...accepted], facts: [["已选边", accepted.length], ["总权值", total]] });
  function take(edge) {
    total += edge.w;
    accepted.push(edge.key);
    add(2, `选中 ${edge.u} — ${edge.v}（权值 ${edge.w}）。`, weights());
  }
  const ordered = edges.toSorted((a, b) => a.w - b.w || a.key.localeCompare(b.key));
  if (mode === "prim") {
    add(0, `以 ${start} 为起点，每轮只看跨出已选顶点集合的边。`, { active: [start] });
    while (reached.size < vertices.length) {
      const edge = ordered.find(({ u, v }) => reached.has(u) !== reached.has(v));
      if (!edge) break;
      add(1, `当前最轻跨界边为 ${edge.u} — ${edge.v}。`, { ...weights(), activeEdges: [edge.key], active: [...reached] });
      reached.add(edge.u);
      reached.add(edge.v);
      take(edge);
    }
  } else {
    const roots = new Map(vertices.map(v => [v, v]));
    function find(v) { while (v !== roots.get(v)) v = roots.get(v); return v; }
    for (const edge of ordered) {
      if (accepted.length === vertices.length - 1) break;
      const a = find(edge.u);
      const b = find(edge.v);
      add(1, `按权值检查 ${edge.u} — ${edge.v}（${edge.w}）。`, { ...weights(), activeEdges: [edge.key] });
      if (a === b) {
        add(2, "这条边的两个端点已经连通，加入会形成环，跳过。", { ...weights(), activeEdges: [edge.key] });
        continue;
      }
      roots.set(a, b);
      take(edge);
    }
  }
  add(3, accepted.length === vertices.length - 1
    ? `最小生成树完成，总权值 ${total}。`
    : mode === "prim" ? "无法覆盖全图。起点所在的连通分量仍已生成一棵树。" : "全图不连通，得到最小生成森林。", weights());
  return frames;
}

function shortestPaths(model, mode, start) {
  const { vertices, edges, directed } = model;
  const matrix = vertices.map(u => vertices.map(v => u === v ? 0 : Infinity));
  for (const { u, v, w } of edges) {
    const i = vertices.indexOf(u);
    const j = vertices.indexOf(v);
    matrix[i][j] = w;
    if (!directed) matrix[j][i] = w;
  }
  const { frames, add } = graphContext(model, mode === "floyd" ? "从邻接矩阵开始，逐个放开允许经过的中间顶点。" : `从 ${start} 出发，每轮确定当前距离最短的未确定顶点。`);
  if (mode === "floyd") {
    const view = () => ({ matrix: { columns: ["起点 / 终点", ...vertices], rows: matrix.map((row, i) => [vertices[i], ...row.map(labelDistance)]) } });
    add(0, "初始距离是直连边权；没有直连边的两点距离暂记为无穷。", view());
    vertices.forEach((via, k) => {
      add(1, `本轮允许经过 ${via}。比较原距离与经过它的候选距离。`, { ...view(), active: [via] });
      vertices.forEach((u, i) => vertices.forEach((v, j) => {
        const candidate = matrix[i][k] + matrix[k][j];
        if (candidate >= matrix[i][j]) return;
        const old = labelDistance(matrix[i][j]);
        matrix[i][j] = candidate;
        add(2, `经过 ${via}，${u} 到 ${v} 的距离从 ${old} 缩短为 ${candidate}。`, {
          ...view(), active: [via, u, v], cell: [i, j + 1],
        });
      }));
    });
    add(3, "已考虑所有中间顶点。矩阵给出所有顶点对的最短距离。", view());
  } else {
    const dist = new Map(vertices.map(v => [v, v === start ? 0 : Infinity]));
    const prev = new Map(vertices.map(v => [v, "—"]));
    const visited = new Set();
    const view = () => ({ done: [...visited], matrix: {
      columns: ["顶点", ...vertices],
      rows: [vertexRow("距离", vertices, dist), ["前驱", ...vertices.map(v => prev.get(v))]],
    } });
    add(0, `${start} 的距离置 0，其他点暂记为无穷。`, view());
    while (visited.size < vertices.length) {
      const v = vertices.filter(u => !visited.has(u)).sort((a, b) => dist.get(a) - dist.get(b))[0];
      if (!Number.isFinite(dist.get(v))) break;
      visited.add(v);
      add(1, `确定 ${v} 的最短距离为 ${dist.get(v)}。`, { ...view(), active: [v] });
      vertices.forEach((u, j) => {
        if (visited.has(u)) return;
        const candidate = dist.get(v) + matrix[vertices.indexOf(v)][j];
        if (candidate >= dist.get(u)) return;
        dist.set(u, candidate);
        prev.set(u, v);
        add(2, `经 ${v} 到 ${u} 的距离可缩短为 ${candidate}，更新距离和前驱。`, { ...view(), active: [v, u], cell: [0, j + 1] });
      });
    }
    add(3, `求解结束。表中 ∞ 表示从 ${start} 无法到达。`, view());
  }
  return frames;
}

function topologicalRun(model, critical = false) {
  const { vertices, edges } = model;
  const { frames, add } = graphContext(model, critical ? "先拓扑排序，沿拓扑序求事件最早时间，再逆序求最晚时间。" : "统计各点入度。反复取出入度为 0 的点，删去它的出边。");
  const indegree = new Map(vertices.map(v => [v, 0]));
  const earliest = new Map(vertices.map(v => [v, 0]));
  const endOrder = [];
  edges.forEach(({ v }) => indegree.set(v, indegree.get(v) + 1));
  const queue = vertices.filter(v => indegree.get(v) === 0);
  const view = () => ({
    done: [...endOrder], output: [...endOrder], facts: [["可出队", queue.join(" → ") || "空"]],
    matrix: { columns: ["顶点", ...vertices], rows: [vertexRow("当前入度", vertices, indegree)] },
  });
  add(0, "先把所有入度为 0 的顶点入队。", view());
  while (queue.length) {
    const u = queue.shift();
    endOrder.push(u);
    for (const edge of edges.filter(e => e.u === u)) {
      indegree.set(edge.v, indegree.get(edge.v) - 1);
      if (indegree.get(edge.v) === 0) queue.push(edge.v);
      earliest.set(edge.v, Math.max(earliest.get(edge.v), earliest.get(u) + edge.w));
    }
    add(1, `${u} 出队。移除它的出边，将因此变成零入度的顶点入队。`, { ...view(), active: [u] });
  }
  if (endOrder.length < vertices.length) {
    add(2, "队列已空但还有顶点未输出，说明图中存在有向环。", view());
    return frames;
  }
  if (!critical) {
    add(2, "获得一种合法的拓扑序。同一张图可能有多种合法顺序。", view());
    return frames;
  }
  const duration = Math.max(...earliest.values());
  const latest = new Map(vertices.map(v => [v, duration]));
  const times = () => ({ matrix: { columns: ["事件", ...vertices], rows: [
    vertexRow("最早", vertices, earliest), vertexRow("最晚（计算中）", vertices, latest),
  ] }, facts: [["最短总工期", duration]] });
  add(2, `所有事件的最早时间已经算出，最大值 ${duration} 是最短总工期。`, times());
  for (const u of endOrder.toReversed()) {
    for (const { v, w } of edges.filter(e => e.u === u)) latest.set(u, Math.min(latest.get(u), latest.get(v) - w));
    add(3, `逆序更新 ${u} 的最晚时间为 ${latest.get(u)}。`, { ...times(), active: [u] });
  }
  const criticalEdges = edges.filter(({ u, v, w }) => latest.get(v) - earliest.get(u) - w === 0);
  const result = times();
  result.matrix.rows[1][0] = "最晚";
  add(4, "标出的活动时差为 0。延迟其中任何一项都会拖延总工期。", {
    ...result, accepted: criticalEdges.map(e => e.key), output: criticalEdges.map(e => `${e.u}→${e.v}`),
  });
  return frames;
}
