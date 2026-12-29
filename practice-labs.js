"use strict";

function labIntegers(text, minCount = 1, maxCount = 12) {
  const tokens = text.trim().split(/[\s,，、]+/).filter(Boolean);
  if (tokens.length < minCount || tokens.length > maxCount || tokens.some(x => !/^-?\d{1,2}$/.test(x))) {
    throw new Error(`请输入 ${minCount}–${maxCount} 个 −99 到 99 的整数。`);
  }
  return tokens.map(Number);
}

function linkedStudy(values, mode, index, value) {
  const output = [];
  const frames = [frame({ output: mode === "head" || mode === "tail" ? [] : values }, -1, "用位置和箭头观察链表结点的逻辑次序。")];
  if (mode === "head" || mode === "tail") {
    for (const item of values) {
      if (mode === "head") output.unshift(item);
      else output.push(item);
      frames.push(frame({ output }, 1, `${mode === "head" ? "头插" : "尾插"}结点 ${item}，更新 next 指针。`));
    }
  } else {
    if (index < 0 || index > values.length - Number(mode === "remove")) throw new Error("下标超出操作允许的范围。");
    output.push(...values);
    for (let i = 0; i < index; i++) frames.push(frame({ output, facts: [["当前结点下标", i], ["当前值", output[i]]] }, 0, "从链头沿 next 查找目标位置或前驱。"));
    const predecessor = index ? output[index - 1] : "头指针";
    if (mode === "remove") {
      const removed = output.splice(index, 1)[0];
      frames.push(frame({ output }, 2, `让 ${predecessor} 越过 ${removed}，连接到它的后继。`));
    } else {
      output.splice(index, 0, value);
      frames.push(frame({ output }, 1, `先让新结点 ${value} 指向后继，再让 ${predecessor} 指向新结点。`));
    }
  }
  frames.push(frame({ output }, 3, "链表更新完成。图中的次序由链接决定。"));
  return frames;
}

function listLinks(values, mode) {
  const frames = [frame({ output: values }, -1, "读取每个结点的前驱和后继。遇到边界时，观察是否连回另一端。")];
  const rows = [];
  const n = values.length;
  for (let i = 0; i < n; i++) {
    const next = i + 1 < n ? i + 1 : mode === "double" ? "空" : 0;
    const prev = i ? i - 1 : mode === "double-circular" ? n - 1 : "空";
    rows.push(mode === "singly-circular" ? [i, values[i], next] : [i, values[i], prev, next]);
    frames.push(frame({ output: values, matrix: {
      columns: mode === "singly-circular" ? ["下标", "值", "next"] : ["下标", "值", "prev", "next"], rows,
    } }, 1, `下标 ${i} 的 next 指向 ${next}。${mode === "singly-circular" ? "" : ` prev 指向 ${prev}。`}`));
  }
  return frames;
}

function searchStudy(values, target, mode) {
  const ordered = mode === "binary" ? [...values].sort((a, b) => a - b) : values;
  const frames = [frame({ output: ordered }, -1, mode === "binary" ? "折半查找以升序数组为输入，先对输入按升序排列。" : "顺序查找按原输入顺序逐项比较。")];
  let comparisons = 0;
  let index = -1;
  function add(line, msg, facts = []) {
    frames.push(frame({ output: ordered, facts: [["比较次数", comparisons], ...facts] }, line, msg));
  }
  if (mode === "binary") {
    let lo = 0;
    let hi = ordered.length - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      comparisons++;
      add(1, `比较中点 ${ordered[mid]} 与目标 ${target}。`, [["当前区间", `[${lo}, ${hi}]`], ["中点下标", mid]]);
      if (ordered[mid] === target) { index = mid; break; }
      if (ordered[mid] < target) lo = mid + 1;
      else hi = mid - 1;
      add(2, `缩小到新区间 [${lo}, ${hi}]。`);
    }
  } else {
    for (let i = 0; i < ordered.length; i++) {
      comparisons++;
      add(1, `检查下标 ${i} 的 ${ordered[i]}。`);
      if (ordered[i] === target) { index = i; break; }
    }
  }
  const distinct = new Set(ordered).size === ordered.length;
  const facts = [];
  let decision = null;
  if (distinct) {
    const rows = [];
    function visit(lo, hi, depth) {
      if (lo > hi) return null;
      const m = Math.floor((lo + hi) / 2);
      rows.push([ordered[m], depth]);
      return { ...keyedNode(ordered[m]), left: visit(lo, m - 1, depth + 1), right: visit(m + 1, hi, depth + 1) };
    }
    if (mode === "binary") decision = visit(0, ordered.length - 1, 1);
    else ordered.forEach((value, i) => rows.push([value, i + 1]));
    const average = rows.reduce((sum, row) => sum + row[1], 0) / ordered.length;
    facts.push(["等概率成功 ASL", Number(average.toFixed(3))]);
  } else facts.push(["ASL", "等概率示例请用不同键"]);
  frames.push(frame({ output: ordered, tree: decision, facts: [["比较次数", comparisons], ...facts] }, 3,
    index < 0 ? `没有找到 ${target}。` : `在下标 ${index} 找到 ${target}。`));
  return frames;
}

