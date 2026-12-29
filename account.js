"use strict";

(() => {
  const field = id => document.getElementById("account-" + id);
  const page = field("page");
  const accountLink = field("button");
  const sections = Object.keys(studyKeys);
  const empty = { revision: 0, payload: null };
  let client;
  let initialization;
  let session;
  let working = false;
  let flushTimer;
  let mode = "login";
  const views = {
    login: ["登录学习账号", "用邮箱继续你的 408 复习。", "登录"],
    register: ["注册学习账号", "使用可收信的邮箱，密码至少 8 个字符。", "注册"],
    reset: ["找回密码", "输入注册时使用的邮箱。", "发送重置邮件"],
  };
  const messages = {
    "auth/email-already-in-use": "此邮箱无法注册。已经注册的账号可尝试登录或找回密码。",
    "auth/invalid-credential": "邮箱或密码不正确。",
    "auth/user-not-found": "邮箱或密码不正确。",
    "auth/wrong-password": "邮箱或密码不正确。",
    "auth/invalid-email": "请填写有效的邮箱地址。",
    "auth/weak-password": "密码不符合要求，请使用至少 8 个字符。",
    "auth/password-does-not-meet-requirements": "密码不符合账号要求，请使用更强的密码。",
    "auth/too-many-requests": "尝试次数过多，请稍后重试。",
    "auth/network-request-failed": "连接账号服务失败，请检查网络后重试。",
    "auth/operation-not-allowed": "邮箱登录尚未在账号服务中启用。",
  };

  function tell(text) {
    if (page) field("message").textContent = text;
  }

  function syncIndicator() {
    const user = client?.auth.currentUser;
    if (!user?.emailVerified) return;
    const conflict = session && [...session.conflicts.keys()][0];
    const offline = !session || session.errors.size > 0;
    const pending = sections.some(key => studyStorage.record(key).dirty);
    const status = conflict ? "有记录需要你确认" : offline ? "云端连接中断，记录暂存在本机" :
      session.ready.size !== sections.length ? "正在读取学习记录…" : pending ? "正在同步学习记录…" : "已同步";
    if (accountLink) {
      accountLink.title = status;
      accountLink.toggleAttribute("data-attention", Boolean(conflict || offline));
    }
    if (!page) return;
    field("conflict").hidden = !conflict;
    field("conflict-name").textContent = conflict ? studyKeys[conflict] : "";
    field("sync-state").textContent = status;
    field("import").hidden = !session || session.ready.size !== sections.length ||
      !sections.some(key => studyStorage.record(key).payload === null && studyStorage.guest(key));
    field("retry").hidden = !offline && !pending;
  }

  function renderAccount() {
    const user = client?.auth.currentUser;
    if (accountLink) {
      accountLink.setAttribute("aria-label", user ? "我的账号" : "登录账号");
      field("label").textContent = user ? "账号" : "登录";
      accountLink.title = user && !user.emailVerified ? "验证邮箱以同步学习记录" : "";
      accountLink.toggleAttribute("data-attention", Boolean(user && !user.emailVerified));
    }
    if (page) {
      const [title, description] = user
        ? ["我的学习账号", "管理邮箱验证和学习记录。"]
        : views[mode];
      field("title").textContent = title;
      field("description").textContent = description;
      document.title = `${title} · 408 结构实验室`;
      field("form").hidden = !client || Boolean(user);
      field("signed-in").hidden = !user;
      field("email-display").textContent = user?.email || "";
      field("verify").hidden = !user || user.emailVerified;
      field("sync").hidden = !user?.emailVerified;
    }
    syncIndicator();
  }

  function showPassword(visible) {
    field("password").type = visible ? "text" : "password";
    field("password-toggle").textContent = visible ? "隐藏密码" : "显示密码";
    field("password-toggle").setAttribute("aria-pressed", String(visible));
  }

  function showMode(next) {
    mode = next;
    field("submit").textContent = views[mode][2];
    field("password-row").hidden = mode === "reset";
    field("password").required = mode !== "reset";
    field("password").minLength = mode === "register" ? 8 : 1;
    field("password").autocomplete = mode === "register" ? "new-password" : "current-password";
    field("password").value = "";
    showPassword(false);
    for (const button of page.querySelectorAll("[data-account-mode]")) {
      button.hidden = button.dataset.accountMode === mode;
    }
    renderAccount();
    tell("");
  }

  function receive(current, key, remote) {
    if (session !== current || current.writing.has(key)) return;
    const local = studyStorage.record(key, current.uid);
    if (remote.revision < local.revision) return;
    if (local.dirty && remote.payload !== local.payload && remote.revision !== local.revision) {
      current.conflicts.set(key, remote);
      return;
    }
    current.conflicts.delete(key);
    if (!local.dirty || remote.payload === local.payload) {
      studyStorage.saveRecord(key, { ...remote, dirty: false }, current.uid, true);
    }
  }

  function watch(current) {
    for (const key of sections) {
      current.stop.get(key)?.();
      const ref = client.db.doc(client.database, "students", current.uid, "study", key);
      current.refs.set(key, ref);
      current.stop.set(key, client.db.onSnapshot(ref, { includeMetadataChanges: true }, snapshot => {
        if (session !== current || snapshot.metadata.fromCache || snapshot.metadata.hasPendingWrites) return;
        current.ready.add(key);
        current.errors.delete(key);
        const data = snapshot.exists() ? snapshot.data() : empty;
        current.server.set(key, data);
        receive(current, key, data);
        queueFlush();
        syncIndicator();
      }, () => {
        if (session !== current) return;
        current.errors.add(key);
        syncIndicator();
      }));
    }
  }

  async function flushKey(current, key) {
    const local = studyStorage.record(key, current.uid);
    if (!current.ready.has(key) || !local.dirty || current.conflicts.has(key) || current.writing.has(key)) return;
    current.writing.add(key);
    const ref = current.refs.get(key);
    try {
      const result = await client.db.runTransaction(client.database, async transaction => {
        const snapshot = await transaction.get(ref);
        const remote = snapshot.exists() ? snapshot.data() : empty;
        if (remote.payload === local.payload) return { remote, saved: true };
        if (remote.revision !== local.revision) return { remote, saved: false };
        const update = { revision: remote.revision + 1, payload: local.payload };
        transaction.set(ref, update);
        return { remote: update, saved: true };
      });
      const latest = studyStorage.record(key, current.uid);
      if (result.saved && latest.revision <= result.remote.revision) {
        studyStorage.saveRecord(key, {
          revision: result.remote.revision, payload: latest.payload, dirty: latest.payload !== local.payload,
        }, current.uid);
      }
      if (session !== current) return;
      const observed = current.server.get(key);
      const remote = observed?.revision > result.remote.revision ? observed : result.remote;
      current.server.set(key, remote);
      current.writing.delete(key);
      current.errors.delete(key);
      receive(current, key, remote);
      if (studyStorage.record(key).dirty && !current.conflicts.has(key)) queueFlush();
    } catch {
      if (session === current) current.errors.add(key);
    } finally {
      current.writing.delete(key);
      syncIndicator();
    }
  }

  function queueFlush() {
    if (!session) return;
    const current = session;
    clearTimeout(flushTimer);
    flushTimer = setTimeout(() => {
      if (session === current) sections.forEach(key => flushKey(current, key));
    }, 700);
  }

  function useAccount(user) {
    studyStorage.switchProfile(user?.uid || null);
    if (!user?.emailVerified || session?.uid !== user.uid) {
      clearTimeout(flushTimer);
      session?.stop.forEach(stop => stop());
      session = null;
      if (user?.emailVerified) {
        session = { uid: user.uid, refs: new Map(), stop: new Map(), server: new Map(),
          ready: new Set(), errors: new Set(), writing: new Set(), conflicts: new Map() };
        watch(session);
      }
    }
    renderAccount();
  }

  function connectAccount() {
    if (!studyFirebaseConfig?.projectId) {
      tell("账号服务尚未配置。当前可以用访客身份继续学习。");
      return;
    }
    if (initialization) return initialization;
    if (page) field("reconnect").hidden = true;
    tell("正在连接账号服务…");
    const origin = "https://www.gstatic.com/firebasejs/12.7.0/";
    initialization = Promise.all(["app", "auth", "firestore"].map(
      name => import(origin + `firebase-${name}.js`),
    )).then(async ([firebase, authTools, db]) => {
      const { emulator, ...config } = studyFirebaseConfig;
      const app = firebase.initializeApp(config);
      const auth = authTools.getAuth(app);
      const database = db.getFirestore(app);
      if (emulator && ["localhost", "127.0.0.1"].includes(location.hostname) &&
          config.projectId.startsWith("demo-")) {
        authTools.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
        db.connectFirestoreEmulator(database, "127.0.0.1", 8080);
      }
      client = { auth, authTools, database, db };
      authTools.onAuthStateChanged(auth, useAccount);
      await auth.authStateReady();
      renderAccount();
      tell("");
    }).catch(() => {
      initialization = null;
      client = null;
      renderAccount();
      tell("暂时无法连接账号服务。你可以重新连接，或返回访客学习。");
      if (page) field("reconnect").hidden = false;
    });
    return initialization;
  }

  async function perform(action) {
    if (!client || working) return;
    working = true;
    tell("");
    const buttons = [...page.querySelectorAll("button")];
    buttons.forEach(button => { button.disabled = true; });
    try { await action(client.auth, client.authTools); }
    catch (error) { tell(messages[error.code] || "操作未完成，请稍后重试。"); }
    finally {
      working = false;
      buttons.forEach(button => { button.disabled = false; });
    }
  }

  function updateAccountLink() {
    const destination = new URL("login/", document.baseURI);
    if (location.hash) destination.searchParams.set("from", location.hash);
    accountLink.href = destination.href;
  }

  function setupAccountPage() {
    const returnUrl = new URL("../", document.baseURI);
    const anchor = new URLSearchParams(location.search).get("from") || "";
    returnUrl.hash = /^#[\w-]+(?:\?[^#\r\n]*)?$/.test(anchor) ? anchor : "#review";
    field("back").href = returnUrl.href;
    field("continue").href = returnUrl.href;
    field("reconnect").addEventListener("click", connectAccount);
    field("password-toggle").addEventListener("click", () => {
      showPassword(field("password").type === "password");
    });
    for (const button of page.querySelectorAll("[data-account-mode]")) {
      button.addEventListener("click", () => {
        showMode(button.dataset.accountMode);
        field("email").focus();
      });
    }
    field("form").addEventListener("submit", event => {
      event.preventDefault();
      const email = field("email").value.trim();
      const password = field("password").value;
      field("password").value = "";
      showPassword(false);
      perform(async (auth, tools) => {
        if (mode === "reset") {
          try { await tools.sendPasswordResetEmail(auth, email); }
          catch (error) { if (error.code !== "auth/user-not-found") throw error; }
          tell("如果该邮箱已注册，将收到密码重置邮件。");
        } else if (mode === "register") {
          const { user } = await tools.createUserWithEmailAndPassword(auth, email, password);
          await tools.sendEmailVerification(user);
          tell("已注册，验证邮件已发送。");
        } else {
          await tools.signInWithEmailAndPassword(auth, email, password);
          tell("已登录。");
        }
      });
    });
    field("send").addEventListener("click", () => perform(async (auth, tools) => {
      await tools.sendEmailVerification(auth.currentUser);
      tell("已发送验证邮件。");
    }));
    field("verify-status").addEventListener("click", () => perform(async (auth, tools) => {
      const user = auth.currentUser;
      await tools.reload(user);
      if (user.emailVerified) await tools.getIdToken(user, true);
      if (auth.currentUser !== user) return;
      useAccount(user);
      tell(user.emailVerified ? "邮箱已验证。" : "邮箱尚未验证，请在邮件链接打开的页面确认。");
    }));
    field("logout").addEventListener("click", () => perform(async (auth, tools) => {
      await tools.signOut(auth);
      showMode("login");
      field("email").value = "";
      tell("已退出账号。");
    }));
    field("retry").addEventListener("click", () => {
      if (!session) return;
      watch(session);
      queueFlush();
    });
    field("import").addEventListener("click", () => {
      if (!session || session.ready.size !== sections.length) return;
      for (const key of sections) {
        const source = studyStorage.guest(key);
        if (studyStorage.record(key).payload !== null || !source) continue;
        try {
          studyStorage.write(key, JSON.parse(source));
          studyStorage.changed(key);
        } catch { /* Skip invalid guest records. */ }
      }
      syncIndicator();
    });
    for (const button of page.querySelectorAll("[data-account-resolve]")) {
      button.addEventListener("click", () => {
        const entry = session && [...session.conflicts.entries()][0];
        if (!entry) return;
        const [key, remote] = entry;
        session.conflicts.delete(key);
        if (button.dataset.accountResolve === "cloud") {
          studyStorage.saveRecord(key, { ...remote, dirty: false }, session.uid, true);
        } else {
          studyStorage.saveRecord(key, { ...studyStorage.record(key), revision: remote.revision }, session.uid);
          queueFlush();
        }
        syncIndicator();
      });
    }
    showMode("login");
  }

  window.addEventListener("studydirty", () => { queueFlush(); syncIndicator(); });
  window.addEventListener("online", queueFlush);
  if (accountLink) {
    updateAccountLink();
    window.addEventListener("hashchange", updateAccountLink);
  }
  if (page) setupAccountPage();
  if (page || studyFirebaseConfig?.projectId) connectAccount();
})();
