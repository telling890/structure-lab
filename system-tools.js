"use strict";

function simTokens(value) {
  return value.trim().split(/[\s,，、;；]+/).filter(Boolean);
}

function simInt(value, min, max, label = "输入") {
  const text = String(value).trim();
  const number = Number(text);
  if (!/^-?\d+$/.test(text) || !Number.isSafeInteger(number) || number < min || number > max) {
    throw new Error(`${label}须为 ${min} 到 ${max} 的整数。`);
  }
  return number;
}

function simNums(text, min, max, count = 16, allowEmpty = false) {
  const parts = simTokens(text);
  if (parts.length > count || (!allowEmpty && !parts.length)) throw new Error(`请输入${allowEmpty ? "最多" : " 1–"}${count} 个整数。`);
  return parts.map(value => simInt(value, min, max));
}

function simRecords(text, parts, limit, label) {
  const rows = simTokens(text);
  if (!rows.length || rows.length > limit) throw new Error(`请输入 1–${limit} 条${label}。`);
  return rows.map(row => {
    const fields = row.split(":");
    if (fields.length !== parts || fields.some(field => !field)) throw new Error(`${label}格式有误：${row}。`);
    return fields;
  });
}

function simTrace(intro, view = {}) {
  const frames = [initial(view, intro)];
  return {
    frames,
    add(line, message, state = {}) { frames.push(frame(state, line, message)); },
  };
}

const simTable = (columns, rows) => ({ matrix: { columns, rows } });
const simRound = value => Number(value.toFixed(3));
const simBits = (x, width) => ((x % (2 ** width) + 2 ** width) % (2 ** width)).toString(2).padStart(width, "0");
const simHex = number => "0x" + number.toString(16).toUpperCase();

function simAddresses(text, count = 16) {
  const parts = simTokens(text);
  if (!parts.length || parts.length > count || parts.some(value => !/^(?:\d+|0x[0-9a-f]+)$/i.test(value) || Number(value) > 65535)) {
    throw new Error(`请输入 1–${count} 个 0 到 65535 的十进制或 0x 十六进制地址。`);
  }
  return parts.map(Number);
}

function systemPractice(subject, id, name, summary, fields, code, run, notes, complexity = {}) {
  const entry = practice(id, name, subject, summary, fields, code, run, notes, complexity);
  entry.icon = subject === "计算机网络" ? "graph" : subject === "操作系统" ? "layout" : "array";
  return entry;
}
