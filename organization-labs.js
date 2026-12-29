"use strict";

function twosComplementLab(f) {
  const width = simInt(f.width, 3, 12, "位宽");
  const sign = 2 ** (width - 1);
  const a = simInt(f.a, -sign, sign - 1, "左操作数");
  const b = simInt(f.b, -sign, sign - 1, "右操作数");
  const subtract = f.mode === "subtract";
  const left = simBits(a, width);
  const right = simBits(b, width);
  const operand = subtract ? [...right].map(bit => bit === "1" ? "0" : "1").join("") : right;
  const result = Array(width).fill("·");
  const { frames, add } = simTrace("先把两个真值写成指定位宽的补码。");
  const magnitude = Math.abs(a);
  const original = magnitude === sign ? "超出原码范围" : (a < 0 ? "1" : "0") + simBits(magnitude, width - 1);
  const ones = magnitude === sign ? "超出反码范围" : a < 0 ? [...simBits(magnitude, width)].map(b => b === "0" ? "1" : "0").join("") : left;
  const view = (index = -1) => ({ bits: [["A", [...left]], ["B", [...right]], [subtract ? "取反 B" : "加数", [...operand]], ["结果位", result]], bitIndex: index });
  add(0, subtract ? "用 A + 按位取反的 B + 1 计算减法。" : "逐位相加，最低位的进位输入为 0。", {
    ...view(), facts: [["A 原码", original], ["A 反码", ones], ["A 补码", left]],
  });
  let carry = Number(subtract);
  let signIn = carry;
  for (let i = width - 1; i >= 0; i--) {
    const ci = carry;
    if (i === 0) signIn = ci;
    const sum = Number(left[i]) + Number(operand[i]) + ci;
    result[i] = String(sum % 2);
    carry = Math.floor(sum / 2);
    add(1, `第 ${width - 1 - i} 位：${left[i]} + ${operand[i]} + ${ci}，写入 ${result[i]}，进位输出 ${carry}。`,
      { ...view(i), facts: [["进位输入", ci], ["进位输出", carry]] });
  }
  const raw = parseInt(result.join(""), 2);
  const decoded = raw >= sign ? raw - 2 * sign : raw;
  const overflow = signIn !== carry;
  const exact = subtract ? a - b : a + b;
  add(2, `补码结果 ${result.join("")}，解释为 ${decoded}。数学结果为 ${exact}；${overflow ? "发生有符号溢出" : "未发生有符号溢出"}。`, {
    ...view(), facts: [["符号位进位入", signIn], ["符号位进位出", carry], ["溢出", overflow ? "是" : "否"]],
  });
  return frames;
}

