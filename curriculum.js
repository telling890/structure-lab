"use strict";

const frame = (data, line, message, extra = {}) => ({ data: structuredClone(data), line, message, ...extra });
const initial = (data, message) => frame(data, -1, message);
const maxItems = 10;

function bubble(values) {
  const data = [...values];
  const frames = [initial(data, "点击播放或单步前进，从第 0 项开始比较相邻元素。")];
  const done = [];
  let comparisons = 0;
  let swaps = 0;
  const add = (line, message, active = [], changed = []) => frames.push(frame(data, line, message, {
    active, changed, done: [...done], metrics: { 比较: comparisons, 交换: swaps },
  }));
  for (let end = data.length - 1; end > 0; end--) {
    let swapped = false;
    for (let j = 0; j < end; j++) {
      const [left, right] = data.slice(j, j + 2);
      comparisons++;
      add(2, `比较下标 ${j} 和 ${j + 1}：${left} ${left > right ? ">" : "≤"} ${right}。`, [j, j + 1]);
      if (left <= right) continue;
      [data[j], data[j + 1]] = [right, left];
      swaps++;
      swapped = true;
      add(3, `${left} 比 ${right} 大，交换它们的位置。`, [], [j, j + 1]);
    }
    done.push(end);
    add(4, `本轮最大值 ${data[end]} 已到达它的最终位置。`);
    if (!swapped) break;
  }
  done.push(...data.map((_, index) => index).filter(index => !done.includes(index)));
  add(5, `排序完成。升序结果为 ${data.join("、")}。`);
  return frames;
}

function quickSort(values) {
  const data = [...values];
  const frames = [initial(data, "选择区间末尾作为基准值，扫描其余元素并划分区间。")];
  const done = [];
  let comparisons = 0;
  let swaps = 0;
  function partition(lo, hi) {
    if (lo > hi) return;
    if (lo === hi) {
      done.push(lo);
      return;
    }
    const pivot = data[hi];
    const add = (line, message, marks = {}) => frames.push(frame(data, line, message, {
      range: [lo, hi], pivot: hi, done: [...done], metrics: { 比较: comparisons, 交换: swaps }, ...marks,
    }));
    let boundary = lo;
    add(1, `在区间 [${lo}, ${hi}] 选取基准 ${pivot}。从左向右扫描，扩展小于基准的区域。`);
    for (let i = lo; i < hi; i++) {
      const value = data[i];
      comparisons++;
      add(2, `比较 ${value} 与基准 ${pivot}。${value < pivot ? "它属于左侧分区。" : "它留在右侧分区。"}`, { active: [i] });
      if (value >= pivot) continue;
      if (i !== boundary) {
        [data[i], data[boundary]] = [data[boundary], data[i]];
        swaps++;
        add(3, `将 ${value} 交换到小于基准的区域末尾（下标 ${boundary}）。`, { changed: [boundary, i] });
      }
      boundary++;
    }
    if (boundary !== hi) {
      [data[boundary], data[hi]] = [data[hi], data[boundary]];
      swaps++;
    }
    done.push(boundary);
    add(4, `基准 ${pivot} 在下标 ${boundary} 就位。接下来递归处理两侧区间。`, {
      pivot: null, changed: boundary === hi ? [] : [hi],
    });
    partition(lo, boundary - 1);
    partition(boundary + 1, hi);
  }
  partition(0, data.length - 1);
  frames.push(frame(data, -1, `排序完成。升序结果为 ${data.join("、")}。`, { done, metrics: { 比较: comparisons, 交换: swaps } }));
  return frames;
}

function mergeSort(values) {
  const data = [...values];
  const frames = [initial(data, "先把区间递归分成两半，再把两段有序数据合并。")];
  let comparisons = 0;
  let writes = 0;
  function sort(lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    const range = [lo, hi];
    const metrics = () => ({ 比较: comparisons, 写回: writes });
    frames.push(frame(data, 1, `分开区间 [${lo}, ${hi}]，先处理 [${lo}, ${mid}]，再处理 [${mid + 1}, ${hi}]。`, {
      range, splitAt: mid, metrics: metrics(),
    }));
    sort(lo, mid);
    sort(mid + 1, hi);
    const left = data.slice(lo, mid + 1);
    const right = data.slice(mid + 1, hi + 1);
    let l = 0;
    let r = 0;
    const add = (line, message, marks = {}) => frames.push(frame(data, line, message, {
      range, merge: { left, right, l, r }, metrics: metrics(), ...marks,
    }));
    add(3, "两段都已有序。复制到辅助区，用两个指针查看各段首个未取元素。");
    for (let k = lo; k <= hi; k++) {
      let takeLeft;
      const hasBoth = l < left.length && r < right.length;
      if (hasBoth) {
        takeLeft = left[l] <= right[r];
        comparisons++;
        const reason = left[l] === right[r] ? "值相等，先取左段，保持原有次序。" : `先取较小值 ${takeLeft ? left[l] : right[r]}。`;
        add(4, `比较左段 ${left[l]} 与右段 ${right[r]}。${reason}`);
      } else {
        takeLeft = l < left.length;
      }
      data[k] = takeLeft ? left[l++] : right[r++];
      writes++;
      add(5, `${hasBoth ? "" : "另一段已取完。"}将${takeLeft ? "左" : "右"}段的 ${data[k]} 写入下标 ${k}。`, {
        changed: [k], written: [lo, k],
      });
    }
    add(6, `区间 [${lo}, ${hi}] 已归并为 ${data.slice(lo, hi + 1).join("、")}。`);
  }
  sort(0, data.length - 1);
  frames.push(frame(data, -1, `排序完成。升序结果为 ${data.join("、")}。`, {
    done: data.map((_, i) => i), metrics: { 比较: comparisons, 写回: writes },
  }));
  return frames;
}

