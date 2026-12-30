# 结构实验室 408

计算机考研 408 复习网站，覆盖数据结构、计算机组成原理、操作系统和计算机网络。可以按考点复习，用自定义数据逐步推演，再做题、订正错题和限时模考。

**[直接打开 · 腾讯云访客版](https://mcp.edgeone.site/share/bv70zeqyeSE3IodlLQWI1)** · 免注册，可将这个网址分享给同学。刷新页面会清空当次答题记录。

[GitHub Pages 正式版](https://telling890.github.io/structure-lab/) · [注册、登录或找回密码](https://telling890.github.io/structure-lab/login/)

## 复习、刷题和模考

| 功能 | 可以做什么 |
| --- | --- |
| [四科考点](https://telling890.github.io/structure-lab/#review) | 按科目或关键词查找 40 个考点，查看解题步骤、常见失分点和参考视频，再跳到对应实验或题组。 |
| [专题练习](https://telling890.github.io/structure-lab/#practice) | 84 道单选题、32 道计算题和 16 道综合题，另有 14 道随考点阅读的原课程自测题。提交后可以看解析，并从[错题模式](https://telling890.github.io/structure-lab/#practice?mode=wrong)重做。 |
| [整套模拟卷](https://telling890.github.io/structure-lab/#mock) | 两套原创卷，每套 40 道单选、7 道综合题，满分 150 分，默认限时 180 分钟。支持标记、跳题和交卷看解析。 |
| [数据结构视频目录](https://telling890.github.io/structure-lab/#collection) | 收录 B 站「蓝不过海呀」合集的 69 个分集，提供原视频和对应实验入口。原理与代码分集可以共用同一个实验。 |

选择题、数值和序列答案自动判分，书写题按评分点自评。正式版支持本地保存和刷新续答。邮箱验证后，可在不同设备上同步实验进度、练习、错题和模考记录。账号内的对应记录为空时，可以在账号页导入正式版保存在当前浏览器里的访客记录。

## 可视化实验

69 个实验包括数据结构 39 个，以及组成原理、操作系统、计算机网络各 10 个。实验可以自定义输入，支持播放、单步、回退和拖动进度条。

| 科目 | 实验示例 |
| --- | --- |
| 数据结构 | [快速排序](https://telling890.github.io/structure-lab/#quick-sort) · [哈夫曼树与编码](https://telling890.github.io/structure-lab/#huffman) |
| 计算机组成原理 | [Cache 映射与平均访问时间](https://telling890.github.io/structure-lab/#co-cache) · [五级流水线](https://telling890.github.io/structure-lab/#co-pipeline) |
| 操作系统 | [CPU 调度](https://telling890.github.io/structure-lab/#os-scheduling) · [页面置换](https://telling890.github.io/structure-lab/#os-page) |
| 计算机网络 | [IPv4 子网与 CIDR](https://telling890.github.io/structure-lab/#net-cidr) · [TCP 序号与重传](https://telling890.github.io/structure-lab/#net-transport) |

想试一次单步推演，可以在快速排序实验中输入 `8 3 5 3 -2`，观察基准选取、分区和递归。排序实验接受 2–10 个整数，允许重复值。基数排序的输入范围是 −999 到 999，其余排序是 −99 到 99。

## 本地运行

项目使用原生 HTML、CSS 和 JavaScript，无需构建。安装 Git 和 Python 3 后，在终端运行以下命令。

```sh
git clone https://github.com/telling890/structure-lab.git
cd structure-lab
python -m http.server 8736
```

启动后打开 [http://localhost:8736/](http://localhost:8736/)。GitHub Pages 从 `main` 分支的仓库根目录发布。

## 代码与课程数据

| 文件 | 用途 |
| --- | --- |
| [`index.html`](index.html)、[`app.js`](app.js) | 学习入口、页面导航和实验播放控制。 |
| [`curriculum.js`](curriculum.js)、[`extra-lessons.js`](extra-lessons.js)、[`system-lessons.js`](system-lessons.js) | 四科实验的注册、输入参数和教学说明。 |
| [`review-data.js`](review-data.js)、[`review.js`](review.js)、[`collection.js`](collection.js) | 课程数据、考点页面和视频到实验的映射。 |
| [`quiz.js`](quiz.js)、[`mock.js`](mock.js)、[`assessment.js`](assessment.js) | 专题练习、模考和判分逻辑。 |
| [`login/index.html`](login/index.html)、[`account.js`](account.js)、[`study-storage.js`](study-storage.js) | 登录页面、账号验证和学习记录同步。 |

考点、题库和学习指引来自 [tells-408](https://github.com/telling890/tells-408)。如果两个仓库克隆到了同一个父目录，在当前仓库运行 `python tools/sync-408.py ../tells-408`，即可根据 `tells-408` 当前提交重新生成 [`review-data.js`](review-data.js) 和[课程数据许可证](licenses/tells-408.txt)。

<details>
<summary>配置自己的账号服务</summary>

1. 在 Firebase Authentication 中启用电子邮件与密码登录，将站点域名加入授权域名，并创建默认 Firestore 数据库。
2. 将 Web 应用配置写入 [`firebase-config.js`](firebase-config.js)。Web 配置可以随网页发布。账号密码、管理令牌和服务账号密钥应保存在仓库之外。
3. 通过 `firebase deploy --only firestore --project <项目 ID>` 发布 [`firestore.rules`](firestore.rules) 和 [`firestore.indexes.json`](firestore.indexes.json)，按账号隔离学习记录。

本地测试可用 `firebase emulators:start --project demo-study408 --only auth,firestore`。在本地测试副本的 Web 配置中使用 `demo-study408` 项目 ID，并在站点配置中加入 `emulator: true`。

</details>