function floatCheckLab(f) {
  if (f.mode === "crc") return crcLab({ message: f.bits, generator: f.generator, flip: f.flip });
  if (f.mode === "hamming") {
    const bits = f.bits.trim();
    if (!/^[01]{4}$/.test(bits)) throw new Error("海明 (7,4) 实验恰好需要 4 位数据。");
    const flip = simInt(f.flip, -1, 6, "翻转下标");
    const word = Array(8).fill(0);
    [3,5,6,7].forEach((position,i) => { word[position] = Number(bits[i]); });
    const { frames, add } = simTrace("海明 (7,4) 码用位置 1、2、4 的偶校验位保护四个数据位。");
    const view = () => ({ bits: [["位置", [1,2,3,4,5,6,7]], ["码字", word.slice(1)]] });
    const check = bit => word.reduce((p, value, i) => i & bit ? p ^ value : p, 0);
    for (const bit of [1,2,4]) {
      word[bit] = check(bit);
      add(0, `计算位置 ${bit} 的偶校验位：${word[bit]}。`, { ...view(), bitIndex: bit - 1 });
    }
    if (flip >= 0) { word[flip + 1] ^= 1; add(1, `翻转下标 ${flip}（位置 ${flip+1}）。`, view()); }
    const syndrome = [1,2,4].reduce((n, bit) => n + bit * check(bit), 0);
    if (syndrome) word[syndrome] ^= 1;
    add(2, `综合征为 ${syndrome}，${syndrome ? `纠正位置 ${syndrome} 的单比特差错` : "没有检测到单比特差错"}。`, {
      ...view(), output: [3,5,6,7].map(i => word[i]),
    });
    return frames;
  }
  if (f.mode === "parity") {
    const bits = f.bits.trim();
    if (!/^[01]{2,20}$/.test(bits)) throw new Error("数据位必须是 2–20 位二进制串。");
    const error = simInt(f.flip, -1, bits.length, "翻转下标");
    const output = [...bits];
    const { frames, add } = simTrace("偶校验要求数据与校验位中 1 的总数为偶数。");
    const parity = output.filter(bit => bit === "1").length % 2;
    output.push(String(parity));
    add(0, `附加校验位 ${parity}。`, { bits: [["发送字", output]] });
    if (error >= 0) {
      output[error] = output[error] === "1" ? "0" : "1";
      add(1, `在传输中翻转下标 ${error} 的位。`, { bits: [["接收字", output]], bitIndex: error });
    }
    const count = output.filter(bit => bit === "1").length;
    add(2, `接收端数出 ${count} 个 1，${count % 2 ? "检测到差错" : "通过偶校验"}。`, { bits: [["接收字", output]] });
    return frames;
  }
  if (!f.value.trim() || !Number.isFinite(Number(f.value))) throw new Error("请输入有限的十进制浮点数。");
  const number = Number(f.value);
  const view = new DataView(new ArrayBuffer(4));
  view.setFloat32(0, number);
  const encoded = view.getUint32(0);
  const bits = simBits(encoded, 32);
  const exponent = parseInt(bits.slice(1, 9), 2);
  const fraction = parseInt(bits.slice(9), 2);
  const actual = view.getFloat32(0);
  const className = exponent === 255 ? "无穷" : exponent === 0 ? (fraction ? "次正规数" : "零") : "正规数";
  const { frames, add } = simTrace("观察十进制输入转换为 IEEE 754 单精度时的三个字段。");
  const registers = { bits: [["符号位", [...bits.slice(0, 1)]], ["阶码", [...bits.slice(1, 9)]], ["尾数字段", [...bits.slice(9)]]] };
  add(0, `符号位为 ${bits[0]}，阶码字段十进制为 ${exponent}。`, registers);
  add(1, `尾数字段的整数值为 ${fraction}，编码类别为${className}。`, registers);
  add(2, `读取单精度编码得到 ${Object.is(actual, -0) ? "-0" : actual}。`, {
    ...registers, facts: [["十六进制", simHex(encoded)], ["实际指数", exponent > 0 && exponent < 255 ? exponent - 127 : exponent === 0 && fraction ? -126 : "不适用"], ["是否变化", Object.is(number, actual) ? "否" : "是"]],
  });
  return frames;
}

function cacheLab(f) {
  const addresses = simAddresses(f.addresses);
  const block = simInt(f.block, 1, 64, "块大小");
  const sets = simInt(f.sets, 1, 8, "组数");
  const ways = simInt(f.ways, 1, 4, "每组路数");
  const hitTime = simInt(f.hit, 1, 1000, "命中时间");
  const penalty = simInt(f.penalty, 0, 1000, "额外缺失代价");
  if ((block & (block - 1)) || (sets & (sets - 1))) throw new Error("块大小和组数必须是 2 的幂。");
  const state = Array.from({ length: sets }, () => []);
  let hits = 0;
  const { frames, add } = simTrace("Cache 初始为空。组内从最近使用到最久未用排列，满组按 LRU 替换。");
  const table = () => simTable(["组号", "Tag（MRU → LRU）"], state.map((group, i) => [i, group.join(" → ") || "空"]));
  addresses.forEach((address, access) => {
    const blockNo = Math.floor(address / block);
    const set = blockNo % sets;
    const tag = Math.floor(blockNo / sets);
    const offset = address % block;
    const position = state[set].indexOf(tag);
    const facts = [["地址", simHex(address)], ["Tag", tag], ["组号", set], ["块内偏移", offset]];
    add(0, `把地址 ${simHex(address)} 拆成 Tag ${tag}、组 ${set}、偏移 ${offset}。`, {
      ...table(), facts,
      activeRow: set,
    });
    if (position >= 0) { hits++; state[set].splice(position, 1); }
    const victim = state[set].length === ways ? state[set].pop() : null;
    state[set].unshift(tag);
    add(position >= 0 ? 1 : 2, position >= 0 ? `命中组 ${set} 的 Tag ${tag}，更新 LRU。` : `未命中，装入 Tag ${tag}${victim === null ? "。" : `，淘汰 Tag ${victim}。`}`, {
      ...table(), activeRow: set, facts: [...facts, ["访问次数", access + 1], ["累计命中", hits]],
    });
  });
  const misses = addresses.length - hits;
  add(3, `共访问 ${addresses.length} 次，命中 ${hits} 次，缺失 ${misses} 次。`, {
    ...table(), facts: [["命中率", `${simRound(hits / addresses.length * 100)}%`], ["平均访问时间（ns）", simRound(hitTime + misses / addresses.length * penalty)]],
  });
  return frames;
}

