"use strict";

function processLab(f) {
  const operations = simRecords(f.events.toUpperCase(), 2, 18, "进程事件");
  const states = new Map();
  const rules = {
    NEW: ["未创建", "就绪"], RUN: ["就绪", "运行"], BLOCK: ["运行", "阻塞"],
    WAKE: ["阻塞", "就绪"], PREEMPT: ["运行", "就绪"], EXIT: ["运行", "终止"],
  };
  const { frames, add } = simTrace("教学模型使用一个 CPU。输入事件控制就绪、运行和阻塞之间的转换。");
  const view = () => ({
    ...simTable(["进程", "状态"], [...states]),
    facts: [["占用 CPU", [...states].find(([, state]) => state === "运行")?.[0] ?? "空闲"]],
  });
  for (const [pid, event] of operations) {
    if (!/^[A-Z][0-9]?$/.test(pid) || !Object.hasOwn(rules, event)) throw new Error("格式为 A:NEW、A:RUN、A:BLOCK、A:WAKE、A:PREEMPT 或 A:EXIT。");
    const [from, to] = rules[event];
    if ((states.get(pid) ?? "未创建") !== from) throw new Error(`${pid} 当前不在「${from}」状态，不能执行 ${event}。`);
    if (event === "RUN" && [...states.values()].includes("运行")) throw new Error("CPU 已被其他进程占用。");
    states.set(pid, to);
    add(event === "RUN" ? 1 : 0, `${pid}：${from} → ${to}。`, view());
  }
  const ready = [...states.values()].filter(state => state === "就绪").length;
  add(2, `事件执行完毕，就绪进程 ${ready} 个。`, view());
  return frames;
}

function schedulingLab(f) {
  const jobs = simRecords(f.jobs.toUpperCase(), 3, 7, "进程").map(([id, arrival, burst]) => {
    if (!/^[A-Z][0-9]?$/.test(id)) throw new Error("进程名为单字母，可跟一位数字。");
    const time = simInt(burst, 1, 12, "CPU 服务时长");
    return { id, arrival: simInt(arrival, 0, 30, "到达时刻"), time, left: time, finish: null };
  }).sort((a,b) => a.arrival - b.arrival || a.id.localeCompare(b.id));
  if (new Set(jobs.map(j => j.id)).size !== jobs.length) throw new Error("进程名不能重复。");
  const quantum = f.mode === "rr" ? simInt(f.quantum, 1, 12, "时间片") : 0;
  const { frames, add } = simTrace("按照到达时间和所选算法分配单个 CPU。相同条件按到达时刻和进程名打破平局。");
  const timeline = [];
  const ready = [];
  let time = 0;
  let done = 0;
  let next = 0;
  let runner = null;
  let spent = 0;
  const view = () => ({
    timeline,
    ...simTable(["进程","到达","服务","剩余","完成","周转","带权周转","等待"], jobs.map(j => [
      j.id, j.arrival, j.time, j.left, j.finish ?? "—", j.finish === null ? "—" : j.finish - j.arrival,
      j.finish === null ? "—" : simRound((j.finish - j.arrival) / j.time),
      j.finish === null ? "—" : j.finish - j.arrival - j.time,
    ])),
    facts: [["时刻", time], ["就绪队列", ready.map(j => j.id).join(" → ") || "空"]],
  });
  const admit = () => { while (next < jobs.length && jobs[next].arrival <= time) ready.push(jobs[next++]); };
  const record = (label, start, end) => {
    const latest = timeline.at(-1);
    if (latest?.label === label && latest.end === start) latest.end = end;
    else timeline.push({ lane: "CPU", start, end, label, tone: label === "空闲" ? "neutral" : jobs.findIndex(j => j.id === label) % 2 ? "blue" : "green" });
  };
  while (done < jobs.length) {
    admit();
    if (f.mode === "srtf" && runner) { ready.push(runner); runner = null; }
    if (!runner && ready.length) {
      if (f.mode === "sjf" || f.mode === "srtf") ready.sort((a,b) => a.left - b.left || a.arrival - b.arrival || a.id.localeCompare(b.id));
      runner = ready.shift();
      spent = 0;
    }
    if (!runner) {
      const from = time;
      time = jobs[next].arrival;
      record("空闲", from, time);
      add(0, `时刻 ${from} 到 ${time} CPU 空闲。`, view());
      continue;
    }
    const pid = runner.id;
    runner.left--;
    spent++;
    record(pid, time, time + 1);
    time++;
    let line = 1;
    let end = "";
    if (!runner.left) {
      runner.finish = time;
      done++;
      runner = null;
      line = 2;
      end = "，进程完成";
    } else if (f.mode === "rr" && spent === quantum) {
      admit();
      ready.push(runner);
      runner = null;
      line = 2;
      end = "，时间片用尽，回到队尾";
    }
    add(line, `时刻 ${time - 1} 到 ${time} 运行 ${pid}${end}。`, view());
  }
  const mean = jobs.reduce((sum, j) => sum + j.finish - j.arrival - j.time, 0) / jobs.length;
  const weighted = jobs.reduce((sum, j) => sum + (j.finish - j.arrival) / j.time, 0) / jobs.length;
  add(3, `全部进程完成，平均等待时间 ${simRound(mean)}。`, {
    ...view(), facts: [...view().facts, ["平均带权周转", simRound(weighted)]],
  });
  return frames;
}