function heapSort(values) {
  const data = [...values];
  let heapSize = data.length;
  const frames = [frame(data, -1, "数组按层序画成完全二叉树。先从最后一个非叶结点开始建大顶堆。", { heapSize })];
  const done = [];
  let comparisons = 0;
  let swaps = 0;
  const add = (line, message, marks = {}) => frames.push(frame(data, line, message, {
    heapSize, done: [...done], metrics: { 比较: comparisons, 交换: swaps }, ...marks,
  }));
  function siftDown(root) {
    while (2 * root + 1 < heapSize) {
      let largest = root;
      const left = 2 * root + 1;
      for (let child = left; child <= left + 1 && child < heapSize; child++) {
        comparisons++;
        add(5, `比较下标 ${largest} 的 ${data[largest]} 与孩子 ${data[child]}，选择较大者。`, { active: [largest, child] });
        if (data[child] > data[largest]) largest = child;
      }
      if (largest === root) break;
      const old = data[root];
      [data[root], data[largest]] = [data[largest], data[root]];
      swaps++;
      add(6, `将较大的 ${data[root]} 提升，${old} 下沉，继续检查下方子树。`, { changed: [root, largest] });
      root = largest;
    }
  }
  for (let i = Math.floor(heapSize / 2) - 1; i >= 0; i--) {
    add(0, `调整以 ${data[i]} 为根的子树（下标 ${i}）。`, { active: [i] });
    siftDown(i);
  }
  add(1, `大顶堆构建完成，当前最大值 ${data[0]} 位于根。`, { active: [0] });
  for (let end = data.length - 1; end > 0; end--) {
    [data[0], data[end]] = [data[end], data[0]];
    swaps++;
    heapSize--;
    done.push(end);
    add(3, `将堆顶最大值 ${data[end]} 放到下标 ${end}，堆区缩短一位。`, { changed: [0] });
    siftDown(0);
  }
  done.push(0);
  heapSize = 0;
  add(-1, `排序完成。升序结果为 ${data.join("、")}。`);
  return frames;
}

function insertionPasses(values, gaps, shell) {
  const data = [...values];
  const frames = [initial(data, shell
    ? "先按增量分组，对每组做插入排序，再缩小增量。"
    : "从第二项开始，暂存当前值，把它插入左侧已有序的部分。")];
  let comparisons = 0;
  let moves = 0;
  const add = (line, message, extra) => frames.push(frame(data, line, message, {
    metrics: { 比较: comparisons, 写入: moves }, ...extra,
  }));
  for (const gap of gaps) {
    if (shell) add(0, `这一趟的增量为 ${gap}。相距 ${gap} 的下标属于同一个子序列。`, { gap });
    for (let i = gap; i < data.length; i++) {
      const key = data[i];
      let hole = i;
      const group = shell ? data.map((_, index) => index).filter(index => index % gap === i % gap) : null;
      const state = shell ? { gap, group } : { range: [0, i] };
      add(1, `暂存下标 ${i} 的值 ${key}，留下一个空位。`, { ...state, key, hole });
      while (hole >= gap) {
        const previous = hole - gap;
        comparisons++;
        add(2, `比较暂存值 ${key} 与下标 ${previous} 的 ${data[previous]}。`, {
          ...state, key, hole, active: [previous],
        });
        if (data[previous] <= key) break;
        data[hole] = data[previous];
        moves++;
        add(3, `将 ${data[previous]} 移到下标 ${hole}，空位移到下标 ${previous}。`, {
          ...state, key, hole: previous, changed: [hole],
        });
        hole = previous;
      }
      data[hole] = key;
      moves++;
      add(4, `将暂存值 ${key} 写入下标 ${hole}。`, { ...state, changed: [hole] });
    }
    if (shell) add(5, `增量 ${gap} 的所有子序列都已排好。`, { gap });
  }
  add(-1, `排序完成。升序结果为 ${data.join("、")}。`, { done: data.map((_, i) => i) });
  return frames;
}

function insertionSort(values) {
  return insertionPasses(values, [1], false);
}

function shellSort(values) {
  const gaps = [];
  for (let gap = Math.floor(values.length / 2); gap >= 1; gap = Math.floor(gap / 2)) gaps.push(gap);
  return insertionPasses(values, gaps, true);
}