function tlbLab(f) {
  if (f.mode === "disk") {
    const seek = simInt(f.seek, 0, 500, "平均寻道时延");
    const rpm = simInt(f.rpm, 1, 20000, "转速");
    const bytes = simInt(f.bytes, 1, 10000000, "传输量");
    const rate = simInt(f.rate, 1, 2000, "传输速率");
    const rotate = 30000 / rpm;
    const transmit = bytes / (1000 * rate);
    const { frames, add } = simTrace("按半圈估算平均旋转延迟，传输速率以十进制 MB/s 计。");
    add(0, `给定平均寻道时间 ${seek} ms。`, { facts: [["寻道（ms）", seek]] });
    add(1, `每分钟 ${rpm} 转，平均等半圈是 ${simRound(rotate)} ms。`, { facts: [["旋转（ms）", simRound(rotate)]] });
    add(2, `传输时间为 ${simRound(transmit)} ms，总平均访问时间 ${simRound(seek + rotate + transmit)} ms。`, {
      ...simTable(["项目","毫秒"], [["寻道",seek],["旋转",simRound(rotate)],["传输",simRound(transmit)]]),
    });
    return frames;
  }
  const addresses = simAddresses(f.addresses);
  const size = simInt(f.size, 2, 1024, "页大小");
  const capacity = simInt(f.capacity, 1, 6, "TLB 容量");
  const page = simNums(f.map, -1, 255, 16);
  const tlb = new Map();
  let hits = 0;
  let faults = 0;
  const { frames, add } = simTrace("将虚拟地址分成页号和页内偏移。TLB 保存最近使用的有效页表项。");
  const table = () => simTable(["页号", "页框号", "TLB"], page.map((pfn, vpn) => [vpn, pfn < 0 ? "不在内存" : pfn, tlb.has(vpn) ? "已缓存" : "—"]));
  for (const address of addresses) {
    const vpn = Math.floor(address / size);
    const offset = address % size;
    if (vpn >= page.length) {
      faults++;
      add(1, `虚拟地址 ${address} 的页号 ${vpn} 超出页表范围，地址越界。`, table());
      continue;
    }
    add(0, `VA ${address} → 页号 ${vpn}，页内偏移 ${offset}。`, { ...table(), activeRow: vpn });
    const hit = tlb.has(vpn);
    const pfn = page[vpn];
    if (pfn < 0) {
      faults++;
      add(1, `页 ${vpn} 不在内存，触发缺页异常。`, { ...table(), activeRow: vpn });
      continue;
    }
    if (hit) { hits++; tlb.delete(vpn); }
    else if (tlb.size === capacity) tlb.delete(tlb.keys().next().value);
    tlb.set(vpn, pfn);
    add(2, `TLB ${hit ? "命中" : "未命中，读取页表"}。PA = ${pfn} × ${size} + ${offset} = ${pfn * size + offset}。`, {
      ...table(), activeRow: vpn, facts: [["页框", pfn], ["物理地址", simHex(pfn * size + offset)]],
    });
  }
  add(3, `转换结束。TLB 命中 ${hits} 次，缺页或越界 ${faults} 次。`, table());
  return frames;
}

