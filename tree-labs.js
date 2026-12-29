"use strict";

function readLabTree(text) {
  const tokens = text.trim().toUpperCase().split(/[\s,，]+/).filter(Boolean);
  const labels = tokens.filter(x => x !== "#");
  if (!tokens.length || tokens[0] === "#" || tokens.length > 31 || labels.length > 12
      || labels.some(x => !/^(?:[A-Z]|-?\d{1,2})$/.test(x)) || new Set(labels).size !== labels.length) {
    throw new Error("请输入最多 12 个不同结点，使用单字母或 −99 到 99 的整数。用 # 标识空槽，最多 31 槽。");
  }
  if (tokens.some((x, i) => i && x !== "#" && tokens[Math.floor((i - 1) / 2)] === "#")) {
    throw new Error("空结点不能拥有孩子。");
  }
  return fromLevel(tokens.map(x => x === "#" ? null : x));
}

function treeRows(root) {
  const records = [];
  const stack = [[root, null, 0, 0]];
  while (stack.length) {
    const [node, parent, depth, slot] = stack.pop();
    if (!node) continue;
    records.push({ node, parent, depth, slot });
    stack.push([node.right, node, depth + 1, 2 * slot + 2], [node.left, node, depth + 1, 2 * slot + 1]);
  }
  return records;
}

function treeStudy(root, mode, order) {
  const rows = treeRows(root);
  const frames = [frame({ tree: root }, -1, "逐步查看树形与对应记录。")];
  const visit = treeOrders(root)[order || "in"];
  const position = new Map(visit.map((id, i) => [id, i]));
  if (mode === "properties") {
    const complete = rows.map(r => r.slot).sort((a, b) => a - b).every((slot, i) => slot === i);
    rows.forEach(({ node, parent, depth, slot }) => frames.push(frame({ tree: root, active: [node.id], facts: [
      ["父结点", parent?.id ?? "无"], ["深度（根为 0）", depth], ["孩子数", Number(!!node.left) + Number(!!node.right)], ["顺序槽位", slot],
    ] }, 1, `读取结点 ${node.id} 的父结点、深度和孩子数。`)));
    frames.push(frame({ tree: root, facts: [["结点数", rows.length], ["层数", 1 + Math.max(...rows.map(r => r.depth))],
      ["叶结点", rows.filter(r => !r.node.left && !r.node.right).length], ["完全二叉树", complete ? "是" : "否"]] },
    2, complete ? "按层从左到右的槽位连续，这是一棵完全二叉树。" : "层序中出现空槽后仍有结点，这棵树不是完全二叉树。"));
    return frames;
  }
  const table = [];
  const ordered = mode === "storage" ? rows.toSorted((a, b) => a.slot - b.slot) : visit.map(id => rows.find(r => r.node.id === id));
  for (const { node, slot } of ordered) {
    const { id, left, right } = node;
    const index = position.get(id);
    if (mode === "storage") table.push([id, slot, left?.id ?? "空", right?.id ?? "空"]);
    else table.push([id, visit[index - 1] ?? "空", visit[index + 1] ?? "空",
      left ? `孩子 ${left.id}` : `线索 → ${visit[index - 1] ?? "空"}`,
      right ? `孩子 ${right.id}` : `线索 → ${visit[index + 1] ?? "空"}`]);
    const columns = mode === "storage"
      ? ["结点", "顺序槽位", "左链", "右链"]
      : ["结点", "直接前驱", "直接后继", "左指针", "右指针"];
    frames.push(frame({ tree: root, active: [id], matrix: { columns, rows: table }, output: mode === "storage" ? undefined : visit.slice(0, index + 1) },
      1, mode === "storage" ? `结点 ${id} 在顺序存储的槽位 ${slot}，链式存储则记录两个孩子。` : `处理 ${id}。空左指针连直接前驱，空右指针连直接后继。`));
  }
  frames.push(frame(frames.at(-1).data, 2, mode === "storage" ? "对应表完成。顺序槽位中未列出的下标为空。" : "线索化完成。有孩子的指针保留，只有空指针被改为线索。"));
  return frames;
}

