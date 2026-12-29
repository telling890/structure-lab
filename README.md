# 结构实验室 408

计算机 408 考研复习网站。[打开学习系统](https://telling890.github.io/structure-lab/) · [腾讯云访客版](https://mcp.edgeone.site/share/bv70zeqyeSE3IodlLQWI1)

同一网页包含 [408 四科复习](https://telling890.github.io/structure-lab/#review)、[四科做题](https://telling890.github.io/structure-lab/#practice)、[完整模拟卷](https://telling890.github.io/structure-lab/#mock)和 69 个互动实验。tells-408 的 40 个考点各有推演步骤、易错点和视频指引。

题库共有 84 道选择题、32 道计算题、16 道综合题，另有 14 道原自测题。两套原创模拟卷各有 40 道选择题和 7 道综合题，满分 150，默认限时 180 分钟。作答过程中可跳题、标记及刷新续答。提交后显示解析，数值和序列自动判分，书写部分按评分点自评。

可直接访客学习，也可从右上角进入[独立登录页](https://telling890.github.io/structure-lab/login/)注册或登录。邮箱验证后，同账号跨设备同步实验进度、练习、错题和模拟卷。账号中的对应记录为空时，可在账号页导入当前设备的访客记录。两台设备同时改动同一类记录时，账号页会展示选择，未同步的记录暂存在各自浏览器。

[数据结构合集目录](https://telling890.github.io/structure-lab/#collection) 收录蓝不过海呀公开目录中的 69 个分集，原理与代码分集可以共用一个实验。

打开 `index.html` 即可学习。也可以在仓库根目录运行 `python -m http.server 8736`，访问 `http://localhost:8736`。

排序实验支持自定义 2–10 个整数，允许重复值。基数排序支持 −999 到 999，其余排序支持 −99 到 99。使用播放、单步和进度条查看数据状态、伪代码和操作计数。

408 复习页使用 [tells-408](https://github.com/telling890/tells-408) 的公开课程内容。考点与实验均可在原 Pages 地址打开。

同步课程数据时，在本仓库运行 `python tools/sync-408.py <tells-408 本地仓库路径>`。脚本从该仓库当前提交的课程种子、考点指引和题库生成静态数据及许可证副本。

本项目为静态网站。GitHub Pages 可以从 `main` 分支的根目录发布。对应的参考视频原页链接收录在各章课程笔记中。

## 账号服务

GitHub Pages 提供网页文件。Firebase Authentication 提供邮箱注册、验证与找回密码，Cloud Firestore 存放按账号隔离的学习记录。

更换 Firebase 项目时，先在 Authentication 启用电子邮件与密码，创建默认 Firestore 数据库并发布 `firestore.rules`，再把 Web 应用配置写入 `firebase-config.js`。有 CLI 权限时可用 `firebase deploy --only firestore --project <项目 ID>` 发布规则及索引配置。Web 配置可以随网页发布，账号密码、管理令牌和服务账号密钥禁止写入仓库。

本地测试可通过 `firebase emulators:start --project demo-study408 --only auth,firestore` 启动模拟器。在本地测试副本中使用以 `demo-` 开头的项目 ID，并在配置中加入 `emulator: true`。