function semaphoreLab(f) {
  const capacity = simInt(f.capacity, 1, 6, "容量");
  const events = simTokens(f.events.toUpperCase());
  if (!events.length || events.length > 18 || events.some(e => !/^(?:P[0-9]?|C)$/.test(e))) throw new Error("用 P 或 P1 表示生产请求，用 C 表示消费请求，最多 18 项。");
  const buffer = [];
  const waiting = { producer: [], consumer: [] };
  let produced = 0;
  let consumed = 0;
  const { frames, add } = simTrace("empty 表示空槽，full 表示可消费元素。进入临界区前先等待相应资源。");
  const view = mutex => ({
    output: [...buffer],
    facts: [["empty", capacity - buffer.length], ["full", buffer.length], ["mutex", mutex],
      ["生产等待", waiting.producer.join(" → ") || "空"], ["消费等待", waiting.consumer.join(" → ") || "空"]],
  });
  function produce(item) {
    add(1, `申请一个空槽并取得 mutex，准备写入 ${item}。`, view(0));
    buffer.push(item);
    produced++;
    add(2, `写入 ${item}，释放 mutex 并通知消费者。`, view(1));
  }
  function consume() {
    add(1, "申请一个满槽并取得 mutex，准备从队首读取。", view(0));
    const item = buffer.shift();
    consumed++;
    add(2, `读出 ${item}，释放 mutex 并通知生产者。`, view(1));
  }
  events.forEach((event, i) => {
    if (event.startsWith("P")) {
      const item = event === "P" ? `P${i + 1}` : event;
      if (buffer.length === capacity) { waiting.producer.push(item); add(0, "没有空槽，生产请求阻塞。", view(1)); }
      else {
        produce(item);
        if (waiting.consumer.length) { waiting.consumer.shift(); consume(); }
      }
    } else if (!buffer.length) {
      waiting.consumer.push(`C${i + 1}`);
      add(0, "没有满槽，消费请求阻塞。", view(1));
    } else {
      consume();
      if (waiting.producer.length) produce(waiting.producer.shift());
    }
  });
  add(3, `已生产 ${produced} 项，已消费 ${consumed} 项，缓冲区剩余 ${buffer.length} 项。`, view(1));
  return frames;
}