function forestStudy(text) {
  const entries = text.trim().toUpperCase().split(/[\s,，]+/).filter(Boolean);
  const families = new Map();
  const parent = new Map();
  const nodes = new Set();
  for (const entry of entries) {
    const match = entry.match(/^([A-Z]):([A-Z]+)$/);
    if (!match || families.has(match[1])) throw new Error("按 父:孩子序列 输入，每个父结点写一次，例如 A:BCD B:E F:G。");
    const [, id, children] = match;
    families.set(id, [...children]);
    nodes.add(id);
    for (const child of children) {
      if (parent.has(child) || child === id) throw new Error("每个孩子至多有一个父结点，且不可自环。");
      nodes.add(child);
      parent.set(child, id);
    }
  }
  if (!nodes.size || nodes.size > 12) throw new Error("请输入 2–12 个结点的森林。");
  const roots = [...nodes].filter(id => !parent.has(id));
  const checked = new Set();
  function verify(id) {
    checked.add(id);
    for (const child of families.get(id) || []) verify(child);
  }
  roots.forEach(verify);
  if (checked.size !== nodes.size) throw new Error("父子关系存在环。");
  const frames = [frame({ facts: [["森林的根", roots.join("、")]] }, -1, "按输入顺序确定孩子顺序及各棵树的先后。")];
  const rows = [];
  const columns = ["结点", "双亲", "孩子表", "第一个孩子", "下一个兄弟"];
  for (const id of nodes) {
    const owner = parent.get(id);
    const siblings = owner ? families.get(owner) : roots;
    const children = families.get(id) || [];
    const brother = siblings[siblings.indexOf(id) + 1] ?? "空";
    rows.push([id, owner ?? "无", children.join("、") || "空", children[0] ?? "空", brother]);
    frames.push(frame({ matrix: { columns, rows } }, 1, `${id} 的第一个孩子走左链，下一个兄弟走右链。`));
  }
  const convert = ids => ids.length ? {
    id: ids[0], label: ids[0], left: convert(families.get(ids[0]) || []), right: convert(ids.slice(1)),
  } : null;
  const tree = convert(roots);
  const orders = treeOrders(tree);
  frames.push(frame({ tree, matrix: { columns, rows }, facts: [
    ["森林先序", orders.pre.join(" → ")], ["森林中序", orders.in.join(" → ")],
  ] }, 2, "转换完成。左链指向第一个孩子，右链指向下一个兄弟。森林各棵树的根也按兄弟相连。"));
  return frames;
}

function unionFindStudy(size, input) {
  const parent = Array.from({ length: size }, (_, i) => i);
  const rank = Array(size).fill(0);
  const operations = input.trim().split(/[\s,，]+/).filter(Boolean).map(token => {
    const match = token.match(/^(\d)(?:-(\d))?$/);
    if (!match || Number(match[1]) >= size || (match[2] != null && Number(match[2]) >= size)) throw new Error("用 0-1 表示合并，用 0 表示查询。编号从 0 开始。");
    return match.slice(1).filter(x => x != null).map(Number);
  });
  if (operations.length > 16) throw new Error("一次最多演示 16 项操作。");
  const header = ["编号", ...parent.map((_, i) => i)];
  const view = () => ({ matrix: { columns: header, rows: [["父指针", ...parent], ["秩", ...rank]] } });
  const frames = [frame(view(), -1, "每个元素最初单独成组，父指针指向自己。")];
  const add = (line, msg) => frames.push(frame(view(), line, msg));
  function find(v) {
    let root = v;
    const path = [v];
    while (root !== parent[root]) { root = parent[root]; path.push(root); }
    add(0, `沿父指针 ${path.join(" → ")} 找到代表元 ${root}。`);
    for (const node of path) parent[node] = root;
    if (path.length > 2) add(1, `路径压缩后，路上的结点直接指向 ${root}。`);
    return root;
  }
  for (const [a, b] of operations) {
    let u = find(a);
    if (b == null) continue;
    let v = find(b);
    if (u === v) { add(2, "两个元素已在同一集合。"); continue; }
    if (rank[u] < rank[v]) [u, v] = [v, u];
    parent[v] = u;
    if (rank[u] === rank[v]) rank[u]++;
    add(2, `按秩把根 ${v} 挂到 ${u} 下方。`);
  }
  add(3, "全部操作完成。父指针相同或最终到达同一根的元素属于同一集合。");
  return frames;
}

const keyedNode = id => ({ id, label: id, left: null, right: null });

