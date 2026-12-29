"use strict";

const labInput = (id, label, value) => ({ id, label, value });
const labMode = (label, options, id = "mode") => ({ id, label, options });
const numberList = value => labInput("values", "结点 / 数据", value);
const treeInput = labInput("tree", "层序槽位（# 为空）", "A B C D E # F");
const graphVertices = labInput("vertices", "顶点", "A B C D E");
const weightedEdges = labInput("edges", "边与权值", "A-B:4 A-C:2 B-C:1 B-D:5 C-D:8 C-E:10 D-E:2");
const dagEdges = labInput("edges", "有向边与工期", "A>B:3 A>C:2 B>D:2 C>D:4 C>E:5 D>E:1");
const graphStart = labInput("start", "起点", "A");
const labGraph = (form, directed) => parseGraph(form.vertices, form.edges, directed);
function labStart(model, value) {
  const start = value.trim().toUpperCase();
  if (!model.vertices.includes(start)) throw new Error("起点必须是已输入的顶点。");
  return start;
}
function labNumber(value, min = -99, max = 99) {
  if (!/^-?\d+$/.test(value.trim()) || Number(value) < min || Number(value) > max) throw new Error(`应输入 ${min} 到 ${max} 之间的整数。`);
  return Number(value);
}

function practice(id, name, group, summary, fields, code, run, notes, complexity = {}) {
  return { id, name, group, icon: group === "图算法" ? "graph" : "branch", summary, note: notes, complexity, lab: { fields, code, run } };
}