function bankerLab(f) {
  const available = simNums(f.available, 0, 30, 5);
  const matrix = text => text.split(/[;；]/).map(row => simNums(row, 0, 30, 5));
  const allocation = matrix(f.allocation);
  const max = matrix(f.max);
  const n = allocation.length;
  if (n !== max.length || n > 6 || [...max,...allocation].some(row => row.length !== available.length)) {
    throw new Error("矩阵需有相同的 1–6 行，且每行列数与 Available 一致。行之间使用分号。");
  }
  const need = max.map((row,i) => row.map((value,j) => value - allocation[i][j]));
  if (need.some(row => row.some(x => x < 0))) throw new Error("Allocation 不可超过 Max。");
  const { frames, add } = simTrace("计算 Need = Max − Allocation，再用 Work 查找可以完成的进程。");
  const finished = [];
  const facts = work => ({ ...simTable(["进程","Allocation","Max","Need"], allocation.map((row,i) => [`P${i}`, row.join(" "), max[i].join(" "), need[i].join(" ")])),
    output: [...finished], facts: [["Work", work.join(" ")]] });
  add(0, "初始 Work 等于系统 Available。", facts(available));
  let pending = null;
  if (f.request.trim()) {
    const parsed = f.request.trim().match(/^P?(\d+):\s*(.+)$/i);
    if (!parsed) throw new Error("请求格式示例：P1:1 0 2。");
    const process = simInt(parsed[1], 0, n - 1, "进程下标");
    const req = simNums(parsed[2], 0, 30, 5);
    if (req.length !== available.length) throw new Error("资源请求向量长度不匹配。");
    if (req.some((v,i) => v > need[process][i] || v > available[i])) {
      add(1, `P${process} 的请求超过 Need 或 Available，本次不分配。`, facts(available));
      return frames;
    }
    pending = { process, req };
    req.forEach((v,i) => { available[i] -= v; allocation[process][i] += v; need[process][i] -= v; });
    add(1, `试分配给 P${process}，还需要执行安全性检查。`, facts(available));
  }
  const work = [...available];
  while (finished.length < n) {
    const candidate = need.findIndex((row,i) => !finished.includes(`P${i}`) && row.every((v,j) => v <= work[j]));
    if (candidate < 0) break;
    allocation[candidate].forEach((v,j) => { work[j] += v; });
    finished.push(`P${candidate}`);
    add(2, `P${candidate} 可以完成，回收它原先占有的资源。`, facts(work));
  }
  if (finished.length < n && pending) {
    pending.req.forEach((v,i) => { available[i] += v; allocation[pending.process][i] -= v; need[pending.process][i] += v; });
    finished.length = 0;
    add(3, "无法得到安全序列，拒绝请求并撤销试分配。", facts(available));
  } else add(3, finished.length === n ? `系统安全，得到安全序列 ${finished.join(" → ")}。`
    : "无法得到安全序列，当前状态不安全。", facts(work));
  return frames;
}

function osMemoryLab(f) {
  const offset = simInt(f.offset, 0, 65535, f.mode === "page" ? "逻辑地址" : "段内偏移");
  const { frames, add } = simTrace("检查地址范围，只有映射有效时才生成物理地址。");
  if (f.mode === "segment") {
    const segments = simRecords(f.segments, 2, 10, "段表项").map(([base,limit]) =>
      [simInt(base, 0, 65535, "段基址"), simInt(limit, 1, 65536, "段长")]);
    const index = simInt(f.segment, 0, segments.length - 1, "段号");
    const [base, limit] = segments[index];
    const view = { ...simTable(["段号", "基址", "长度"], segments.map((row,i) => [i, ...row])), activeRow: index };
    add(0, `读取段 ${index} 的基址 ${base}，长度 ${limit}。`, view);
    add(1, `检查段内偏移 ${offset} 是否小于 ${limit}。`, view);
    add(2, offset < limit ? `物理地址 = ${base} + ${offset} = ${base + offset}。` : "段内偏移越界，产生地址异常。", view);
  } else {
    const size = simInt(f.size, 2, 1024, "页大小");
    const pages = simNums(f.pages, -1, 255, 16);
    const index = Math.floor(offset / size);
    const displacement = offset % size;
    const view = { ...simTable(["页号", "页框号"], pages.map((p,i) => [i, p < 0 ? "不在内存" : p])), activeRow: index };
    add(0, `把逻辑地址 ${offset} 拆成页号 ${index}、偏移 ${displacement}。`, view);
    if (index >= pages.length) add(2, "页号超出页表范围，产生地址异常。", view);
    else {
      add(1, `读取页表项 ${index}。`, view);
      add(2, pages[index] < 0 ? "有效页尚不在内存，触发缺页。" : `物理地址 = ${pages[index]} × ${size} + ${displacement} = ${pages[index] * size + displacement}。`, view);
    }
  }
  return frames;
}