function addressingLab(f) {
  if (f.mode === "format") {
    const width = simInt(f.width, 4, 32, "指令总位数");
    const count = simInt(f.count, 0, 3, "地址字段数");
    const field = simInt(f.field, 1, 16, "单个地址字段位宽");
    if (count * field >= width) throw new Error("至少需要保留一位操作码。");
    const { frames, add } = simTrace("在固定长度指令中，操作码与地址字段共享指令字。");
    add(0, `${count} 个地址字段共占 ${count * field} 位。`, { facts: [["总位数", width], ["地址位数", count * field]] });
    add(1, `剩余 ${width - count * field} 位为操作码，可编码至多 ${2 ** (width-count*field)} 种指令。`, {
      bits: [["指令布局", [...Array(width-count*field).fill("OP"), ...Array.from({ length: count }, (_,i) => Array(field).fill(`A${i+1}`)).flat()]]],
    });
    return frames;
  }
  const operand = simInt(f.operand, -4096, 4095, "指令字段");
  const register = simInt(f.register, 0, 4095, "寄存器值");
  const pc = simInt(f.pc, 0, 4095, "下一条 PC");
  const memory = new Map(simRecords(f.memory, 2, 12, "存储项").map(([key, value]) =>
    [simInt(key, 0, 4095, "地址"), simInt(value, -4096, 4095, "内存值")]));
  const { frames, add } = simTrace("同一个指令字段在不同寻址方式中有不同含义。");
  const view = { facts: [["指令字段", operand], ["寄存器值", register], ["取指后 PC", pc]], ...simTable(["地址", "内存值"], [...memory]) };
  add(0, `从指令读取字段 ${operand}，按当前寻址方式解释。`, view);
  if (f.mode === "immediate" || f.mode === "register") {
    const value = f.mode === "immediate" ? operand : register;
    add(2, `直接取得操作数 ${value}，本次不读数据内存。`, { ...view, output: [value] });
    return frames;
  }
  let address = operand;
  if (f.mode === "indexed") address += register;
  if (f.mode === "relative") address += pc;
  if (f.mode === "indirect") {
    if (!memory.has(operand)) throw new Error("间接寻址所需的指针单元没有初始化。");
    address = memory.get(operand);
    add(1, `先读 M[${operand}]，得到有效地址 ${address}。`, view);
  } else add(1, `计算有效地址 EA = ${address}。`, view);
  if (address < 0 || address > 4095) throw new Error("计算得到的有效地址超出 0–4095。");
  const value = memory.get(address);
  add(2, f.mode === "relative"
    ? `相对分支的目标地址为 ${address}。`
    : `M[${address}] ${value === undefined ? "未初始化" : `的值为 ${value}`}。`,
  { ...view, output: [f.mode === "relative" ? address : value ?? "未初始化"] });
  return frames;
}

function instructionLab(f) {
  const source = f.program.toUpperCase().split(/[;；\n]+/).map(s => s.trim()).filter(Boolean);
  if (!source.length || source.length > 10) throw new Error("请输入 1–10 条指令，以分号隔开。");
  const program = source.map(s => {
    const m = s.match(/^(LDI|ADD|SUB|LOAD|STORE)\s+(-?\d+)$/);
    if (!m) throw new Error(`不支持指令 ${s}。`);
    return { op: m[1], value: simInt(m[2], ["LOAD", "STORE"].includes(m[1]) ? 0 : -99, 99) };
  });
  const memory = new Map();
  let pc = 0;
  let acc = simInt(f.acc, -1000, 1000, "初始 ACC");
  let ir = "空";
  let mar = "—";
  let mdr = "—";
  const { frames, add } = simTrace("在教学机中观察取指、译码和执行三阶段。");
  const view = (at = -1) => ({
    ...simTable(["指令地址", "指令"], source.map((s,i) => [i,s])), activeRow: at,
    facts: [["PC", pc], ["MAR", mar], ["MDR", mdr], ["IR", ir], ["ACC", acc], ["数据内存", [...memory].map(([address,value]) => `${address}:${value}`).join("、") || "空"]],
  });
  while (pc < program.length) {
    const at = pc;
    const { op, value } = program[at];
    mar = pc++;
    add(0, `MAR ← PC，送出地址 ${mar}；PC 增至 ${pc}。`, view(at));
    mdr = source[mar];
    add(0, `MDR ← M[MAR]，读回 ${mdr}。`, view(at));
    ir = mdr;
    add(1, `译码得到 ${op}，操作数字段为 ${value}。`, view(at));
    if (op === "LDI") acc = value;
    if (op === "ADD") acc += value;
    if (op === "SUB") acc -= value;
    if (op === "LOAD") { mar = value; mdr = memory.get(mar) ?? 0; acc = mdr; }
    if (op === "STORE") { mar = value; mdr = acc; memory.set(mar, mdr); }
    add(2, `执行 ${ir}。此时 ACC = ${acc}。`, view(at));
  }
  add(3, `程序结束，ACC = ${acc}。`, view());
  return frames;
}