function bstStudy(input, target, mode) {
  if (mode === "validate") {
    const root = readLabTree(input);
    const rows = treeOrders(root).in;
    if (rows.some(x => !/^-?\d+$/.test(x))) throw new Error("判断二叉搜索树时请使用整数标记。");
    const frames = [frame({ tree: root }, -1, "先得到中序序列，再检查是否严格递增。")];
    const seen = [];
    let valid = true;
    for (const id of rows) {
      if (seen.length && Number(seen.at(-1)) >= Number(id)) valid = false;
      seen.push(id);
      frames.push(frame({ tree: root, active: [id], output: [...seen] }, 0, valid ? `记录 ${id}，序列仍严格递增。` : `记录 ${id}，中序序列不再严格递增。`));
    }
    frames.push(frame({ tree: root, output: seen }, 3, valid ? "它是二叉搜索树。" : "它不满足二叉搜索树的严格大小关系。"));
    return frames;
  }
  let root = bstRoot(labIntegers(input));
  const frames = [frame({ tree: root }, -1, `查找并删除 ${target}。有两个孩子时使用中序后继替换。`)];
  function remove(node, key) {
    if (!node) return null;
    frames.push(frame({ tree: root, active: [node.id] }, 0, `在结点 ${node.id} 比较目标 ${key}。`));
    if (key < node.id) node.left = remove(node.left, key);
    else if (key > node.id) node.right = remove(node.right, key);
    else {
      if (!node.left || !node.right) return node.left || node.right;
      let successor = node.right;
      while (successor.left) successor = successor.left;
      frames.push(frame({ tree: root, active: [node.id, successor.id] }, 1, `用右子树的最小值 ${successor.id} 替换 ${node.id}。`));
      const value = successor.id;
      node.right = remove(node.right, value);
      node.id = node.label = value;
    }
    return node;
  }
  const found = treeOrders(root).in.includes(target);
  root = remove(root, target);
  frames.push(frame({ tree: root, output: treeOrders(root).in }, 3, found ? `已删除 ${target}。` : `没有找到 ${target}。`));
  return frames;
}

function avlStudy(values) {
  let root = null;
  const height = node => node?.height || 0;
  function refresh(node) { node.height = 1 + Math.max(height(node.left), height(node.right)); }
  function turn(node, toward) {
    const other = toward === "left" ? "right" : "left";
    const head = node[other];
    node[other] = head[toward];
    head[toward] = node;
    refresh(node);
    refresh(head);
    return head;
  }
  const frames = [frame({ tree: root }, -1, "依次插入不同的键。回溯时更新结点高度并修复失衡。")];
  for (const id of values) {
    const rotations = [];
    function insert(node) {
      if (!node) return { ...keyedNode(id), height: 1 };
      if (id === node.id) return node;
      const side = id < node.id ? "left" : "right";
      node[side] = insert(node[side]);
      refresh(node);
      const balance = height(node.left) - height(node.right);
      if (balance > 1) {
        if (height(node.left.left) < height(node.left.right)) {
          rotations.push(`${node.id} 处 LR：先左转子结点，再右转`);
          node.left = turn(node.left, "left");
        } else rotations.push(`${node.id} 处 LL：单次右转`);
        return turn(node, "right");
      }
      if (balance < -1) {
        if (height(node.right.right) < height(node.right.left)) {
          rotations.push(`${node.id} 处 RL：先右转子结点，再左转`);
          node.right = turn(node.right, "right");
        } else rotations.push(`${node.id} 处 RR：单次左转`);
        return turn(node, "left");
      }
      return node;
    }
    root = insert(root);
    frames.push(frame({ tree: root, active: [id], facts: [["高度", height(root)]] }, rotations.length ? 2 : 1,
      rotations.length ? `插入 ${id} 后，${rotations.join("；")}。` : `处理 ${id}，无需旋转。`));
  }
  frames.push(frame({ tree: root, output: treeOrders(root).in }, 3, "构建完成。每个结点的左右子树高度差至多为 1。"));
  return frames;
}