function pageReplacementLab(f) {
  const sequence = simNums(f.pages, 0, 99, 24);
  const capacity = simInt(f.frames, 1, 8, "页框数");
  const slots = Array.from({ length: capacity }, () => ({ page: null, touched: -1, born: -1, bit: 0 }));
  const { frames, add } = simTrace("页框初始为空。按访问串逐次记录命中、缺页和被替换的页。");
  let pointer = 0;
  let faults = 0;
  const view = at => ({ ...simTable(["页框", "页号", "最近访问", "装入次序", "访问位"], slots.map((slot, i) =>
    [i, slot.page ?? "空", slot.touched, slot.born, slot.bit])), activeRow: at,
    facts: [["缺页", faults], ["Clock 指针", f.mode === "clock" ? pointer : "—"]] });
  sequence.forEach((page,i) => {
    let at = slots.findIndex(slot => slot.page === page);
    if (at >= 0) {
      slots[at].touched = i;
      slots[at].bit = 1;
      add(0, `访问 ${page}，命中页框 ${at}。`, view(at));
      return;
    }
    faults++;
    at = slots.findIndex(slot => slot.page === null);
    if (f.mode === "clock") {
      while (slots[pointer].page !== null && slots[pointer].bit) {
        slots[pointer].bit = 0;
        add(1, `页框 ${pointer} 的访问位原为 1，清零并继续寻找。`, view(pointer));
        pointer = (pointer + 1) % capacity;
      }
      at = pointer;
      pointer = (pointer + 1) % capacity;
    } else if (at < 0) {
      if (f.mode === "fifo" || f.mode === "lru") {
        const key = f.mode === "fifo" ? "born" : "touched";
        at = slots.reduce((best,slot,j) => slot[key] < slots[best][key] ? j : best, 0);
      } else {
        const distance = slot => {
          const future = sequence.indexOf(slot.page, i + 1);
          return future < 0 ? Infinity : future;
        };
        at = slots.reduce((best,slot,j) => distance(slot) > distance(slots[best]) ? j : best, 0);
      }
    }
    const victim = slots[at].page;
    slots[at] = { page, touched: i, born: i, bit: 1 };
    add(2, `访问 ${page} 缺页。${victim === null ? "使用空页框" : `淘汰页 ${victim}`}，装入页框 ${at}。`, view(at));
  });
  add(3, `访问 ${sequence.length} 次，缺页 ${faults} 次，命中 ${sequence.length - faults} 次。`, {
    ...view(-1), facts: [...view(-1).facts, ["缺页率", `${simRound(faults / sequence.length * 100)}%`]],
  });
  return frames;
}