function datapathLab(f) {
  const registers = [0, ...simNums(f.registers, -4096, 4095, 7)];
  while (registers.length < 8) registers.push(0);
  const memory = new Map(simRecords(f.memory, 2, 12, "数据字").map(([address, value]) =>
    [simInt(address, -4096, 8191, "地址"), simInt(value, -4096, 4095, "数据字")]));
  const code = f.instruction.trim().toUpperCase();
  const r = code.match(/^(ADD|SUB|AND|OR)\s+X([0-7]),\s*X([0-7]),\s*X([0-7])$/);
  const m = code.match(/^(LW|SW)\s+X([0-7]),\s*(-?\d+)\(X([0-7])\)$/);
  if (!r && !m) throw new Error("格式示例：ADD x3,x1,x2 或 LW x3,4(x1) 或 SW x2,4(x1)。");
  const op = (r || m)[1];
  const rd = Number((r || m)[2]);
  const rs1 = Number(r ? r[3] : m[4]);
  const rs2 = r ? Number(r[4]) : rd;
  const a = registers[rs1];
  const b = r ? registers[rs2] : simInt(m[3], -2048, 2047, "立即数");
  const result = op === "SUB" ? a - b : op === "AND" ? a & b : op === "OR" ? a | b : a + b;
  const { frames, add } = simTrace("按教学版单周期数据通路拆开一条指令，观察各单元之间的数据。");
  const view = facts => ({ ...simTable(["寄存器", "值"], registers.map((value,i) => [`x${i}`, value])), facts });
  add(0, `译码 ${op}，从 x${rs1} 读取 ${a}。`, view([["ALU B 输入", b], ["写寄存器", op === "SW" ? "无" : `x${rd}`]]));
  add(1, `ALU 产生 ${result}${m ? " 作为有效地址" : " 作为运算结果"}。`, view([["ALU 结果", result]]));
  if (m && result % 4 !== 0) {
    add(2, `地址 ${result} 未按字对齐，本实验报告地址异常。`, view([["访问内存", "未执行"]]));
    return frames;
  }
  let write = result;
  if (op === "LW") { write = memory.get(result) ?? 0; add(2, `读取 M[${result}] = ${write}。`, view([["内存读出", write]])); }
  if (op === "SW") {
    memory.set(result, registers[rs2]);
    add(2, `把 x${rs2} 的 ${registers[rs2]} 写入 M[${result}]。`, view([["写入内存", result], ["数据", registers[rs2]]]));
  } else if (rd !== 0) registers[rd] = write;
  add(3, op === "SW" ? "存储完成，无寄存器写回。" : rd ? `写回 x${rd} = ${write}。` : "目的寄存器是 x0，结果不写回。",
    view([["x0", 0]]));
  return frames;
}

function pipelineLab(f) {
  const program = simTokens(f.program.toUpperCase()).map(token => {
    const m = token.match(/^(ALU|LD):(R[0-7])(?::(R[0-7]))(?::(R[0-7]))?$/);
    if (!m || (m[1] === "LD" && m[4])) throw new Error("格式为 LD:R1:R0 或 ALU:R2:R1:R0。");
    return { token, op: m[1], dst: m[2], src: m.slice(3).filter(Boolean) };
  });
  if (program.length < 2 || program.length > 8) throw new Error("请输入 2–8 条指令。");
  const producers = new Map();
  const entries = [];
  let after = 1;
  const forwarding = f.mode === "forward";
  for (const item of program) {
    const deps = item.src.map(src => producers.get(src)).filter(Boolean);
    const fetch = after;
    const decode = fetch + 1;
    const ready = deps.map(p => forwarding ? p.ex + (p.op === "LD" ? 2 : 1) : p.ex + 3);
    const ex = Math.max(decode + 1, ...ready);
    const stalls = ex - decode - 1;
    const cells = { [fetch]: "IF", [decode]: "ID", [ex]: "EX", [ex + 1]: "MEM", [ex + 2]: "WB" };
    for (let i = decode + 1; i < ex; i++) cells[i] = "停顿";
    const entry = { ...item, ex, stalls, cells };
    entries.push(entry);
    producers.set(item.dst, entry);
    after += 1 + stalls;
  }
  const cycles = entries.at(-1).ex + 2;
  const { frames, add } = simTrace("按 IF、ID、EX、MEM、WB 五级推进。检查 RAW 相关需要等待的周期。");
  const view = cycle => ({ clock: { now: cycle, total: cycles, rows: entries.map(({token,cells}) => [token, cells]) } });
  for (let c = 1; c <= cycles; c++) {
    const busy = entries.map(e => e.cells[c]).filter(Boolean);
    add(busy.includes("停顿") ? 1 : 0, `周期 ${c}：${busy.join("、") || "空"}。`, view(c));
  }
  add(2, `共 ${cycles} 周期，插入 ${entries.reduce((n,e) => n+e.stalls,0)} 次 RAW 停顿。`, {
    ...view(cycles), facts: [["顺序执行基准", 5 * program.length], ["加速比", simRound(5 * program.length / cycles)]],
  });
  return frames;
}