function binaryInsertion(values) {
  const data = [...values];
  let comparisons = 0;
  let writes = 0;
  const frames = [initial(data, "有序前缀允许用折半查找确定插入点，腾空位置仍要移动元素。")];
  const add = (line, message, marks) => frames.push(frame(data, line, message, { metrics: { 比较: comparisons, 写入: writes }, ...marks }));
  for (let i = 1; i < data.length; i++) {
    const key = data[i];
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      comparisons++;
      add(1, `折半比较 ${key} 与 ${data[mid]}；遇相等值时到右半区继续查找。`, { key, active: [mid], range: [lo, hi - 1] });
      if (key < data[mid]) hi = mid;
      else lo = mid + 1;
    }
    for (let j = i; j > lo; j--) {
      data[j] = data[j - 1];
      writes++;
      add(2, `将 ${data[j]} 向右移一格，空位在下标 ${j - 1}。`, { key, hole: j - 1, changed: [j] });
    }
    data[lo] = key;
    writes++;
    add(3, `把 ${key} 插入下标 ${lo}。`, { changed: [lo] });
  }
  add(-1, `排序完成。升序结果为 ${data.join("、")}。`, { done: data.map((_, i) => i) });
  return frames;
}

function cocktailSort(values) {
  const data = [...values];
  let comparisons = 0;
  let swaps = 0;
  const done = [];
  const frames = [initial(data, "交替向右、向左扫描，分别把最大值和最小值移到两端。")];
  let lo = 0;
  let hi = data.length - 1;
  const add = (line, message, marks = {}) => frames.push(frame(data, line, message, {
    range: [lo, hi], done: [...done], metrics: { 比较: comparisons, 交换: swaps }, ...marks,
  }));
  function pass(from, until, direction) {
    let swapped = false;
    for (let i = from; i !== until; i += direction) {
      const a = Math.min(i, i + direction);
      const b = a + 1;
      comparisons++;
      add(direction > 0 ? 1 : 3, `向${direction > 0 ? "右" : "左"}比较 ${data[a]} 与 ${data[b]}。`, { active: [a, b] });
      if (data[a] <= data[b]) continue;
      [data[a], data[b]] = [data[b], data[a]];
      swaps++;
      swapped = true;
      add(direction > 0 ? 1 : 3, "左值较大，交换这两项。", { changed: [a, b] });
    }
    return swapped;
  }
  while (lo < hi) {
    if (!pass(lo, hi, 1)) break;
    done.push(hi);
    add(2, `最大值 ${data[hi]} 到达右端。`);
    hi--;
    if (lo >= hi || !pass(hi, lo, -1)) break;
    done.push(lo);
    add(4, `最小值 ${data[lo]} 到达左端。`);
    lo++;
  }
  add(-1, `排序完成。升序结果为 ${data.join("、")}。`, { range: null, done: data.map((_, i) => i) });
  return frames;
}

function expressionStudy(input, mode) {
  const precedence = new Map([["+", 1], ["-", 1], ["*", 2], ["/", 2]]);
  const frames = [frame({ facts: [["表达式", input]] }, -1, "使用栈逐项处理表达式。")];
  const stack = [];
  const output = [];
  const add = (line, message, extra = {}) => frames.push(frame({ output, facts: [["栈底 → 栈顶", stack.join(" · ") || "空"], ...Object.entries(extra)] }, line, message));
  if (mode === "convert") {
    if (!/^[\d+*/()\s-]+$/.test(input)) throw new Error("仅支持整数、四则运算符和括号。中缀负值可写成 (0-3)。");
    const parts = input.match(/\d+|[+*/()-]/g) || [];
    if (!parts.length || parts.length > 60) throw new Error("请输入 1–60 个记号的表达式。");
    let operand = true;
    for (const token of parts) {
      if (/^\d+$/.test(token) && operand) {
        output.push(token);
        operand = false;
      } else if (token === "(" && operand) stack.push(token);
      else if (token === ")" && !operand) {
        while (stack.length && stack.at(-1) !== "(") output.push(stack.pop());
        if (stack.pop() !== "(") throw new Error("左右括号不匹配。");
      } else if (precedence.has(token) && !operand) {
        while (precedence.has(stack.at(-1)) && precedence.get(stack.at(-1)) >= precedence.get(token)) output.push(stack.pop());
        stack.push(token);
        operand = true;
      } else throw new Error("表达式缺少操作数、运算符或括号位置不正确。");
      add(1, `读取 ${token}，更新运算符栈和后缀序列。`);
    }
    if (operand || stack.includes("(")) throw new Error("表达式未结束或括号不匹配。");
    while (stack.length) output.push(stack.pop());
    const prefixes = [];
    for (const token of output) {
      if (!precedence.has(token)) prefixes.push(token);
      else {
        const right = prefixes.pop();
        const left = prefixes.pop();
        prefixes.push(`${token} ${left} ${right}`);
      }
    }
    add(3, "转换完成。图中输出是后缀序列，下方同时列出前缀序列。", { 前缀: prefixes[0] });
    return frames;
  }
  const tokens = input.trim().split(/\s+/).filter(Boolean);
  if (!tokens.length || tokens.length > 60 || tokens.some(x => !precedence.has(x) && !/^-?\d+$/.test(x))) {
    throw new Error("请输入以空格隔开的整数和四则运算符。");
  }
  for (const token of mode === "prefix" ? tokens.toReversed() : tokens) {
    if (!precedence.has(token)) { stack.push(Number(token)); add(1, `操作数 ${token} 入栈。`); continue; }
    if (stack.length < 2) throw new Error("运算符缺少操作数。");
    const first = stack.pop();
    const second = stack.pop();
    const [a, b] = mode === "prefix" ? [first, second] : [second, first];
    if (token === "/" && b === 0) throw new Error("除数不能为 0。");
    const result = token === "+" ? a + b : token === "-" ? a - b : token === "*" ? a * b : a / b;
    if (!Number.isFinite(result)) throw new Error("计算结果超出可显示范围。");
    stack.push(result);
    add(2, `计算 ${a} ${token} ${b} = ${result}，结果入栈。`);
  }
  if (stack.length !== 1) throw new Error("表达式结束后应只留下一个计算结果。");
  output.push(stack[0]);
  add(3, `求值完成，结果是 ${stack[0]}。`);
  return frames;
}
