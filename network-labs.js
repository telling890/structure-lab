"use strict";

function linkDelayLab(f) {
  const packet = simInt(f.packet, 1, 100000, "分组字节数");
  const count = simInt(f.count, 1, 6, "分组数");
  const links = simRecords(f.links, 2, 5, "链路").map(([rate, delay]) =>
    [simInt(rate, 1, 100000, "速率（kb/s）"), simInt(delay, 0, 1000, "传播时延（ms）")]);
  const available = Array(links.length).fill(0);
  const arrived = [];
  const timeline = [];
  const { frames, add } = simTrace("存储转发模型：接收完整分组后，下一条链路才能开始发送。可以在不同链路上流水发送。");
  for (let p = 1; p <= count; p++) {
    let ready = 0;
    links.forEach(([rate, propagation], i) => {
      const sending = packet * 8 / rate;
      const start = Math.max(ready, available[i]);
      const txEnd = start + sending;
      ready = txEnd + propagation;
      available[i] = txEnd;
      timeline.push({ lane: `链路 ${i + 1}`, start, end: txEnd, label: `分组 ${p}`, tone: p % 2 ? "green" : "blue" });
      add(0, `分组 ${p} 在链路 ${i + 1} 发送 ${simRound(sending)} ms。`, { timeline, facts: [["发送开始", simRound(start)], ["发送结束", simRound(txEnd)], ["到达下一跳", simRound(ready)]] });
    });
    arrived.push([p, simRound(ready)]);
    add(1, `分组 ${p} 在 ${simRound(ready)} ms 到达终点。`, { timeline, ...simTable(["分组","到达 ms"], arrived) });
  }
  add(2, `最后一个分组在 ${arrived.at(-1)[1]} ms 到达。`, { timeline, ...simTable(["分组","到达 ms"], arrived) });
  return frames;
}

function lineCodeLab(f) {
  if (f.mode === "capacity") {
    const bandwidth = simInt(f.bandwidth, 1, 1000000, "带宽（Hz）");
    const levels = simInt(f.levels, 2, 256, "信号级数");
    const snr = simInt(f.snr, -10, 80, "信噪比（dB）");
    const nyquist = 2 * bandwidth * Math.log2(levels);
    const linear = 10 ** (snr / 10);
    const shannon = bandwidth * Math.log2(1 + linear);
    const { frames, add } = simTrace("奈奎斯特用于理想低通，无噪模型；香农界考虑给定信噪比。");
    add(0, `奈奎斯特：2B log₂ M = ${simRound(nyquist)} bit/s。`, { facts: [["带宽", bandwidth], ["信号级数", levels]] });
    add(1, `香农：B log₂(1 + S/N) = ${simRound(shannon)} bit/s。`, { facts: [["线性信噪比", simRound(linear)]] });
    add(2, `两种约束同时适用时，上界取较小值 ${simRound(Math.min(nyquist,shannon))} bit/s。`);
    return frames;
  }
  const input = f.bits.trim();
  if (!/^[01]{2,20}$/.test(input)) throw new Error("请输入 2–20 位二进制串。");
  const mode = f.mode;
  let level = f.start === "high" ? 1 : 0;
  const wave = [];
  const rows = [];
  const { frames, add } = simTrace("每个比特分成两个半比特区间，用高、低电平绘制波形。");
  [...input].forEach((bit,i) => {
    let pair;
    if (mode === "nrz") pair = [Number(bit), Number(bit)];
    else if (mode === "manchester") pair = bit === "1" ? [0,1] : [1,0];
    else {
      const first = bit === "0" ? 1 - level : level;
      pair = [first, 1 - first];
    }
    level = pair[1];
    wave.push(...pair);
    rows.push([i + 1, bit, pair[0] ? "高" : "低", pair[1] ? "高" : "低"]);
    add(1, `第 ${i + 1} 位为 ${bit}，前半位${pair[0] ? "高" : "低"}、后半位${pair[1] ? "高" : "低"}。`, {
      wave: { values: wave, symbols: [...input.slice(0,i + 1)] }, activeRow: i, ...simTable(["位置","比特","前半位","后半位"], rows),
    });
  });
  add(2, `已编码 ${input.length} 位。`, { wave: { values: wave, symbols: [...input] }, ...simTable(["位置","比特","前半位","后半位"], rows) });
  return frames;
}