function selectionSort(values) {
  const data = [...values];
  const frames = [initial(data, "从未排序区寻找最小值，再将它放到这一区间的开头。")];
  const done = [];
  let comparisons = 0;
  let swaps = 0;
  const add = (line, message, extra) => frames.push(frame(data, line, message, {
    done: [...done], metrics: { 比较: comparisons, 交换: swaps }, ...extra,
  }));
  for (let start = 0; start < data.length - 1; start++) {
    const range = [start, data.length - 1];
    let min = start;
    add(1, `在未排序区 [${range.join(", ")}] 先把 ${data[min]} 记为候选最小值。`, { range, candidate: min });
    for (let i = start + 1; i < data.length; i++) {
      comparisons++;
      add(2, `比较下标 ${i} 的 ${data[i]} 与候选最小值 ${data[min]}。`, { range, candidate: min, active: [i] });
      if (data[i] >= data[min]) continue;
      min = i;
      add(3, `更新候选最小值为 ${data[min]}（下标 ${min}）。`, { range, candidate: min });
    }
    const swapped = min !== start;
    if (swapped) {
      [data[start], data[min]] = [data[min], data[start]];
      swaps++;
    }
    done.push(start);
    add(4, swapped
      ? `交换下标 ${start} 和 ${min}，最小值 ${data[start]} 就位。`
      : `最小值 ${data[start]} 已经在下标 ${start}，直接确定位置。`, { range, changed: swapped ? [min] : [] });
  }
  done.push(data.length - 1);
  add(-1, `排序完成。升序结果为 ${data.join("、")}。`, {});
  return frames;
}

function radixSort(values) {
  let data = [...values];
  const offset = Math.max(0, -Math.min(...data));
  const maxKey = Math.max(...data) + offset;
  const frames = [initial(data, offset
    ? `含负数，给每个值加 ${offset} 得到非负分桶键。显示和收集时保留原值。`
    : "用原值作为十进制分桶键。先按个位分配，再按更高位反复处理。")];
  let distributions = 0;
  let collections = 0;
  for (let place = 1; place <= Math.max(1, maxKey); place *= 10) {
    const buckets = Array.from({ length: 10 }, () => []);
    const output = [];
    const read = Array(10).fill(0);
    const digitName = ["个位", "十位", "百位", "千位"][Math.round(Math.log10(place))];
    const add = (line, message, extra) => frames.push(frame(data, line, message, {
      radix: { digitName, place, offset, buckets: structuredClone(buckets), read: [...read], output: [...output], ...extra },
      active: extra?.active,
      metrics: { 分配: distributions, 收集: collections },
    }));
    add(1, `从左到右读取当前顺序，用${digitName}上的数字把元素分到 0 至 9 号桶。`);
    data.forEach((value, i) => {
      const key = value + offset;
      const digit = Math.floor(key / place) % 10;
      buckets[digit].push(value);
      distributions++;
      add(2, `${offset ? `原值 ${value} 的分桶键是 ${key}，` : `${value} 的`}${digitName}为 ${digit}，放到 ${digit} 号桶尾。`, {
        active: [i], bucket: digit,
      });
    });
    buckets.forEach((bucket, digit) => {
      for (const value of bucket) {
        output.push(value);
        read[digit]++;
        collections++;
        add(3, `从 ${digit} 号桶按入桶顺序取出 ${value}，接到收集序列末尾。`, { bucket: digit });
      }
    });
    data = [...output];
    add(4, `${digitName}处理完毕。下一轮使用本轮收集得到的顺序。`);
  }
  frames.push(frame(data, -1, `排序完成。升序结果为 ${data.join("、")}。`, {
    done: data.map((_, i) => i), metrics: { 分配: distributions, 收集: collections },
  }));
  return frames;
}

function sequence(data, type, operation, value, index) {
  const frames = [initial(data, "查看当前结构，使用下方控件发起一个操作。")];
  const add = (line, message, extra) => frames.push(frame(data, line, message, extra));
  if (!operation) return frames;
  if (operation === "find") {
    for (let i = 0; i < data.length; i++) {
      add(0, `${type === "linked" ? "沿 next 访问结点" : "检查下标"} ${i}，值为 ${data[i]}。`, { active: [i] });
      if (data[i] === value) {
        add(1, `找到 ${value}，它的位置是 ${i}（从 0 开始）。`, { done: [i] });
        return frames;
      }
    }
    add(2, `遍历结束，未找到 ${value}。`);
    return frames;
  }
  if (operation === "read") {
    add(0, `直接访问下标 ${index}，读出 ${data[index]}。`, { done: [index] });
    return frames;
  }
  if (operation === "add") {
    add(0, type === "array" && index < data.length ? `下标 ${index} 至末尾的元素将右移一格。` : "定位插入位置。", {
      active: data.map((_, i) => i).slice(index),
    });
    data.splice(index, 0, value);
    add(1, `${type === "linked" ? "更新尾结点的 next，接入" : "写入"} ${value}。`, { changed: [index] });
    return frames;
  }
  const removed = data[index];
  add(0, `定位待移除的值 ${removed}。`, { active: [index] });
  data.splice(index, 1);
  add(1, type === "array" && index < data.length ? `删除 ${removed}，其后的元素左移一格。` : `移除 ${removed}。`, {
    changed: type === "array" ? data.map((_, i) => i).slice(index) : [],
  });
  return frames;
}