const newPractices = [
  practice("linked-edit", "链表的建立与编辑", "线性结构", "观察头插、尾插和重接 next 链。",
    [labMode("操作", [["head","头插建表"],["tail","尾插建表"],["insert","按下标插入"],["remove","按下标删除"]]),
      numberList("18 32 41 56"), labInput("index", "下标", "2"), labInput("value", "插入值", "25")],
    ["walk from head to the predecessor", "attach a node and reconnect next", "bypass the removed node", "return head"],
    f => linkedStudy(labIntegers(f.values), f.mode, ["insert","remove"].includes(f.mode) ? labNumber(f.index,0,12) : 0, f.mode === "insert" ? labNumber(f.value) : 0),
    ["连续头插会反转输入次序；尾插保留输入次序。数字下标用于显示位置，链表仍需沿指针定位。"], { 定位: "O(n)", 已知前驱后改链: "O(1)" }),
  practice("list-links", "双向与循环链表", "线性结构", "核对 prev、next 以及表尾回到表头的方式。",
    [labMode("结构", [["double","双向"],["singly-circular","单向循环"],["double-circular","双向循环"]]), numberList("14 27 38 56")],
    ["choose links according to list type", "record links for each index"],
    f => listLinks(labIntegers(f.values), f.mode), ["表中记的是指针指向的下标，元素值可以重复。循环表的遍历终止条件需要识别回到起点。"]),
  practice("tree-properties", "树与完全二叉树", "树与图", "从层序槽位读出父子、深度以及完全性。",
    [treeInput], ["read level-order slots", "inspect node properties", "test whether occupied slots form a prefix"],
    f => treeStudy(readLabTree(f.tree),"properties"), ["本实验以根的深度为 0。完全二叉树的顺序存储下标必须从 0 开始连续。"]),
  practice("tree-storage", "二叉树的存储", "树与图", "同一棵树同时写为下标表和左右指针表。",
    [treeInput], ["assign root index 0", "record index and children", "return storage table"],
    f => treeStudy(readLabTree(f.tree),"storage"), ["下标为 i 的结点，其左右孩子下标为 2i+1 和 2i+2。链式存储可直接省去空槽。"]),
  practice("threaded-tree", "线索二叉树", "树与图", "选择遍历次序，把空链补成前驱或后继线索。",
    [treeInput, labMode("线索次序", [["in","中序"],["pre","先序"],["post","后序"]])],
    ["traverse in the selected order", "replace empty child links with threads", "distinguish threads from child links"],
    f => treeStudy(readLabTree(f.tree),"thread",f.mode), ["表中的前驱和后继来自选定的遍历次序。空左链可以指向前驱，空右链可以指向后继；遍历时必须区分孩子与线索。"]),
  practice("forest", "树与森林的转换", "树与图", "从双亲、孩子表过渡到左孩子右兄弟表示。",
    [labInput("relations", "父子关系", "A:BCD B:EF C:G H:IJ")],
    ["identify roots and ordered child lists", "left = first child; right = next sibling", "convert roots to a sibling chain"],
    f => forestStudy(f.relations), ["A:BCD 表示 A 的孩子依次为 B、C、D。未作为任何结点孩子的父结点是某棵树的根。"]),
  practice("union-find", "并查集", "树与图", "追踪根查找、路径压缩和按秩合并。",
    [labInput("size", "元素数", "8"), labInput("operations", "操作序列", "0-1 2-3 0-2 4-5 6-7 4-6 0-4 7")],
    ["follow parent pointers to the root", "compress the visited path", "attach the lower-rank root", "report final sets"],
    f => unionFindStudy(labNumber(f.size,2,10),f.operations), ["例如 1-3 合并两个集合，单独输入 3 查询它的代表元。压缩路径后，秩仍用于比较，不重新按当前高度计算。"]),
  practice("graph-storage", "图的存储", "图算法", "同一组边可写成邻接矩阵或邻接表。",
    [graphVertices, weightedEdges, labMode("存储", [["matrix","邻接矩阵"],["list","邻接表"]]),
      labMode("方向", [["undirected","无向"],["directed","有向"]],"direction")],
    ["start with empty storage", "add each edge; mirror it if undirected", "return storage"],
    f => graphStorage(labGraph(f,f.direction === "directed"),f.mode), ["A-B:4 表示一条权值为 4 的边。有向模式把输入的第一个顶点作为起点；矩阵里的「·」表示没有边。"],
    { 邻接矩阵空间: "O(V²)", 邻接表空间: "O(V + E)" }),
  practice("mst", "最小生成树", "图算法", "对比 Prim 的跨界选边与 Kruskal 的避环选边。",
    [graphVertices, weightedEdges, graphStart, labMode("算法", [["prim","Prim"],["kruskal","Kruskal"]])],
    ["choose a start or sort edges by weight", "consider the next candidate edge", "accept a safe edge or skip a cycle", "report the resulting tree or forest"],
    f => { const model = labGraph(f,false); return minimumSpanning(model,f.mode,f.mode === "prim" ? labStart(model,f.start) : model.vertices[0]); },
    ["图必须连通才能有一棵覆盖全图的生成树。权值相同可能出现多个总权值相同的答案。"]),
  practice("shortest-path", "最短路径", "图算法", "逐步比较 Dijkstra 的距离松弛和 Floyd 的中转更新。",
    [graphVertices, weightedEdges, graphStart, labMode("算法", [["dijkstra","Dijkstra"],["floyd","Floyd"]]),
      labMode("方向", [["undirected","无向"],["directed","有向"]],"direction")],
    ["initialize the distances", "choose a nearest vertex or an intermediate vertex", "relax an improved distance", "report shortest distances"],
    f => { const model = labGraph(f,f.direction === "directed"); return shortestPaths(model,f.mode,f.mode === "dijkstra" ? labStart(model,f.start) : model.vertices[0]); },
    ["本实验允许 0–99 的边权。Dijkstra 的贪心确定依赖非负边权。Floyd 枚举允许充当中转的顶点，逐轮更新距离矩阵。"],
    { "Dijkstra（矩阵实现）": "O(V²)", Floyd: "O(V³)" }),
  practice("topological", "拓扑排序", "图算法", "查看零入度队列、出边移除和环检测。",
    [graphVertices, dagEdges], ["enqueue zero-indegree vertices", "pop a vertex and remove its outgoing edges", "report an order or detect a cycle"],
    f => topologicalRun(labGraph(f,true)), ["当队列已经空了、还有顶点未输出时，图中有环。A>B 表示 A 必须先于 B。"]),
  practice("critical-path", "AOE 网与关键路径", "图算法", "逐步计算事件最早与最晚时间，用零时差标出关键活动。",
    [graphVertices, dagEdges], ["initialize zero indegrees", "topological order: compute earliest times", "take the maximum finish time", "reverse topological order: compute latest times", "select edges with zero slack"],
    f => topologicalRun(labGraph(f,true),true), ["边权代表活动的工期。最早时间沿拓扑顺序取最大，最晚时间逆拓扑顺序取最小。多个终点统一以总工期为截止时间。"]),
  practice("search", "顺序查找与折半查找", "查找", "跟踪查找区间和比较次数，并计算等概率成功 ASL。",
    [numberList("7 14 20 26 33 42 59 73"), labInput("target","目标","33"), labMode("算法", [["binary","折半查找"],["linear","顺序查找"]])],
    ["initialize the search range", "compare the current key with target", "discard the impossible half", "return position and comparison count"],
    f => searchStudy(labIntegers(f.values),labNumber(f.target),f.mode),
    ["折半查找的判定树按下中位数构造，深度从 1 开始等于命中该键的比较次数。实验中的 ASL 假定每个不同键被成功查找的概率相同。"]),
  practice("bst-edit", "搜索树删除与检验", "查找", "按中序判定搜索树，或用后继替换要删除的双孩子结点。",
    [labMode("操作", [["delete","删除一个键"],["validate","验证一棵树"]]), numberList("42 22 68 12 32 54 76"), labInput("target","删除键","42")],
    ["search for target or perform inorder traversal", "for two children, select inorder successor", "reconnect remaining subtree", "verify the result"],
    f => bstStudy(f.values,f.mode === "delete" ? labNumber(f.target) : 0,f.mode),
    ["删除模式按给定顺序构造搜索树。验证模式把同一输入框解释为层序槽位，# 表示空，例如 42 22 68 # 32。"]),
  practice("avl", "AVL 树", "查找", "用输入顺序触发 LL、RR、LR、RL 旋转。",
    [numberList("30 10 20 50 40 60 55")], ["start with an empty tree", "insert and update heights", "rotate the unbalanced subtree", "verify AVL ordering and balance"],
    f => avlStudy(labIntegers(f.values)), ["平衡因子取左子树高度减右子树高度。插入过程的每一帧列出本次触发的旋转类型。"], { 查找与插入: "O(log n)" }),
  practice("red-black", "红黑树", "查找", "观察左倾红黑树每次插入或删除后的颜色与修复动作。",
    [numberList("30 10 20 50 40 60 55"), labMode("操作", [["insert","只构建"],["delete","构建后删除"]]), labInput("target","删除键","30")],
    ["start with an empty red-black tree", "insert and repair by rotations and color flips", "delete and repair on descent/ascent", "blacken root and verify invariant"],
    f => redBlackStudy(labIntegers(f.values),f.mode === "delete" ? labNumber(f.target) : 0,f.mode),
    ["这里使用左倾红黑树实现，红链接向左，具体树形可以和普通红黑树实现不同。每帧展示一次操作修复后的树及旋转、翻色记录。"]),
  practice("b-tree", "B 树的插入与删除", "查找", "观察满结点分裂，以及删除前的借键和合并。",
    [numberList("9 4 15 2 6 11 19 3 7 12 17 22"), labMode("操作", [["insert","只构建"],["delete","构建后删除"]]), labInput("target","删除键","9"), labInput("degree","最小度数 t","2")],
    ["insert a key in a sorted node", "split a full child and promote its median", "delete with borrowing or merging", "verify the resulting B-tree"],
    f => bTreeStudy(labIntegers(f.values),f.mode === "delete" ? labNumber(f.target) : 0,f.mode,labNumber(f.degree,2,3)),
    ["最小度数 t 对应每结点最多 2t−1 个键。操作后的图显示多路结点，说明区列出该次插入或删除触发的分裂、借键与合并。"]),
  practice("b-plus", "B+ 树与区间查找", "查找", "批量构建索引层，定位下界后沿着叶页顺序收集。",
    [numberList("11 3 28 15 40 7 52 32 26 19"), labInput("lo","下界","15"), labInput("hi","上界","40")],
    ["bulk-load ordered leaf pages", "build separators from right child minima", "scan linked leaf pages in range", "return matching records"],
    f => bPlusStudy(labIntegers(f.values),labNumber(f.lo),labNumber(f.hi)),
    ["实验每个叶页最多容纳三个键，内部结点最多三个孩子。内部键作为分隔符，真正的记录在有序叶页中。"]),
  practice("expression", "表达式转换与求值", "常见题型", "逐记号观察栈，练习中缀转前后缀和前后缀求值。",
    [labMode("操作", [["convert","中缀转前后缀"],["postfix","后缀求值"],["prefix","前缀求值"]]),
      labInput("expression","表达式","(3+5)*2-4")],
    ["scan tokens in the required direction", "push operands or maintain operator precedence", "apply an operator to two operands", "emit the final expression or value"],
    f => expressionStudy(f.expression,f.mode),
    ["中缀示例 (3+5)*2-4；后缀示例 3 5 + 2 * 4 -；前缀示例 - * + 3 5 2 4。前缀从右向左扫描，后缀从左向右扫描。"]),
];