function crcLab(f) {
  const message = f.message.trim();
  const divisor = f.generator.trim();
  if (!/^[01]{2,20}$/.test(message) || !/^1[01]{0,6}1$/.test(divisor)) throw new Error("数据为 2–20 位二进制串；生成多项式为首末为 1 的 2–8 位二进制串。");
  const degree = divisor.length - 1;
  const flip = simInt(f.flip, -1, message.length + degree - 1, "翻转下标");
  const { frames, add } = simTrace("用模 2 除法计算 CRC。每次消首位用异或，不借位。");
  function divide(word, display) {
    const data = [...word].map(Number);
    for (let i = 0; i < word.length - degree; i++) {
      if (!data[i]) continue;
      for (let j = 0; j <= degree; j++) data[i+j] ^= Number(divisor[j]);
      if (display) add(1, `在下标 ${i} 对齐生成多项式并异或。`, {
        bits: [["工作串", data], ["多项式", [...divisor]]], bitIndex: i,
      });
    }
    return data.slice(-degree).join("");
  }
  const padded = message + "0".repeat(degree);
  add(0, `在数据末尾补 ${degree} 个 0。`, { bits: [["补零后", [...padded]]] });
  const remain = divide(padded, true);
  const word = [...message + remain];
  add(2, `余数为 ${remain}，发送数据与余数组成的码字。`, { bits: [["发送码字", word]] });
  if (flip >= 0) word[flip] = word[flip] === "1" ? "0" : "1";
  const residue = divide(word.join(""), false);
  add(3, `接收方余数 ${residue}，${residue.includes("1") ? "检测到差错" : "通过 CRC 校验"}。`, { bits: [["接收码字", word]], bitIndex: flip });
  return frames;
}

function gbnLab(f) {
  const stop = f.mode === "stop";
  const sr = f.mode === "sr";
  const bits = stop ? 1 : simInt(f.sequence, 2, 5, "序号位数");
  const count = simInt(f.count, 2, 14, "帧数");
  const loss = simInt(f.loss, -1, count - 1, "丢帧下标");
  const modulus = 2 ** bits;
  const window = stop ? 1 : simInt(f.window, 1, Math.min(sr ? modulus / 2 : modulus - 1, 8), "发送窗口");
  if (sr) return selectiveRepeatLab(count,loss,window,modulus);
  const state = Array(count).fill("未发");
  const { frames, add } = simTrace("回退 N 帧使用累计确认。接收端丢弃乱序帧，超时后发送端从最老的未确认帧重传。");
  let base = 0;
  let expected = 0;
  let lost = false;
  let resends = 0;
  const view = () => ({
    ...simTable(["绝对编号","循环序号","状态"], state.map((s,i) => [i,i%modulus,s])),
    facts: [["窗口左端", base], ["接收端期望绝对编号", expected], ["重传次数", resends]],
  });
  while (base < count) {
    let last = Math.min(count, base + window);
    const first = base;
    for (let i = base; i < last; i++) {
      const retry = state[i] !== "未发";
      if (retry) resends++;
      const dropped = i === loss && !lost;
      if (dropped) {
        lost = true;
        state[i] = "丢失";
        add(0, `发送绝对帧 ${i}，循环序号 ${i % modulus}，该帧丢失。`, { ...view(), activeRow: i });
      } else if (i === expected) {
        expected++;
        state[i] = "已确认";
        base = expected;
        add(1, `${retry ? "重传" : "发送"}帧 ${i}，接收端累计确认到帧 ${i}。`, { ...view(), activeRow: i });
      } else {
        state[i] = "乱序丢弃";
        add(1, `帧 ${i} 到达，但接收端仍等帧 ${expected}，丢弃该乱序帧。`, { ...view(), activeRow: i });
      }
    }
    if (base < last) {
      add(2, `帧 ${base} 超时，下轮从帧 ${base} 开始重传未确认部分。`, view());
      for (let i = base; i < last; i++) state[i] = "等待重传";
    }
    if (base === first && loss !== first) throw new Error("发送窗口未能推进。");
  }
  add(3, `收到全部 ${count} 帧，共重传 ${resends} 帧。`, view());
  return frames;
}

