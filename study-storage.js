"use strict";

const studyKeys = {
  "structure-lab-progress": "实验进度",
  "tells-408-practice-v1": "做题与错题",
  "tells-408-mocks-v1": "模拟卷",
};

const studyStorage = (() => {
  let profile = null;
  const temporary = new Map();
  const empty = { revision: 0, payload: null, dirty: false };
  const localKey = (key, owner) => owner ? `408-profile:${owner}:${key}` : key;
  const changed = key => window.dispatchEvent(new CustomEvent("studychange", { detail: key }));

  function readLocal(key) {
    if (temporary.has(key)) return temporary.get(key);
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function writeLocal(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
      temporary.delete(key);
    } catch {
      temporary.set(key, value);
    }
  }

  function record(key, owner = profile) {
    try {
      const saved = JSON.parse(readLocal(localKey(key, owner)) || "null");
      if (Number.isSafeInteger(saved?.revision) && saved.revision >= 0 &&
          (saved.payload === null || typeof saved.payload === "string")) return saved;
    } catch { /* A damaged cache can be restored from the account. */ }
    return empty;
  }

  function saveRecord(key, update, owner = profile, notify = false) {
    const before = record(key, owner);
    writeLocal(localKey(key, owner), JSON.stringify(update));
    if (notify && owner === profile && before.payload !== update.payload) changed(key);
  }

  function write(key, value) {
    const payload = JSON.stringify(value);
    if (!profile) {
      writeLocal(key, payload);
      return;
    }
    const previous = record(key);
    if (previous.payload === payload) return;
    saveRecord(key, { ...previous, payload, dirty: true });
    window.dispatchEvent(new Event("studydirty"));
  }

  window.addEventListener("storage", event => {
    for (const key of Object.keys(studyKeys)) {
      if (event.key !== localKey(key, profile)) continue;
      if (!profile) { changed(key); continue; }
      let before;
      try { before = JSON.parse(event.oldValue || "null"); } catch { before = null; }
      if (before?.payload !== record(key).payload) changed(key);
    }
  });

  return {
    get profile() { return profile; },
    switchProfile(owner) {
      if (owner === profile) return;
      profile = owner;
      changed(null);
    },
    read: key => profile ? record(key).payload : readLocal(key),
    guest: key => readLocal(key),
    write, record, saveRecord, changed,
  };
})();
