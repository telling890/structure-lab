# 408 复习与结构实验室

同一网页包含 [408 四科复习](https://telling890.github.io/structure-lab/#review)、[四科做题](https://telling890.github.io/structure-lab/#practice)、[完整模拟卷](https://telling890.github.io/structure-lab/#mock)和 69 个互动实验。tells-408 的 40 个考点各有推演步骤、易错点和视频指引。

题库共有 84 道选择题、32 道计算题、16 道综合题，另有 14 道原自测题。两套原创模拟卷各有 40 道选择题和 7 道综合题，满分 150，默认限时 180 分钟。作答过程中可跳题、标记及刷新续答。提交后显示解析，数值和序列自动判分，书写部分按评分点自评。答卷和错题保存在当前浏览器。

[数据结构合集目录](https://telling890.github.io/structure-lab/#collection) 收录蓝不过海呀公开目录中的 69 个分集，原理与代码分集可以共用一个实验。

打开 `index.html` 即可学习。也可以在仓库根目录运行 `python -m http.server 8736`，访问 `http://localhost:8736`。

排序实验支持自定义 2–10 个整数，允许重复值。基数排序支持 −999 到 999，其余排序支持 −99 到 99。使用播放、单步和进度条查看数据状态、伪代码和操作计数。

408 复习页使用 [tells-408](https://github.com/telling890/tells-408) 的公开课程内容。考点与实验均可在原 Pages 地址打开。

同步课程数据时，在本仓库运行 `python tools/sync-408.py <tells-408 本地仓库路径>`。脚本从该仓库当前提交的课程种子、考点指引和题库生成静态数据及许可证副本。

本项目为静态网站。GitHub Pages 可以从 `main` 分支的根目录发布。对应的参考视频原页链接收录在各章课程笔记中。