function selectiveRepeatLab(count,loss,window,modulus) {
  const status = Array(count).fill("未发");
  const { frames, add } = simTrace("选择重传逐帧确认，接收端可缓存窗口中的乱序帧。");
  let expected = 0;
  let retries = 0;
  const view = at => ({ ...simTable(["绝对编号","循环序号","状态"], status.map((s,i) => [i,i%modulus,s])),
    activeRow: at, facts: [["已顺序交付", expected], ["重传", retries]] });
  function received(i) {
    status[i] = "缓存 / 已确认";
    while (status[expected] === "缓存 / 已确认") status[expected++] = "已交付";
  }
  while (expected < count) {
    const first = expected;
    const last = Math.min(count,first + window);
    for (let i = first; i < last; i++) {
      if (i === loss) { status[i] = "丢失"; add(0,`发送帧 ${i}，该帧丢失。`,view(i)); }
      else { received(i); add(1,`接收并确认帧 ${i}，按序能交付的先交付。`,view(i)); }
    }
    if (expected < last) {
      retries++;
      const retry = expected;
      received(retry);
      add(2,`仅重传缺失帧 ${retry}。现在已按序交付 ${expected} 帧。`,view(retry));
    }
  }
  add(3,`收到全部 ${count} 帧，共重传 ${retries} 帧。`,view(-1));
  return frames;
}

function ethernetLab(f) {
  const ports = new Map(simRecords(f.ports, 2, 10, "成员端口").map(([port,vlan]) =>
    [simInt(port, 1, 32, "端口"), simInt(vlan, 1, 4094, "VLAN")]));
  const framesIn = simRecords(f.frames.toUpperCase(), 2, 12, "以太网帧").map(([port, addresses]) => {
    const m = addresses.match(/^([A-Z][A-Z0-9]{0,3})>([A-Z][A-Z0-9]{0,3}|\*)$/);
    const input = simInt(port, 1, 32, "入端口");
    if (!m || !ports.has(input)) throw new Error("帧格式为 1:A>B，* 表示广播；入端口须在成员端口列表中。");
    return [input,m[1],m[2]];
  });
  const learned = new Map();
  const { frames, add } = simTrace("交换机按 VLAN 学习源地址。未知单播和广播只在所属 VLAN 内泛洪。");
  const view = () => simTable(["VLAN","地址标签","端口"], [...learned].map(([key,port]) => [...key.split(":"),port]));
  for (const [from, src, dest] of framesIn) {
    const vlan = ports.get(from);
    learned.set(`${vlan}:${src}`, from);
    add(0, `入端口 ${from} 属于 VLAN ${vlan}，学习源地址 ${src}。`, view());
    const target = learned.get(`${vlan}:${dest}`);
    const outputs = target !== undefined ? target === from ? [] : [target]
      : [...ports].filter(([port,lan]) => lan === vlan && port !== from).map(([port]) => port);
    const action = target === from ? "同端口过滤" : target !== undefined ? "已知单播" : "所属 VLAN 内泛洪";
    add(1, `${action}，出端口：${outputs.join("、") || "无"}。`, { ...view(), output: outputs });
  }
  add(2, `已学习 ${learned.size} 条 VLAN 地址映射。`, view());
  return frames;
}

function ipv4Number(text) {
  const octets = text.trim().split(".");
  if (octets.length !== 4 || octets.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) throw new Error(`IPv4 地址格式有误：${text}。`);
  return octets.reduce((n,x) => n*256+Number(x), 0);
}
const ipv4String = number => [24,16,8,0].map(n => (number >>> n) & 255).join(".");
const prefixMask = prefix => prefix ? (0xffffffff << (32-prefix)) >>> 0 : 0;