function redBlackStudy(values, target, mode) {
  const changes = [];
  let root = null;
  const red = node => Boolean(node?.red);
  function rotate(node, dir) {
    const other = dir === "left" ? "right" : "left";
    const head = node[other];
    node[other] = head[dir];
    head[dir] = node;
    head.red = node.red;
    node.red = true;
    changes.push(`${node.id} ${dir === "left" ? "左" : "右"}旋`);
    return head;
  }
  function flip(node) {
    node.red = !node.red;
    node.left.red = !node.left.red;
    node.right.red = !node.right.red;
    changes.push(`${node.id} 与两个孩子翻色`);
  }
  function fix(node) {
    if (red(node.right) && !red(node.left)) node = rotate(node, "left");
    if (red(node.left) && red(node.left.left)) node = rotate(node, "right");
    if (red(node.left) && red(node.right)) flip(node);
    return node;
  }
  function insert(node, id) {
    if (!node) return { ...keyedNode(id), red: true };
    if (id < node.id) node.left = insert(node.left, id);
    else if (id > node.id) node.right = insert(node.right, id);
    return fix(node);
  }
  function moveLeft(node) {
    flip(node);
    if (red(node.right.left)) {
      node.right = rotate(node.right, "right");
      node = rotate(node, "left");
      flip(node);
    }
    return node;
  }
  function moveRight(node) {
    flip(node);
    if (red(node.left.left)) {
      node = rotate(node, "right");
      flip(node);
    }
    return node;
  }
  function remove(node, id) {
    if (id < node.id) {
      if (!red(node.left) && !red(node.left?.left)) node = moveLeft(node);
      node.left = remove(node.left, id);
    } else {
      if (red(node.left)) node = rotate(node, "right");
      if (id === node.id && !node.right) return null;
      if (!red(node.right) && !red(node.right?.left)) node = moveRight(node);
      if (id === node.id) {
        let successor = node.right;
        while (successor.left) successor = successor.left;
        const key = successor.id;
        node.right = remove(node.right, key);
        node.id = node.label = key;
      } else node.right = remove(node.right, id);
    }
    return fix(node);
  }
  const frames = [frame({ tree: root }, -1, "使用左倾红黑树规则。红色结点表示它与父结点之间是红链接。")];
  for (const key of values) {
    changes.length = 0;
    root = insert(root, key);
    root.red = false;
    frames.push(frame({ tree: root, facts: [["修复动作", changes.join(" → ") || "无"]] }, 1, `处理插入 ${key}，最后把根染黑。`));
  }
  if (mode === "delete") {
    const found = treeOrders(root).in.includes(target);
    if (found) {
      changes.length = 0;
      if (!red(root.left) && !red(root.right)) root.red = true;
      root = remove(root, target);
      if (root) root.red = false;
    }
    frames.push(frame({ tree: root, facts: [["修复动作", found ? changes.join(" → ") || "无" : "无"]] }, 2,
      found ? `删除 ${target} 后用旋转和翻色修复树形。` : `树中没有 ${target}，没有删除。`));
  }
  frames.push(frame({ tree: root, output: treeOrders(root).in }, 3, "操作结束。检查根为黑色、没有相邻红结点、各条根到空指针路径的黑高度相等。"));
  return frames;
}

const multiNode = (keys = [], children = []) => ({ keys, children });