function directoryLab(f) {
  const lines = f.commands.trim().split(/[;；\n]+/).filter(line => line.trim());
  if (!lines.length || lines.length > 12) throw new Error("请输入 1–12 条命令，以分号隔开。");
  const files = new Map([["/", { inode: 1, type: "目录" }]]);
  const { frames, add } = simTrace("从根目录逐段查找目录项。创建路径之前，它的父目录必须存在。");
  const view = (path = "") => ({
    ...simTable(["路径", "inode", "类型"], [...files].map(([key, item]) => [key, item.inode, item.type])),
    activeRow: [...files.keys()].indexOf(path),
  });
  for (const line of lines) {
    const m = line.trim().match(/^(mkdir|create|lookup)\s+(\/(?:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*)?)$/);
    if (!m) throw new Error("命令示例：mkdir /docs; create /docs/a; lookup /docs/a。");
    const [, command, path] = m;
    const parts = path.split("/").filter(Boolean);
    let current = "/";
    let valid = true;
    for (const segment of parts.slice(0, -1)) {
      current = current === "/" ? "/" + segment : `${current}/${segment}`;
      if (files.get(current)?.type !== "目录") {
        add(0, `${current} 不存在或不是目录，停止处理这条命令。`, view(current));
        valid = false;
        break;
      }
      add(0, `在父目录找到 ${current} 的目录项。`, view(current));
    }
    if (!valid) continue;
    if (command === "lookup") {
      add(1, files.has(path) ? `找到 ${path}，inode 为 ${files.get(path).inode}。` : `找不到 ${path}。`, view(path));
    } else if (files.has(path)) add(1, `${path} 已存在，保持原目录项。`, view(path));
    else {
      files.set(path, { inode: files.size + 1, type: command === "mkdir" ? "目录" : "普通文件" });
      add(1, `新增目录项 ${path}，指向 inode ${files.size}。`, view(path));
    }
  }
  add(2, `命令处理完毕，目录树中有 ${files.size} 个条目（含根目录）。`, view());
  return frames;
}

function allocationLab(f) {
  const blocks = simInt(f.blocks, 4, 36, "总块数");
  const reserved = new Set(simNums(f.occupied, 0, blocks - 1, blocks, true));
  const length = simInt(f.length, 1, blocks, "文件块数");
  const all = Array.from({ length: blocks }, (_,i) => i);
  const available = all.filter(i => !reserved.has(i));
  const chosen = [];
  const { frames, add } = simTrace("先查看空闲块，再观察三种文件分配策略需要的空间。");
  const view = () => ({ bits: [["物理块", all.map(i => reserved.has(i) ? "占" : chosen.includes(i) ? "分" : "空")]], output: [...chosen] });
  add(0, `当前共有 ${available.length} 个空闲块。`, view());
  let data;
  if (f.mode === "contiguous") {
    const first = all.find(i => i + length <= blocks && all.slice(i,i + length).every(b => !reserved.has(b)));
    data = first === undefined ? [] : all.slice(first, first + length);
  } else data = available.slice(0, length + Number(f.mode === "indexed"));
  if (data.length < length + Number(f.mode === "indexed")) {
    add(2, f.mode === "contiguous" ? "没有足够长的连续空闲区，未分配。" : "空闲块数量不足，未分配。", view());
    return frames;
  }
  const index = f.mode === "indexed" ? data.shift() : null;
  if (index !== null) { chosen.push(index); add(1, `分配块 ${index} 作为索引块。`, view()); }
  data.forEach((block,i) => {
    chosen.push(block);
    add(1, `逻辑块 ${i} 映射到物理块 ${block}。`, view());
  });
  add(2, `成功分配 ${length} 个数据块${index !== null ? "及 1 个索引块" : ""}。`, {
    ...view(),
    ...simTable(["逻辑块", "物理块", f.mode === "linked" ? "下一块" : "索引块"], data.map((b,i) => [i,b,f.mode === "linked" ? data[i+1] ?? "末尾" : index ?? "—"])),
  });
  return frames;
}