function cidrLab(f) {
  const addr = ipv4Number(f.address);
  const prefix = simInt(f.prefix, 0, 32, "前缀长度");
  const mask = prefixMask(prefix);
  const net = (addr & mask) >>> 0;
  const last = (net | ~mask) >>> 0;
  const bits = [["地址", [...simBits(addr,32)]], ["掩码", [...simBits(mask,32)]], ["网络号", [...simBits(net,32)]]];
  const { frames, add } = simTrace("前缀位属于网络部分，余下位用于区分接口地址。");
  add(0, `前缀 /${prefix} 对应掩码 ${ipv4String(mask)}。`, { bits });
  add(1, `地址与掩码按位 AND，得到网络号 ${ipv4String(net)}/${prefix}。`, { bits });
  const range = prefix <= 30 ? `${ipv4String(net+1)}–${ipv4String(last-1)}` : `${ipv4String(net)}${prefix === 31 ? `–${ipv4String(last)}` : ""}`;
  const usable = prefix <= 30 ? 2 ** (32-prefix) - 2 : 2 ** (32-prefix);
  add(2, prefix <= 30 ? `广播地址 ${ipv4String(last)}，按普通子网计算可用主机地址数为 ${usable}。` :
    prefix === 31 ? "按点对点 /31 解释，两个地址都可用于链路端点。" : "/32 表示单个地址。", {
    bits, facts: [["网络前缀", `${ipv4String(net)}/${prefix}`], ["可用范围", range], ["数量", usable]],
  });
  return frames;
}

function routingLab(f) {
  if (f.mode === "link-state" || f.mode === "distance-vector") {
    const model = parseGraph(f.vertices, f.edges, false);
    if (f.mode === "link-state") return shortestPaths(model, "dijkstra", labStart(model,f.start));
    return distanceVectorLab(model);
  }
  const destination = ipv4Number(f.address);
  const raw = simTokens(f.routes);
  if (!raw.length || raw.length > 12) throw new Error("请输入 1–12 条路由。");
  const routes = raw.map(token => {
    const m = token.match(/^([\d.]+)\/(\d{1,2})@(DIRECT|[\d.]+)$/i);
    if (!m) throw new Error("路由格式示例：192.0.2.0/24@DIRECT 或 0.0.0.0/0@10.0.0.1。");
    const prefix = simInt(m[2],0,32,"前缀长度");
    const mask = prefixMask(prefix);
    const network = (ipv4Number(m[1]) & mask) >>> 0;
    return { prefix, mask, network, next: /^direct$/i.test(m[3]) ? null : ipv4Number(m[3]) };
  });
  const rows = routes.map(r => [`${ipv4String(r.network)}/${r.prefix}`, r.next === null ? "直连" : ipv4String(r.next), "—"]);
  const { frames, add } = simTrace("逐条测试目的地址与路由前缀，保留匹配的最长前缀。");
  const view = i => ({ ...simTable(["前缀","下一跳","匹配"], rows), activeRow: i });
  let best = -1;
  routes.forEach((route,i) => {
    const match = ((destination & route.mask) >>> 0) === route.network;
    rows[i][2] = match ? "是" : "否";
    if (match && (best < 0 || route.prefix > routes[best].prefix)) best = i;
    add(0, `匹配前缀 ${rows[i][0]}：${match ? "是" : "否"}。`, view(i));
  });
  if (best < 0) {
    add(2, "没有可用路由。作为中间路由器时，可用 ICMP 目的不可达报告差错。", view(-1));
    return frames;
  }
  const target = ipv4String(routes[best].next ?? destination);
  add(1, `选中 ${rows[best][0]}，本地链路的下一跳 IP 为 ${target}。`, view(best));
  add(2, `${f.arp === "hit" ? "ARP 缓存命中" : "ARP 缓存未命中，先查询下一跳的链路层地址"}。IP 目的地址保持为 ${ipv4String(destination)}。`,
    { ...view(best), facts: [["ARP 查询对象", target]] });
  return frames;
}

function distanceVectorLab(model) {
  const { vertices, edges } = model;
  const neighbors = new Map(vertices.map(v => [v, []]));
  edges.forEach(({u,v}) => { neighbors.get(u).push(v); neighbors.get(v).push(u); });
  let table = vertices.map((u,i) => vertices.map((v,j) => i === j ? 0 : neighbors.get(u).includes(v) ? 1 : 16));
  const { frames, add } = simTrace("用跳数作度量，模拟 RIP 的同步轮次。邻居交换距离向量，16 表示不可达。");
  const view = () => simTable(["路由器", ...vertices], table.map((row,i) => [vertices[i], ...row.map(d => d === 16 ? "不可达" : d)]));
  add(0, "初始状态只知道自己和直连邻居。", view());
  for (let round = 1; round < vertices.length; round++) {
    const next = table.map((row,i) => row.map((distance,j) =>
      Math.min(distance, ...neighbors.get(vertices[i]).map(v => 1 + table[vertices.indexOf(v)][j]))));
    const changes = next.reduce((n,row,i) => n + row.filter((d,j) => d !== table[i][j]).length, 0);
    table = next;
    add(1, `第 ${round} 轮接收邻居向量，更新了 ${changes} 条距离。`, view());
    if (!changes) break;
  }
  add(2, "距离向量计算结束。每个路由器只需邻居通告和本地链路度量。", view());
  return frames;
}