function fromLevel(labels) {
  const visit = i => labels[i] == null ? null : { id: labels[i], label: labels[i], left: visit(2 * i + 1), right: visit(2 * i + 2) };
  return visit(0);
}

function treeLayout(roots) {
  const nodes = [];
  const edges = [];
  let depthMax = 0;
  function place(node, depth, parent, side) {
    if (!node) return;
    if (parent) edges.push([parent.id, node.id, side]);
    depthMax = Math.max(depth, depthMax);
    place(node.left, depth + 1, node, "0");
    nodes.push({ id: node.id, label: node.label, depth, red: node.red });
    place(node.right, depth + 1, node, "1");
  }
  roots.forEach(root => place(root, 0));
  const width = Math.max(410, nodes.length * 39 + 24);
  const height = Math.max(174, 67 + depthMax * 51);
  nodes.forEach((node, index) => {
    node.x = width * (index + 1) / (nodes.length + 1);
    node.y = 33 + node.depth * 51;
  });
  return { nodes, edges, width, height };
}

function bstRoot(values) {
  let root = null;
  const insert = (node, value) => {
    if (!node) return { id: value, label: value, left: null, right: null };
    if (value === node.id) return node;
    const side = value < node.id ? "left" : "right";
    node[side] = insert(node[side], value);
    return node;
  };
  for (const value of values) root = insert(root, value);
  return root;
}

function binarySearchTree(values, operation, target) {
  const root = bstRoot(values);
  const frames = [initial(values, "从根结点出发，按大小关系选择左或右子树。")];
  if (!operation) return frames;
  let node = root;
  while (node) {
    const direction = target < node.id ? "左" : "右";
    frames.push(frame(values, 1, target === node.id ? `比较 ${target} 与 ${node.id}，两者相等。` : `${target} 与 ${node.id} 比较，接下来走${direction}子树。`, { active: [node.id] }));
    if (target === node.id) {
      frames.push(frame(values, 2, operation === "add" ? `值 ${target} 已存在，保留原结点。` : `找到 ${target}。`, { done: [target] }));
      return frames;
    }
    node = target < node.id ? node.left : node.right;
  }
  if (operation === "add") {
    frames.push(frame([...values, target], 4, `到达空位置，插入 ${target}。`, { changed: [target] }));
  } else {
    frames.push(frame(values, 5, `走到空子树，未找到 ${target}。`));
  }
  return frames;
}

const treeExample = ["A", "B", "C", "D", "E", null, "F", null, "G"];
const buildDefaults = {
  pre: "A B D G E C F", in: "D G B E A C F",
  post: "G D E B F C A", level: "A B C D E F G",
};
const orderNames = { pre: "先序", in: "中序", post: "后序", level: "层序" };

function treeOrders(root) {
  const result = { pre: [], in: [], post: [], level: [] };
  function visit(node) {
    if (!node) return;
    result.pre.push(node.id);
    visit(node.left);
    result.in.push(node.id);
    visit(node.right);
    result.post.push(node.id);
  }
  visit(root);
  const queue = root ? [root] : [];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    result.level.push(node.id);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return result;
}

function reconstruct(order, inorder, mode) {
  const orderName = orderNames[mode];
  const frames = [frame(null, -1, `给定${orderName}和中序，先确定根结点，再把问题拆成两个子树。`, {
    segments: [[orderName, order], ["中序", inorder]],
  })];
  const positions = new Map(inorder.map((id, index) => [id, index]));
  const rootHolder = { root: null };
  const mismatch = "两个序列的相对顺序不一致，无法构造二叉树。";
  function build(parent, key, lo, hi, segment, start, end) {
    if (lo >= hi) return;
    const rootAt = mode === "post" ? end - 1 : start;
    const id = segment[rootAt];
    const pivot = positions.get(id);
    if (pivot == null || pivot < lo || pivot >= hi) throw new Error(mismatch);
    const node = { id, label: id, left: null, right: null };
    parent[key] = node;
    frames.push(frame(rootHolder.root, 1, `${orderName}片段的${mode === "post" ? "末" : "首"}项 ${id} 是当前子树的根。`, {
      active: [id], segments: [[orderName, segment.slice(start, end)], ["中序", inorder.slice(lo, hi)]],
    }));
    const first = mode === "post" ? start : start + 1;
    const last = mode === "post" ? end - 1 : end;
    const split = first + pivot - lo;
    const rest = segment.slice(first, last);
    const leftOrder = mode === "level" ? rest.filter(value => positions.get(value) < pivot) : segment.slice(first, split);
    const rightOrder = mode === "level" ? rest.filter(value => positions.get(value) > pivot) : segment.slice(split, last);
    frames.push(frame(rootHolder.root, 2, `在中序中用 ${id} 划分左右子树。${mode === "level"
      ? "按归属筛出两组层序结点，各组保留原来的相对顺序。"
      : `再按结点数（左 ${pivot - lo}，右 ${hi - pivot - 1}）切分${orderName}片段。`}`, {
      active: [id],
      split: { root: id, orderName, left: leftOrder, right: rightOrder, leftIn: inorder.slice(lo, pivot), rightIn: inorder.slice(pivot + 1, hi) },
    }));
    if (mode === "level") {
      build(node, "left", lo, pivot, leftOrder, 0, leftOrder.length);
      build(node, "right", pivot + 1, hi, rightOrder, 0, rightOrder.length);
    } else {
      build(node, "left", lo, pivot, segment, first, split);
      build(node, "right", pivot + 1, hi, segment, split, last);
    }
  }
  build(rootHolder, "root", 0, inorder.length, order, 0, order.length);
  const result = treeOrders(rootHolder.root);
  if (result[mode].some((id, i) => id !== order[i])) throw new Error(mismatch);
  frames.push(frame(rootHolder.root, 5, `建树完成。重走得到的${orderName}和中序均与输入一致。`, {
    done: [...inorder], segments: Object.entries(result).map(([kind, values]) => [orderNames[kind], values]),
  }));
  return frames;
}