function bTreeStudy(values, target, mode, degree) {
  let root = multiNode();
  const frames = [frame({ multi: root }, -1, `最小度数 t = ${degree}，每个结点最多容纳 ${2 * degree - 1} 个键。`)];
  const operations = [];
  const emit = (line, text) => frames.push(frame({ multi: root, facts: [["当前操作", operations.join(" → ") || "无"]] }, line, text));
  function split(parent, i) {
    const node = parent.children[i];
    const mid = node.keys[degree - 1];
    parent.keys.splice(i, 0, mid);
    parent.children.splice(i + 1, 0, multiNode(node.keys.splice(degree), node.children.splice(degree)));
    node.keys.pop();
    operations.push(`分裂并提升 ${mid}`);
  }
  function locate(node, key) {
    let index = 0;
    while (index < node.keys.length && node.keys[index] < key) index++;
    return index;
  }
  function find(node, key) {
    const i = locate(node, key);
    return node.keys[i] === key || (node.children[i] ? find(node.children[i], key) : false);
  }
  for (const key of values) {
    if (find(root, key)) continue;
    operations.length = 0;
    if (root.keys.length === 2 * degree - 1) { root = multiNode([], [root]); split(root, 0); }
    let node = root;
    while (node.children.length) {
      let index = locate(node, key);
      if (node.children[index].keys.length === 2 * degree - 1) {
        split(node, index);
        if (node.keys[index] < key) index++;
      }
      node = node.children[index];
    }
    node.keys.splice(locate(node, key), 0, key);
    emit(operations.length ? 1 : 0, `插入键 ${key}，同一结点内的键保持有序。`);
  }
  function merge(node, i) {
    const child = node.children[i];
    const sibling = node.children.splice(i + 1, 1)[0];
    const middle = node.keys.splice(i, 1)[0];
    child.keys.push(middle, ...sibling.keys);
    child.children.push(...sibling.children);
    operations.push(`围绕 ${middle} 合并兄弟`);
    return child;
  }
  function extreme(node, side) {
    while (node.children.length) node = side === "min" ? node.children[0] : node.children.at(-1);
    return side === "min" ? node.keys[0] : node.keys.at(-1);
  }
  function remove(node, key) {
    const i = locate(node, key);
    if (node.keys[i] === key) {
      if (!node.children.length) { node.keys.splice(i, 1); return; }
      if (node.children[i].keys.length >= degree) {
        const prev = extreme(node.children[i], "max");
        node.keys[i] = prev;
        operations.push(`以前驱 ${prev} 替换 ${key}`);
        remove(node.children[i], prev);
      } else if (node.children[i + 1].keys.length >= degree) {
        const next = extreme(node.children[i + 1], "min");
        node.keys[i] = next;
        operations.push(`以后继 ${next} 替换 ${key}`);
        remove(node.children[i + 1], next);
      } else remove(merge(node, i), key);
      return;
    }
    let child = node.children[i];
    if (!child) return;
    if (child.keys.length < degree) {
      const left = node.children[i - 1];
      const right = node.children[i + 1];
      if (left?.keys.length >= degree) {
        child.keys.unshift(node.keys[i - 1]);
        node.keys[i - 1] = left.keys.pop();
        if (left.children.length) child.children.unshift(left.children.pop());
        operations.push("向左兄弟借键");
      } else if (right?.keys.length >= degree) {
        child.keys.push(node.keys[i]);
        node.keys[i] = right.keys.shift();
        if (right.children.length) child.children.push(right.children.shift());
        operations.push("向右兄弟借键");
      } else child = right ? merge(node, i) : merge(node, i - 1);
    }
    remove(child, key);
  }
  if (mode === "delete") {
    operations.length = 0;
    if (find(root, target)) {
      remove(root, target);
      if (!root.keys.length && root.children.length) root = root.children[0];
      emit(2, `删除键 ${target}，通过借键或合并保持非根结点的最少键数。`);
    } else emit(2, `没有找到 ${target}。`);
  }
  frames.push(frame({ multi: root }, 3, "操作完成。所有叶结点仍在同一层。"));
  return frames;
}

function bPlusStudy(values, lo, hi) {
  if (lo > hi) throw new Error("区间左端不能大于右端。");
  const keys = [...new Set(values)].sort((a, b) => a - b);
  const partition = (items, max) => {
    const groups = Math.ceil(items.length / max);
    return Array.from({ length: groups }, (_, i) => items.slice(
      Math.floor(items.length * i / groups), Math.floor(items.length * (i + 1) / groups),
    ));
  };
  const leaves = partition(keys, 3).map(group => ({ ...multiNode(group), min: group[0] }));
  let level = leaves;
  let layers = 1;
  const view = () => ({ leaves: leaves.map(leaf => leaf.keys) });
  const frames = [frame(view(), 0, "先把有序数据批量装入叶页，并按键值顺序串成链。")];
  while (level.length > 1) {
    level = partition(level, 3).map(children => ({ ...multiNode(children.slice(1).map(node => node.min), children), min: children[0].min }));
    layers++;
    frames.push(frame({ ...view(), multi: level.length === 1 ? level[0] : null, facts: [["已构造层数", layers]] },
      1, "逐层生成索引：内部结点的分隔键取右侧孩子的最小键。"));
  }
  const root = level[0];
  const output = [];
  let page = leaves.findIndex(leaf => leaf.keys.at(-1) >= lo);
  for (; page >= 0 && page < leaves.length; page++) {
    const valuesHere = leaves[page].keys;
    if (valuesHere[0] > hi) break;
    output.push(...valuesHere.filter(key => key >= lo && key <= hi));
    frames.push(frame({ ...view(), multi: root, leaf: page, output: [...output] }, 2, `扫描叶页 ${page + 1}，收集 [${lo}, ${hi}] 内的数据。`));
  }
  frames.push(frame({ ...view(), multi: root, output }, 3, output.length ? "区间查找完成。" : "范围内没有数据。"));
  return frames;
}