function transportLab(f) {
  const packet = simInt(f.bytes, 1, 1500, "每段字节数");
  const count = simInt(f.count, 2, 8, "分组数");
  const loss = simInt(f.loss, -1, count - 1, "丢失下标");
  const tcp = f.mode === "tcp";
  const isn = tcp ? simInt(f.isn, 0, 100000, "发送方初始序号") : 0;
  const rows = [];
  const { frames, add } = simTrace(tcp ? "用 TCP 示意握手、字节序号、确认和超时重传。" : "用 UDP 演示数据报的独立投递。");
  const view = () => simTable(["发送者","接收者","报文 / 事件"], rows);
  const event = (line, from, to, message) => {
    rows.push([from,to,message]);
    add(line, message, view());
  };
  if (tcp) {
    event(0,"客户端","服务端",`SYN，seq=${isn}`);
    event(0,"服务端","客户端",`SYN + ACK，seq=100，ack=${isn+1}`);
    event(0,"客户端","服务端","ACK，确认服务端下一序号 101。");
  }
  for (let i = 0; i < count; i++) {
    const seq = isn + 1 + i * packet;
    event(1,"发送端","接收端",tcp ? `发送第 ${i} 段，seq=${seq}，${packet} 字节。` : `发送 UDP 数据报 ${i}，${packet} 字节。`);
    if (i === loss) {
      event(2,"链路","—",`第 ${i} 个分组丢失。`);
      if (!tcp) continue;
      event(2,"发送端","接收端",`等待确认超时，重传 seq=${seq}。`);
    }
    if (tcp) event(1,"接收端","发送端",`累计确认 ACK=${seq+packet}，期望下一字节。`);
    else event(1,"接收端","应用",`投递数据报 ${i}。`);
  }
  if (tcp) {
    const finish = isn + 1 + count * packet;
    event(3,"客户端","服务端",`FIN，seq=${finish}，请求关闭发送方向。`);
    event(3,"服务端","客户端",`ACK=${finish+1}，确认客户端 FIN。`);
    event(3,"服务端","客户端","FIN，seq=101，服务端也结束发送。");
    event(3,"客户端","服务端","ACK=102，确认服务端 FIN。");
  }
  add(3, tcp ? `发送结束，确认 ${count * packet} 个数据字节。`
    : `接收端投递 ${count - Number(loss >= 0)} 个 UDP 数据报。`, view());
  return frames;
}

function congestionLab(f) {
  let cwnd = simInt(f.cwnd, 1, 64, "初始 cwnd");
  let threshold = simInt(f.threshold, 2, 256, "初始 ssthresh");
  const rwnd = simInt(f.rwnd, 1, 10000, "rwnd");
  const events = simTokens(f.events.toUpperCase());
  if (!events.length || events.length > 18 || events.some(e => !/^[ADT]$/.test(e))) throw new Error("用 A 表示一轮确认，D 表示三个重复 ACK，T 表示超时。");
  let recovery = false;
  const rows = [];
  const { frames, add } = simTrace("以 MSS 为单位，按每轮事件更新拥塞窗口。实际可发送的上限还受接收窗口约束。");
  const view = () => ({ ...simTable(["轮","事件","轮前 cwnd","轮后 cwnd","ssthresh","发送上限","状态"], rows),
    facts: [["cwnd", cwnd], ["rwnd", rwnd], ["发送上限", Math.min(cwnd,rwnd)]] });
  events.forEach((event,i) => {
    const before = cwnd;
    let phase;
    let line;
    if (event === "T" || event === "D") {
      threshold = Math.max(2, Math.floor(Math.min(before,rwnd) / 2));
      recovery = event === "D" && f.mode === "reno";
      cwnd = recovery ? threshold + 3 : 1;
      phase = recovery ? "快速重传 / 恢复" : "回到慢启动";
      line = 2;
    } else if (recovery) {
      cwnd = threshold;
      recovery = false;
      phase = "退出快恢复";
      line = 2;
    } else if (cwnd < threshold) {
      cwnd = Math.min(cwnd + Math.min(cwnd,rwnd), threshold);
      phase = "慢启动";
      line = 0;
    } else {
      cwnd++;
      phase = "拥塞避免";
      line = 1;
    }
    rows.push([i+1,event,before,cwnd,threshold,Math.min(cwnd,rwnd),phase]);
    add(line, `第 ${i+1} 轮 ${event}，${phase}。cwnd 从 ${before} 变为 ${cwnd} MSS。`, { ...view(), activeRow: i });
  });
  add(3, `最终 cwnd = ${cwnd} MSS，ssthresh = ${threshold} MSS。`, view());
  return frames;
}