function busLab(f) {
  const requests = simRecords(f.requests.toUpperCase(), 2, 8, "总线请求").map(([name, beats]) => {
    if (!/^[A-Z][0-9]?$/.test(name)) throw new Error("设备名用单字母，可跟一位数字。");
    return { name, left: simInt(beats, 1, 12, "拍数") };
  });
  if (new Set(requests.map(r => r.name)).size !== requests.length) throw new Error("设备名不能重复。");
  const grantCost = simInt(f.grant, 0, 6, "仲裁开销");
  const quantum = f.mode === "rr" ? simInt(f.quantum, 1, 12, "总线时间片") : 12;
  const width = simInt(f.width, 1, 16, "每拍字节数");
  const clock = simInt(f.clock, 1, 1000, "总线频率（MHz）");
  let time = 0;
  let moved = 0;
  const timeline = [];
  const { frames, add } = simTrace("总线每次只能授予一个主设备；仲裁和传输都消耗周期。");
  const queue = [...requests];
  while (queue.length) {
    const current = queue.shift();
    if (grantCost) {
      timeline.push({ lane: "总线", start: time, end: time + grantCost, label: `仲裁 ${current.name}`, tone: "neutral" });
      time += grantCost;
    }
    const beats = Math.min(quantum, current.left);
    add(0, `授予设备 ${current.name}，接下来传输 ${beats} 拍。`, { timeline, facts: [["当前周期", time]] });
    timeline.push({ lane: "总线", start: time, end: time + beats, label: current.name, tone: "green" });
    time += beats;
    current.left -= beats;
    moved += beats * width;
    if (current.left) queue.push(current);
    add(1, `${current.name} 本轮传完，余 ${current.left} 拍。`, {
      timeline, facts: [["已传字节", moved], ["已用周期", time]],
    });
  }
  add(2, `全部传完：${moved} 字节 / ${time} 周期，吞吐量 ${simRound(moved / time)} B/周期。`, {
    timeline, facts: [["实测带宽（MB/s）", simRound(moved / time * clock)], ["理论带宽（MB/s）", clock * width]],
  });
  return frames;
}

function dmaLab(f) {
  const words = simInt(f.words, 1, 14, "字数");
  const transfer = simInt(f.transfer, 1, 12, "每字传输周期");
  const overhead = simInt(f.overhead, 1, 12, "设置或中断开销");
  const { frames, add } = simTrace("比较程序查询、逐字中断与 DMA 的 CPU 忙碌时间。");
  const timeline = [];
  let time = 0;
  let cpu = 0;
  function part(lane, cycles, label, tone, charge = false) {
    timeline.push({ lane, start: time, end: time + cycles, label, tone });
    if (charge) cpu += cycles;
    time += cycles;
  }
  if (f.mode === "dma") { part("CPU", overhead, "设置 DMA", "blue", true); add(0, "CPU 设置源、目的和传输计数。", { timeline }); }
  for (let i = 1; i <= words; i++) {
    if (f.mode === "interrupt") part("CPU", overhead, `进入中断 ${i}`, "blue", true);
    part(f.mode === "dma" ? "设备与总线" : "CPU", transfer, `字 ${i}`, "green", f.mode !== "dma");
    add(1, `完成第 ${i} 个字的传输。`, { timeline, facts: [["CPU 忙碌周期", cpu], ["经过周期", time]] });
  }
  if (f.mode === "dma") part("CPU", overhead, "完成中断", "blue", true);
  add(2, `完成 ${words} 字传输，经过 ${time} 周期，CPU 忙碌 ${cpu} 周期。`, { timeline });
  return frames;
}