function walkTree(root, mode) {
  const frames = [initial(root, `选择${orderNames[mode]}遍历，观察什么时候把结点写入序列。`)];
  const output = [];
  function add(node, line, message, record = false) {
    if (record) output.push(node.id);
    frames.push(frame(root, line, message, { active: [node.id], done: [...output], output: [...output] }));
  }
  if (mode === "level") {
    const queue = root ? [root] : [];
    while (queue.length) {
      const node = queue.shift();
      add(node, 2, `${node.id} 出队并写入序列。`, true);
      queue.push(...[node.left, node.right].filter(Boolean));
      add(node, 3, `将非空孩子按左、右顺序入队。当前队列：${queue.map(item => item.id).join(" → ") || "空"}。`);
    }
  } else {
    function walk(node) {
      if (!node) return;
      add(node, 1, mode === "pre" ? `首次到达 ${node.id}，记录它，再处理左子树。` : `首次到达 ${node.id}，先处理左子树。`, mode === "pre");
      walk(node.left);
      add(node, 2, mode === "in" ? `左子树处理完毕，记录 ${node.id}，再处理右子树。` : `回到 ${node.id}，接下来处理右子树。`, mode === "in");
      walk(node.right);
      add(node, 3, mode === "post" ? `左右子树均已处理，记录 ${node.id}。` : `左右子树均已处理，离开 ${node.id}。`, mode === "post");
    }
    walk(root);
  }
  frames.push(frame(root, -1, `${orderNames[mode]}遍历完成。`, { done: [...output], output: [...output] }));
  return frames;
}

function huffman(entries) {
  const pool = entries.map(([symbol, weight], id) => ({ id, symbol, weight, label: weight }));
  const codes = [];
  const frames = [initial(pool, "每个符号先作为独立的叶结点。每轮选出权值最小的两棵树。")];
  let id = entries.length;
  let merges = 0;
  let wpl = 0;
  while (pool.length > 1) {
    pool.sort((a, b) => a.weight - b.weight || a.id - b.id);
    const [left, right] = pool;
    frames.push(frame(pool, 1, `选取最小的两棵树，权值分别为 ${left.weight} 和 ${right.weight}。`, {
      active: [left.id, right.id], metrics: { 合并: merges, 森林: pool.length },
    }));
    const weight = left.weight + right.weight;
    const node = { id: id++, weight, label: weight, left, right };
    pool.splice(0, 2, node);
    wpl += weight;
    merges++;
    frames.push(frame(pool, 2, `合并成权值为 ${weight} 的父结点并放回森林，左边记 0，右边记 1。`, {
      changed: [node.id], metrics: { 合并: merges, 森林: pool.length },
    }));
  }
  function encode(node, bits) {
    if (node.symbol) {
      codes.push({ symbol: node.symbol, weight: node.weight, bits });
    frames.push(frame(pool, 4, `沿根到 ${node.symbol} 的路径得到编码 ${bits}。它对 WPL 的贡献为 ${node.weight} × ${bits.length} = ${node.weight * bits.length}。`, {
        active: [node.id], codes: [...codes], metrics: { 合并: merges, WPL: wpl },
      }));
      return;
    }
    encode(node.left, bits + "0");
    encode(node.right, bits + "1");
  }
  encode(pool[0], "");
  frames.push(frame(pool, 5, `编码完成。带权路径长度 WPL = ${wpl}，等于各叶子的权值乘编码长度再求和。`, { codes, metrics: { 合并: merges, WPL: wpl } }));
  return frames;
}

const graphDefaults = { vertices: "A B C D E F", edges: "A-B A-C B-D B-E C-E D-F E-F" };