lessons.push(
  ...newPractices,
  { id: "binary-insertion", name: "折半插入排序", group: "排序算法", icon: "sort", seed: [43, 18, 35, 18, 49, 24],
    summary: "在有序前缀中折半寻找插入位置，再移动元素。",
    note: ["相等时去右半区，插在已有相等键之后，维持稳定性。折半减少键比较，移动位置仍可能需要二次时间。"],
    complexity: { 比较总次数: "O(n log n)", 最坏移动次数: "Θ(n²)", 稳定性: "稳定" } },
  { id: "cocktail-sort", name: "双向冒泡排序", group: "排序算法", icon: "sort", seed: [18, 31, 51, 44, 72, 2, 29],
    summary: "在未排序区交替向右与向左冒泡，左右各定下一个位置。",
    note: ["正向扫描将最大值推到右端，反向扫描将最小值推到左端。任一轮没有交换代表剩余区间已经有序。"],
    complexity: { 最坏时间: "O(n²)", 最好时间: "O(n)", 稳定性: "稳定" } },
);

const studyGroupOrder = ["线性结构", "树与图", "图算法", "查找", "排序算法", "常见题型"];
lessons.sort((a, b) => studyGroupOrder.indexOf(a.group) - studyGroupOrder.indexOf(b.group));