function dnsHttpLab(f) {
  const domain = f.domain.trim().toLowerCase();
  if (!/^(?:[a-z0-9]+(?:-[a-z0-9]+)*\.){1,5}[a-z]{2,24}$/.test(domain)) throw new Error("请输入类似 www.example.org 的域名。");
  const rtt = simInt(f.rtt, 1, 2000, "往返时延");
  const objects = simInt(f.objects, 1, 8, "HTTP 对象数");
  const timeline = [];
  let time = 0;
  const { frames, add } = simTrace("按等 RTT 模型模拟 DNS 和 HTTP/1.1，所有对象在同一主机。");
  function stage(line, lane, label, message, cost, tone) {
    if (cost) timeline.push({ lane, start: time, end: time + cost, label, tone });
    time += cost;
    add(line, message, { timeline, facts: [["累计 ms", time]] });
  }
  if (f.cache === "miss") {
    for (const server of ["根","顶级域","权威"]) stage(0,"DNS",server,`递归解析器查询${server}服务器。`,rtt,"blue");
  } else stage(0,"DNS","缓存",`${domain} 的 DNS 缓存命中。`,0,"blue");
  for (let i = 1; i <= objects; i++) {
    if (i === 1 || f.connection === "close") stage(1,"TCP","握手",`为对象 ${i} 建立 TCP 连接。`,rtt,"neutral");
    stage(2,"HTTP",`对象 ${i}`,`发送对象 ${i} 的请求并接收响应。`,rtt,"green");
  }
  add(3, `在本模型中完成 ${objects} 个对象耗时 ${time} ms。`, { timeline });
  return frames;
}

function applicationLab(f) {
  const name = f.name.trim();
  if (!/^[A-Za-z0-9_.-]{1,28}$/.test(name)) throw new Error("请输入 1–28 个字母、数字、点、下划线或连字符。");
  const size = simInt(f.bytes, 1, 1000000, "数据字节数");
  const { frames, add } = simTrace("观察虚拟端点之间的协议消息顺序。");
  const rows = [];
  const view = () => simTable(["发出方","到达方","通道","动作"], rows);
  function event(line, from, to, pipe, text) {
    rows.push([from,to,pipe,text]);
    add(line,text,view());
  }
  if (f.mode === "active" || f.mode === "passive") {
    event(0,"客户端","服务器","控制","建立控制连接，命令和响应走控制通道。");
    const passive = f.mode === "passive";
    event(1,"客户端","服务器","控制",passive ? "请求被动模式，由服务端告知数据端口。" : "请求主动模式，由客户端告知数据端口。");
    event(1,passive ? "客户端" : "服务器",passive ? "服务器" : "客户端","数据","建立独立的数据连接。");
    event(2,"服务器","客户端","数据",`传送 ${name}（${size} 字节）。`);
  } else {
    event(0,"发件端","发送邮件服务器","SMTP","提交邮件及信封信息。");
    event(1,"发送邮件服务器","接收邮件服务器","SMTP",`将 ${name}（${size} 字节）投递至收件方邮件服务器。`);
    event(2,"收件端","接收邮件服务器",f.mode === "imap" ? "IMAP" : "POP3",f.mode === "imap" ? "同步邮件列表与读取状态，再读取邮件。" : "列出邮件并下载指定邮件。");
  }
  add(3, `${name} 处理完成，应用数据 ${size} 字节。`, view());
  return frames;
}