function walkGraph(start, mode, model) {
  const data = { graph: model, showWeights: false };
  const frames = [initial(data, `从 ${start} 出发，按字母顺序考虑相邻结点。`)];
  const neighbors = id => model.edges.flatMap(({ u, v }) => {
    if (u === id) return [v];
    return !model.directed && v === id ? [u] : [];
  }).sort();
  const output = [];
  const seen = new Set();
  const add = (id, msg, queue = []) => frames.push(frame(data, 2, msg, {
    active: [id], done: [...output], changed: [...queue], output: [...output],
  }));
  if (mode === "bfs") {
    const queue = [start];
    seen.add(start);
    while (queue.length) {
      const id = queue.shift();
      output.push(id);
      for (const next of neighbors(id)) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
      add(id, `访问 ${id}，将未发现的邻居入队。队列：${queue.join(" → ") || "空"}。`, queue);
    }
  } else {
    function visit(id) {
      seen.add(id);
      output.push(id);
      add(id, `访问 ${id}，优先递归搜索尚未访问的邻居。`);
      for (const next of neighbors(id)) {
        if (!seen.has(next)) visit(next);
      }
    }
    visit(start);
  }
  const unreachable = model.vertices.filter(id => !seen.has(id));
  frames.push(frame(data, -1, unreachable.length
    ? `可达结点遍历完毕。从起点无法访问 ${unreachable.join("、")}。`
    : "可达结点遍历完毕。", { done: [...output], output }));
  return frames;
}

function hashTable(data, operation, value) {
  const slot = key => key % 5;
  const frames = [initial(data, "用 key mod 5 计算桶号，同一个桶内用链表存放冲突的键。")];
  if (!operation) return frames;
  const index = slot(value);
  const chain = data.filter(key => slot(key) === index);
  frames.push(frame(data, 0, `${value} mod 5 = ${index}，进入 ${index} 号桶。`, { bucket: index }));
  for (const key of chain) {
    frames.push(frame(data, 1, `比较桶内的键 ${key} 与 ${value}。`, { active: [key], bucket: index }));
    if (key === value) {
      frames.push(frame(data, 2, operation === "add" ? `键 ${value} 已存在。` : `在 ${index} 号桶找到 ${value}。`, { done: [key], bucket: index }));
      return frames;
    }
  }
  if (operation === "add") {
    frames.push(frame([...data, value], 3, `将 ${value} 接到 ${index} 号桶的链尾。`, { changed: [value], bucket: index }));
  } else {
    frames.push(frame(data, 4, `桶内检查完毕，未找到 ${value}。`, { bucket: index }));
  }
  return frames;
}