function bufferingLab(f) {
  const n = simInt(f.blocks, 1, 10, "数据块数");
  const input = simInt(f.input, 1, 15, "输入时长");
  const copy = simInt(f.copy, 1, 15, "复制时长");
  const work = simInt(f.work, 1, 15, "处理时长");
  const count = f.mode === "ring" ? simInt(f.buffers, 3, 6, "循环槽数") : f.mode === "double" ? 2 : 1;
  const free = Array(count).fill(0);
  const timeline = [];
  let ioEnd = 0;
  let cpuEnd = 0;
  const { frames, add } = simTrace("I/O 与 CPU 可以并行，但缓冲槽必须等复制结束才能被覆盖。CPU 顺序执行复制和处理。");
  for (let i = 0; i < n; i++) {
    const slot = i % count;
    const start = Math.max(ioEnd, free[slot]);
    ioEnd = start + input;
    timeline.push({ lane: "设备", start, end: ioEnd, label: `输入 ${i + 1}`, tone: "green" });
    add(0, `第 ${i + 1} 块写入缓冲 ${slot + 1}，区间 ${start}–${ioEnd}。`, { timeline });
    const at = Math.max(ioEnd, cpuEnd);
    free[slot] = at + copy;
    cpuEnd = free[slot] + work;
    timeline.push({ lane: "CPU", start: at, end: free[slot], label: `复制 ${i + 1}`, tone: "blue" });
    timeline.push({ lane: "CPU", start: free[slot], end: cpuEnd, label: `处理 ${i + 1}`, tone: "neutral" });
    add(1, `复制结束时释放缓冲 ${slot + 1}，第 ${i + 1} 块处理在 ${cpuEnd} 完成。`, { timeline });
  }
  add(2, `使用 ${count} 个缓冲槽，${n} 块共耗时 ${cpuEnd}。`, { timeline });
  return frames;
}

function diskLab(f) {
  const end = simInt(f.limit, 5, 999, "最大柱面");
  const head = simInt(f.head, 0, end, "初始磁头");
  const pending = simNums(f.requests, 0, end, 20);
  const near = pending.filter(p => p === head).map(p => ({ position: p, service: true }));
  const high = pending.filter(p => p > head).sort((a,b) => a-b);
  const low = pending.filter(p => p < head).sort((a,b) => b-a);
  let order;
  const service = positions => positions.map(position => ({ position, service: true }));
  if (f.mode === "fcfs") order = service(pending);
  else if (f.mode === "sstf") {
    order = [];
    const work = [...pending];
    let cursor = head;
    while (work.length) {
      work.sort((a,b) => Math.abs(a-cursor) - Math.abs(b-cursor) || a-b);
      cursor = work.shift();
      order.push({ position: cursor, service: true });
    }
  } else {
    const up = f.direction === "up";
    const front = up ? high : low;
    const back = up ? low : high;
    const boundary = up ? end : 0;
    order = [...near, ...service(front)];
    if (back.length) {
      if (f.mode === "scan" || f.mode === "cscan") order.push({ position: boundary, service: false });
      if (f.mode === "cscan") order.push({ position: up ? 0 : end, service: false });
      order.push(...service(f.mode === "cscan" ? back.toReversed() : back));
    }
  }
  const { frames, add } = simTrace("每移动一次，都把首尾柱面差的绝对值计入寻道距离。循环返回也计距离。");
  const rows = [];
  let cursor = head;
  let travel = 0;
  const view = () => simTable(["从", "到", "移动距离", "累计距离", "事件"], rows);
  for (const { position, service: serve } of order) {
    const distance = Math.abs(cursor - position);
    travel += distance;
    rows.push([cursor, position, distance, travel, serve ? "服务请求" : "边界 / 循环返回"]);
    add(serve ? 1 : 0, `磁头由 ${cursor} 移到 ${position}，距离 ${distance}${serve ? "，服务请求" : ""}。`, view());
    cursor = position;
  }
  add(2, `完成 ${pending.length} 个请求，总寻道距离 ${travel}。`, { ...view(), output: order.filter(x => x.service).map(x => x.position) });
  return frames;
}