const lessons = [
  { id: "array", name: "数组", group: "线性结构", icon: "array", seed: [12, 25, 38, 47, 63],
    summary: "通过下标读取元素，观察插入和删除时的数据移动。",
    note: ["数组用连续的存储位置保存元素。已知首地址和单个元素的大小，可以直接算出任意下标的位置。", "在中间插入或删除元素时，后面的元素需要移动。可以对比读取下标 2 和删除下标 2。"],
    complexity: { 按下标访问: "O(1)", 顺序查找: "O(n)", 中间插入或删除: "O(n)" } },
  { id: "linked", name: "单链表", group: "线性结构", icon: "link", seed: [18, 31, 45, 62],
    summary: "追踪 next 指针，理解结点怎样连在一起。",
    note: ["单链表中的每个结点保存一个值和指向后继的指针。要查找某个值，从头结点开始逐个比较。", "维护尾指针就可以直接在链尾追加。删除已知结点时，需要先知道它的前驱，才能把前驱指向后继。"],
    complexity: { 顺序查找: "O(n)", 持有尾指针时追加: "O(1)" } },
  { id: "stack", name: "栈", group: "线性结构", icon: "stack", seed: [14, 27, 49],
    summary: "从同一端压入与弹出，体会后进先出。",
    note: ["栈只在栈顶进行插入和删除。把一个值压栈，再马上弹出，得到的是刚压入的值。", "括号匹配、递归调用和撤销历史都可以借助栈来管理。"],
    complexity: { 入栈或出栈: "O(1)", 查看栈顶: "O(1)" } },
  { id: "queue", name: "队列", group: "线性结构", icon: "queue", seed: [17, 34, 56, 72],
    summary: "从队尾入队，从队首出队，观察先进先出。",
    note: ["队列把新元素放在队尾，从队首取出最早入队的元素。试着连续入队两次，再连续出队，观察输出顺序。", "循环数组使用头尾索引，出队时只移动队首索引。演示里显示的是队列的逻辑顺序。"],
    complexity: { 循环队列入队或出队: "O(1)", 查看队首: "O(1)" } },
  { id: "tree", name: "二叉搜索树", group: "树与图", icon: "tree", seed: [42, 22, 68, 12, 32, 54, 76],
    summary: "在每个结点比较大小，只探索可能含有目标值的子树。",
    note: ["二叉搜索树要求结点左子树的值都比它小，右子树的值都比它大。本实验不存重复键。", "形状取决于插入顺序。若逐个插入递增值，树可能退化为链。一般二叉树无需满足这种大小关系。"],
    complexity: { 查找或插入: "O(h)", 退化为链时: "O(n)" } },
  { id: "rebuild", name: "二叉树还原", group: "树与图", icon: "branch",
    summary: "从两种遍历序列还原树。先找根，再用中序划开左右子树。",
    note: ["先序、层序的首项是根，后序的末项是根。在中序找到根后，用根把中序分成左右两段。先序或后序可按结点数切开，层序的左右子树结点可能交错，需要按归属筛选并保留相对顺序。", "结点标记互不相同时，中序与先序、后序或层序任一组合，若能建树，则结果唯一。仅有先序和后序时，一般无法区分单个孩子在左还是在右。"],
    complexity: { "先序 / 后序按下标构造": "O(n)", "层序逐层筛选，最坏": "O(n²)" },
    sources: [["数据结构邪修 · 二叉树", "7721992272896495986"]],
    bilibili: [["二叉树的构造", "BV1RtezzTEz9"]] },
  { id: "traversal", name: "二叉树遍历", group: "树与图", icon: "route",
    summary: "沿同一棵树切换记录时机，对比先序、中序、后序与层序。",
    note: ["把每个结点想成三个记录时机：首次进入时记录是先序，走完左子树后记录是中序，走完左右子树后记录是后序。即使某个子树为空，也保留对应的时机。", "层序使用队列，从上到下逐层访问，同一层从左到右。可以先写下预测序列，再拖动进度条逐步核对。"],
    complexity: { 遍历时间: "O(n)", 深度优先递归栈: "O(h)", 层序队列: "O(w)" },
    sources: [["数据结构邪修 2 · 二叉树遍历", "7722460251068673673"], ["数据结构二叉树遍历邪修", "7722488323667408522"]],
    bilibili: [["二叉树的四种遍历", "BV12T411J72x"]] },
  { id: "huffman", name: "哈夫曼树与编码", group: "树与图", icon: "branch",
    summary: "反复合并权值最小的两棵树，从根沿 0 和 1 读出编码。",
    note: ["从每个符号对应的叶子开始，每轮取最小的两个权值合并，再放回待选集合。所有符号都在叶子上，所以任何一个编码都不是另一个编码的前缀。", "如果存在相同权值，合并顺序和左右安排可能让编码不同。本实验在同权时先取创建顺序较早的结点。"],
    complexity: { 最小堆构树: "O(n log n)", 本实验逐轮排序构树上界: "O(n² log n)", WPL: "Σ 权值 × 深度" },
    sources: [["构造哈夫曼树并设计哈夫曼编码", "7722862333051449562"]],
    bilibili: [["哈夫曼树和哈夫曼编码", "BV1qu411F7Zs"]] },
  { id: "graph", name: "图的遍历", group: "树与图", icon: "graph",
    summary: "比较广度优先搜索和深度优先搜索的访问顺序。",
    note: ["广度优先搜索用队列，优先访问离起点边数更少的结点。深度优先搜索沿一条路径探到底，再回溯探索剩余分支。", "图可能含环，需要记录已发现或已访问的结点。本实验按照字母顺序考虑邻居，改变邻居顺序可能改变合法的遍历结果。"],
    complexity: { 邻接表遍历: "O(V + E)", 辅助空间: "O(V)" } },
  { id: "hash", name: "哈希表", group: "查找", icon: "hash", seed: [7, 12, 21, 33, 45],
    summary: "由键计算桶号，在同一个桶里处理哈希冲突。",
    note: ["哈希函数把键映射到有限数量的桶，本实验用取模，并用链地址法处理冲突。试着插入 17，观察它与 7、12 的关系。", "性能与哈希函数的分布和装载因子相关。固定 5 个桶适合观察冲突，真实实现通常随元素数量调整容量。"],
    complexity: { 分布均匀时查找: "O(1 + α)", 最坏查找: "O(n)" },
    bilibili: [["散列函数、冲突处理与平均查找长度", "BV13NwveLE1D"]] },
  { id: "sorting", name: "冒泡排序", group: "排序算法", icon: "sort", seed: [42, 18, 63, 29, 51, 35, 74, 24],
    summary: "比较相邻元素，让较大的值在每轮移动到未排序区的末尾。",
    note: ["从左向右比较相邻元素。只有左值大于右值才交换，使较大的元素逐步移向右侧。一轮结束后，未排序区最右边的元素就位。", "若整轮没有交换，数组已经有序，可以提前结束。试着输入一个升序数组，看看比较和交换各有多少次。"],
    complexity: { 最好时间: "O(n)", 平均与最坏时间: "O(n²)", 额外空间: "O(1)", 稳定性: "稳定" },
    bilibili: [["冒泡排序与提前结束", "BV181421876R"]] },
  { id: "quick-sort", name: "快速排序", group: "排序算法", icon: "sort", seed: [34, 17, 62, 8, 41, 26, 55, 31],
    summary: "选一个基准，把区间分成小于基准和大于等于基准的两部分。",
    note: ["本实验每轮选择当前区间最后一个元素作为基准，扫描后把它放到两个分区之间。基准一旦就位，后续只递归处理它的两侧。", "试试输入 1, 2, 3, 4, 5。末尾元素每次都是最大值，左右区间大小严重不均。含大量重复值时，这种二路划分也可能退化。"],
    complexity: { 平均时间: "O(n log n)", 最坏时间: "O(n²)", 递归栈: "平均 O(log n)，最坏 O(n)", 稳定性: "不稳定" },
    bilibili: [["快速排序", "BV1y4421Z7hK"]] },
  { id: "merge-sort", name: "归并排序", group: "排序算法", icon: "sort", seed: [38, 15, 62, 27, 15, 50, 33, 6],
    summary: "递归二分，再用两个指针把有序子序列合并起来。",
    note: ["本实验演示自顶向下的递归归并。每次归并前把两段复制到辅助区，比较两段首个未取元素，再逐个写回主数组。", "遇到相等值时先取左段，保留它们在原数据中的相对顺序。辅助区保留源数据，因此逐个写回时，主数组中可以暂时出现重复或暂时缺少某个值。"],
    complexity: { 时间: "Θ(n log n)", 额外空间: "O(n)", 稳定性: "稳定（相等取左）" },
    bilibili: [["归并排序", "BV1em1oYTEFf"]] },
  { id: "heap-sort", name: "堆排序", group: "排序算法", icon: "tree", seed: [26, 18, 47, 9, 35, 54, 21, 40],
    summary: "构造大顶堆，反复取出最大值，再让新的堆顶下沉。",
    note: ["数组的下标 i 对应完全二叉树的一个结点，其孩子下标为 2i+1 与 2i+2。本实验从最后一个非叶结点开始向前调整，建成大顶堆。", "排序时交换堆顶和堆区最后一个元素，再缩短堆区。每次下沉时和两个孩子中较大者交换，恢复大顶堆的条件。"],
    complexity: { 自底向上建堆: "O(n)", 排序最坏时间: "O(n log n)", 额外空间: "O(1)", 稳定性: "不稳定" },
    bilibili: [["堆与堆排序", "BV1HYtseiEQ8"]] },
  { id: "insertion-sort", name: "直接插入排序", group: "排序算法", icon: "sort", seed: [42, 19, 64, 22, 36, 19, 75, 29],
    summary: "暂存一个值，把比它大的元素依次右移，再将它放进空位。",
    note: ["从下标 1 开始，把每个值插入它左边的有序前缀。每轮先暂存一个值，旧位置形成空位；左边的值每右移一次，空位就向左移一格。", "只移动严格大于暂存值的元素，相等元素不会跨越。试试接近升序的输入，观察需要移动多少次。"],
    complexity: { 最好时间: "Θ(n)", 平均与最坏时间: "Θ(n²)", 额外空间: "O(1)", 稳定性: "稳定" },
    bilibili: [["直接插入排序", "BV1tf421Q7eh"]] },
  { id: "selection-sort", name: "简单选择排序", group: "排序算法", icon: "sort", seed: [56, 21, 43, 9, 36, 22, 62, 15],
    summary: "扫完整个未排序区，找出最小值，再把它放到这一轮的目标位置。",
    note: ["从左向右逐位确定最终值。候选最小值可能在扫描中更新多次，每轮最多交换一次。", "即便数组已有序，仍然要完整扫描每轮的未排序区。长距离交换可能改变相同键的相对顺序。"],
    complexity: { 各种输入的比较次数: "n(n−1)/2", 时间: "Θ(n²)", 额外空间: "O(1)", 稳定性: "不稳定" },
    bilibili: [["简单选择排序", "BV1kjsuenE8v"]] },
  { id: "shell-sort", name: "希尔排序", group: "排序算法", icon: "sort", seed: [59, 20, 77, 13, 48, 32, 68, 25, 41, 17],
    summary: "按递减增量做分组插入排序，最后用增量 1 完成全局排序。",
    note: ["本实验采用 n/2 向下取整、再不断折半的增量序列。当前亮起的下标间距等于增量，每组独立执行插入排序。", "一趟结束时，同组已排序，数组整体仍可能无序。时间复杂度依赖增量序列，跨组移动也可能改变相同键的相对顺序。"],
    complexity: { 本实验的最坏时间: "Θ(n²)", 额外空间: "O(1)", 稳定性: "不稳定" },
    bilibili: [["希尔排序", "BV1bm42137UZ"]] },
  { id: "radix-sort", name: "基数排序", group: "排序算法", icon: "array", seed: [170, 45, 75, 90, 802, 24, 2, 66],
    summary: "从个位向高位排序。每一轮按当前数字分桶，再按顺序收集。",
    note: ["从低位到高位处理十进制整数，同一个桶总是先入先出。当前数字相同时，下一轮处理前的相对次序得到保留。", "非负值直接用于分桶。若输入含负数，给所有值加上同一个偏移量作为分桶键。这个平移保留大小关系，页面仍显示原值。"],
    complexity: { 时间: "Θ(d(n + 10))", 额外空间: "O(n + 10)", 稳定性: "稳定（桶内先进先出）" },
    bilibili: [["基数排序", "BV1KrzrYeEDw"]] },
];
