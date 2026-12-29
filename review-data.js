"use strict";

// Generated from the public tells-408 course seed.
const reviewData = {
  "sourceBlob": "08825f5366dae218926a4286759c2b93a7d237b5",
  "questionBlob": "a431bc328797102901cc338dadf77d2a6cd65483",
  "subjects": [
    {
      "name": "数据结构",
      "slug": "data-structure",
      "icon": "DS",
      "color": "#2563eb",
      "exam_weight": "约 45 分",
      "description": "以抽象数据类型、存储结构、算法复杂度和典型算法题为主线。",
      "chapters": [
        {
          "title": "绪论与复杂度",
          "summary": "建立算法分析语言，形成后续刷题的统一度量。",
          "difficulty": "低",
          "topics": [
            {
              "title": "时间复杂度与空间复杂度",
              "priority": "A",
              "minutes": 50,
              "tags": [
                "复杂度",
                "算法分析"
              ],
              "goals": [
                "会用大 O 表示增长阶",
                "能分析循环、递归和分治的复杂度"
              ],
              "content": "## 核心抓手\n复杂度分析先看规模变量，再看基本操作次数。遇到递归式时，优先画递归树或写出主定理可套用的形式。\n\n## 复习建议\n把常见排序、查找、图算法的复杂度做成一张总表，刷题时反复回填。",
              "question": {
                "stem": "双重循环中，外层 i 从 1 到 n，内层 j 每次从 1 到 i，基本操作总次数是什么数量级？",
                "answer": "O(n^2)",
                "explanation": "总次数为 1 + 2 + ... + n = n(n+1)/2，因此增长阶为 O(n^2)。"
              },
              "id": "data-structure-1-1",
              "labs": []
            },
            {
              "title": "抽象数据类型与存储结构",
              "priority": "B",
              "minutes": 40,
              "tags": [
                "ADT",
                "逻辑结构",
                "存储结构"
              ],
              "goals": [
                "区分逻辑结构和物理存储",
                "能解释顺序存储与链式存储的取舍"
              ],
              "content": "## 核心抓手\n先判断题目讨论的是逻辑关系还是机器中的存储方式。顺序存储强调随机访问，链式存储强调插入删除灵活。",
              "id": "data-structure-1-2",
              "labs": [
                [
                  "数据结构合集目录",
                  "collection"
                ]
              ]
            }
          ]
        },
        {
          "title": "线性结构",
          "summary": "顺序表、链表、栈、队列和串是程序设计题的高频底座。",
          "difficulty": "中",
          "topics": [
            {
              "title": "顺序表与链表",
              "priority": "A",
              "minutes": 70,
              "tags": [
                "线性表",
                "链表",
                "程序题"
              ],
              "goals": [
                "会写插入、删除、逆置、合并等基本算法",
                "理解头结点、尾指针和边界条件"
              ],
              "content": "## 核心抓手\n链表题先确定是否带头结点，再处理空表、首元结点、尾结点三个边界。顺序表题重点关注移动次数和表长变化。",
              "question": {
                "stem": "在单链表中删除给定结点的直接后继，至少需要修改几个指针域？",
                "answer": "通常只需修改 1 个指针域。",
                "explanation": "令 p->next 指向待删结点的后继即可；释放结点内存是另一步操作，但不属于链表指针域修改。"
              },
              "id": "data-structure-2-1",
              "labs": [
                [
                  "数组与顺序表",
                  "array"
                ],
                [
                  "单链表",
                  "linked"
                ],
                [
                  "链表的建立与编辑",
                  "linked-edit"
                ],
                [
                  "双向与循环链表",
                  "list-links"
                ]
              ]
            },
            {
              "title": "栈、队列与递归",
              "priority": "A",
              "minutes": 60,
              "tags": [
                "栈",
                "队列",
                "递归",
                "表达式"
              ],
              "goals": [
                "掌握栈与队列的顺序和链式实现",
                "理解递归调用栈和表达式求值"
              ],
              "content": "## 核心抓手\n栈解决最近相关的问题，队列解决先进先出的调度问题。循环队列题必须先明确队空、队满判定方案。",
              "question": {
                "stem": "循环队列牺牲一个存储单元时，队满条件通常如何表示？",
                "answer": "(rear + 1) % maxSize == front",
                "explanation": "牺牲一个单元可以区分队空和队满；队空常写作 rear == front。"
              },
              "id": "data-structure-2-2",
              "labs": [
                [
                  "栈",
                  "stack"
                ],
                [
                  "队列",
                  "queue"
                ],
                [
                  "表达式转换与求值",
                  "expression"
                ]
              ]
            }
          ]
        },
        {
          "title": "树与二叉树",
          "summary": "二叉树遍历、线索化、哈夫曼树和树森林转换经常组合考查。",
          "difficulty": "中",
          "topics": [
            {
              "title": "二叉树遍历与线索二叉树",
              "priority": "A",
              "minutes": 80,
              "tags": [
                "二叉树",
                "遍历",
                "线索化"
              ],
              "goals": [
                "能由遍历序列还原二叉树",
                "理解前中后序递归与非递归写法"
              ],
              "content": "## 核心抓手\n前序确定根，中序划分左右子树，后序末尾确定根。线索二叉树的本质是利用空指针保存遍历前驱或后继。",
              "id": "data-structure-3-1",
              "labs": [
                [
                  "树与完全二叉树",
                  "tree-properties"
                ],
                [
                  "二叉树的存储",
                  "tree-storage"
                ],
                [
                  "二叉树遍历",
                  "traversal"
                ],
                [
                  "二叉树还原",
                  "rebuild"
                ],
                [
                  "线索二叉树",
                  "threaded-tree"
                ]
              ]
            },
            {
              "title": "哈夫曼树、树与森林",
              "priority": "B",
              "minutes": 55,
              "tags": [
                "哈夫曼",
                "WPL",
                "森林"
              ],
              "goals": [
                "会计算带权路径长度",
                "能完成树、森林与二叉树的转换"
              ],
              "content": "## 核心抓手\n哈夫曼构造每次选两个最小权值合并。树转二叉树时记住左孩子右兄弟规则。",
              "id": "data-structure-3-2",
              "labs": [
                [
                  "哈夫曼树与编码",
                  "huffman"
                ],
                [
                  "树与森林的转换",
                  "forest"
                ],
                [
                  "并查集",
                  "union-find"
                ]
              ]
            }
          ]
        },
        {
          "title": "图",
          "summary": "存储结构、遍历、最短路径、最小生成树和拓扑排序是核心模块。",
          "difficulty": "高",
          "topics": [
            {
              "title": "图的存储与遍历",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "邻接矩阵",
                "邻接表",
                "DFS",
                "BFS"
              ],
              "goals": [
                "能比较邻接矩阵和邻接表",
                "会手推 DFS 与 BFS 序列"
              ],
              "content": "## 核心抓手\n稠密图优先想邻接矩阵，稀疏图优先想邻接表。遍历序列受存储顺序影响，题目若给邻接表顺序要严格照做。",
              "id": "data-structure-4-1",
              "labs": [
                [
                  "图的存储",
                  "graph-storage"
                ],
                [
                  "图的遍历",
                  "graph"
                ]
              ]
            },
            {
              "title": "最短路径、最小生成树与拓扑排序",
              "priority": "A",
              "minutes": 90,
              "tags": [
                "Dijkstra",
                "Floyd",
                "Prim",
                "Kruskal",
                "拓扑排序"
              ],
              "goals": [
                "会选择 Dijkstra、Floyd 的适用场景",
                "能手推 Prim、Kruskal 和拓扑序"
              ],
              "content": "## 核心抓手\nDijkstra 适合非负权单源最短路径，Floyd 适合多源最短路径。最小生成树只针对连通无向图。",
              "question": {
                "stem": "Dijkstra 算法能否直接处理带负权边的图？",
                "answer": "不能。",
                "explanation": "负权边可能破坏已确定最短距离不再变化的贪心前提。"
              },
              "id": "data-structure-4-2",
              "labs": [
                [
                  "最短路径",
                  "shortest-path"
                ],
                [
                  "最小生成树",
                  "mst"
                ],
                [
                  "拓扑排序",
                  "topological"
                ],
                [
                  "AOE 网与关键路径",
                  "critical-path"
                ]
              ]
            }
          ]
        },
        {
          "title": "查找与排序",
          "summary": "二叉排序树、散列、B 树和内部排序常与复杂度混合考查。",
          "difficulty": "高",
          "topics": [
            {
              "title": "查找结构",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "二叉排序树",
                "平衡树",
                "散列",
                "B树"
              ],
              "goals": [
                "会计算平均查找长度",
                "理解散列冲突处理和 B 树性质"
              ],
              "content": "## 核心抓手\n查找题常把结构性质和平均查找长度放在一起。散列表先确认装填因子、冲突处理方法和探查序列。",
              "id": "data-structure-5-1",
              "labs": [
                [
                  "顺序查找与折半查找",
                  "search"
                ],
                [
                  "二叉搜索树",
                  "tree"
                ],
                [
                  "搜索树删除与检验",
                  "bst-edit"
                ],
                [
                  "AVL 树",
                  "avl"
                ],
                [
                  "红黑树",
                  "red-black"
                ],
                [
                  "B 树",
                  "b-tree"
                ],
                [
                  "B+ 树与区间查找",
                  "b-plus"
                ],
                [
                  "哈希表",
                  "hash"
                ]
              ]
            },
            {
              "title": "内部排序",
              "priority": "A",
              "minutes": 90,
              "tags": [
                "排序",
                "稳定性",
                "复杂度"
              ],
              "goals": [
                "记住常见排序的时间、空间和稳定性",
                "能手推快速排序、堆排序和归并排序"
              ],
              "content": "## 核心抓手\n排序比较要从平均时间、最坏时间、辅助空间和稳定性四个维度同时看。手推题要严格按照题目给定的划分或建堆规则。",
              "question": {
                "stem": "直接插入排序是否稳定？",
                "answer": "稳定。",
                "explanation": "在相等元素不跨越移动的常规实现中，直接插入排序保持相等关键字的相对次序。"
              },
              "id": "data-structure-5-2",
              "labs": [
                [
                  "直接插入排序",
                  "insertion-sort"
                ],
                [
                  "简单选择排序",
                  "selection-sort"
                ],
                [
                  "希尔排序",
                  "shell-sort"
                ],
                [
                  "基数排序",
                  "radix-sort"
                ],
                [
                  "冒泡排序",
                  "sorting"
                ],
                [
                  "快速排序",
                  "quick-sort"
                ],
                [
                  "归并排序",
                  "merge-sort"
                ],
                [
                  "堆排序",
                  "heap-sort"
                ],
                [
                  "折半插入排序",
                  "binary-insertion"
                ],
                [
                  "双向冒泡排序",
                  "cocktail-sort"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "计算机组成原理",
      "slug": "computer-organization",
      "icon": "CO",
      "color": "#0f766e",
      "exam_weight": "约 45 分",
      "description": "围绕数据表示、存储层次、指令系统、CPU 和 I/O 建立硬件执行视角。",
      "chapters": [
        {
          "title": "数据表示与运算",
          "summary": "补码、定点运算、浮点表示和校验码是计算题基础。",
          "difficulty": "中",
          "topics": [
            {
              "title": "定点数、补码与溢出",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "补码",
                "溢出",
                "ALU"
              ],
              "goals": [
                "能完成原码、反码、补码转换",
                "会判断补码加减运算溢出"
              ],
              "content": "## 核心抓手\n补码运算按模进行，符号位参与运算。溢出判断重点看同号相加结果变号、异号相减结果变号等条件。",
              "question": {
                "stem": "8 位补码能表示的有符号整数范围是多少？",
                "answer": "-128 到 127。",
                "explanation": "n 位补码范围为 -2^(n-1) 到 2^(n-1)-1。"
              },
              "id": "computer-organization-1-1",
              "labs": [
                [
                  "补码加减与溢出",
                  "co-twos"
                ]
              ]
            },
            {
              "title": "浮点数与数据校验",
              "priority": "B",
              "minutes": 65,
              "tags": [
                "浮点数",
                "IEEE754",
                "校验码"
              ],
              "goals": [
                "理解阶码、尾数和规格化",
                "掌握奇偶校验、海明码和 CRC 的基本思想"
              ],
              "content": "## 核心抓手\n浮点题先拆符号、阶码、尾数，再处理规格化和舍入。校验码题重点看能发现几位错、能纠正几位错。",
              "id": "computer-organization-1-2",
              "labs": [
                [
                  "单精度与数据校验",
                  "co-float-check"
                ]
              ]
            }
          ]
        },
        {
          "title": "存储系统",
          "summary": "Cache、主存、虚拟存储和外存构成考试中的高频计算模块。",
          "difficulty": "高",
          "topics": [
            {
              "title": "Cache 映射与命中率",
              "priority": "A",
              "minutes": 90,
              "tags": [
                "Cache",
                "映射",
                "命中率"
              ],
              "goals": [
                "会拆分主存地址字段",
                "能计算 Cache 命中率和平均访问时间"
              ],
              "content": "## 核心抓手\n直接映射、全相联和组相联的地址字段不同。平均访问时间通常由命中时间、失效率和缺失代价共同决定。",
              "question": {
                "stem": "Cache 平均访问时间常用哪三个量组合计算？",
                "answer": "命中时间、缺失率和缺失代价。",
                "explanation": "常见形式为 AMAT = hit time + miss rate × miss penalty。"
              },
              "id": "computer-organization-2-1",
              "labs": [
                [
                  "Cache 映射与平均访问时间",
                  "co-cache"
                ]
              ]
            },
            {
              "title": "主存、虚拟存储与磁盘",
              "priority": "A",
              "minutes": 80,
              "tags": [
                "主存",
                "虚拟存储",
                "页式管理",
                "磁盘"
              ],
              "goals": [
                "理解地址转换和 TLB",
                "会计算磁盘访问时间"
              ],
              "content": "## 核心抓手\n虚拟存储题把逻辑地址、页号、页内偏移、页表和 TLB 关系画清楚。磁盘时间通常由寻道、旋转延迟和传输时间组成。",
              "id": "computer-organization-2-2",
              "labs": [
                [
                  "TLB 与磁盘访问时间",
                  "co-memory"
                ]
              ]
            }
          ]
        },
        {
          "title": "指令系统",
          "summary": "指令格式、寻址方式和机器级执行流程串联软件与硬件。",
          "difficulty": "中",
          "topics": [
            {
              "title": "指令格式与寻址方式",
              "priority": "A",
              "minutes": 70,
              "tags": [
                "指令格式",
                "寻址方式"
              ],
              "goals": [
                "会计算操作码和地址码位数",
                "能区分立即、直接、间接、寄存器等寻址方式"
              ],
              "content": "## 核心抓手\n指令长度、地址码个数和操作码扩展是常见组合。寻址方式题要分清操作数本身、操作数地址和寄存器编号。",
              "id": "computer-organization-3-1",
              "labs": [
                [
                  "指令格式与寻址",
                  "co-addressing"
                ]
              ]
            },
            {
              "title": "机器指令执行过程",
              "priority": "B",
              "minutes": 55,
              "tags": [
                "取指",
                "译码",
                "执行"
              ],
              "goals": [
                "掌握取指周期中的寄存器变化",
                "理解 PC、IR、MAR、MDR 的作用"
              ],
              "content": "## 核心抓手\n取指通常围绕 PC、MAR、MDR、IR 的数据流展开。写微操作序列时先确认总线结构和控制信号。",
              "id": "computer-organization-3-2",
              "labs": [
                [
                  "取指、译码与执行",
                  "co-instruction"
                ]
              ]
            }
          ]
        },
        {
          "title": "中央处理器",
          "summary": "数据通路、控制器和流水线决定指令如何被实际执行。",
          "difficulty": "高",
          "topics": [
            {
              "title": "数据通路与控制器",
              "priority": "A",
              "minutes": 85,
              "tags": [
                "数据通路",
                "控制器",
                "微程序"
              ],
              "goals": [
                "能根据指令写微操作",
                "理解硬布线控制和微程序控制的差异"
              ],
              "content": "## 核心抓手\n数据通路题先画数据从哪里来、到哪里去，再补控制信号。控制器题常比较速度、规整性和可扩展性。",
              "id": "computer-organization-4-1",
              "labs": [
                [
                  "单周期数据通路",
                  "co-datapath"
                ]
              ]
            },
            {
              "title": "指令流水线",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "流水线",
                "冒险",
                "吞吐率"
              ],
              "goals": [
                "会计算流水线执行时间和加速比",
                "理解结构、数据、控制冒险"
              ],
              "content": "## 核心抓手\n流水线不是单条指令更快，而是多条指令重叠执行提高吞吐率。冒险处理要对应暂停、转发、预测等手段。",
              "question": {
                "stem": "五段流水线执行 n 条指令，理想情况下需要多少个时钟周期？",
                "answer": "n + 4 个周期。",
                "explanation": "第一条指令填满 5 段需要 5 个周期，之后每条指令每周期完成一条，总计 5 + (n - 1)。"
              },
              "id": "computer-organization-4-2",
              "labs": [
                [
                  "五级流水线与 RAW 冒险",
                  "co-pipeline"
                ]
              ]
            }
          ]
        },
        {
          "title": "总线与 I/O",
          "summary": "总线仲裁、中断、DMA 和 I/O 控制方式常与性能分析结合。",
          "difficulty": "中",
          "topics": [
            {
              "title": "总线结构与性能",
              "priority": "B",
              "minutes": 55,
              "tags": [
                "总线",
                "带宽",
                "仲裁"
              ],
              "goals": [
                "会计算总线带宽",
                "理解集中式和分布式仲裁"
              ],
              "content": "## 核心抓手\n总线带宽题先确认一次传送的数据宽度和总线周期。仲裁题关注谁获得总线使用权以及优先级如何确定。",
              "id": "computer-organization-5-1",
              "labs": [
                [
                  "总线仲裁与带宽",
                  "co-bus"
                ]
              ]
            },
            {
              "title": "中断与 DMA",
              "priority": "A",
              "minutes": 65,
              "tags": [
                "中断",
                "DMA",
                "I/O"
              ],
              "goals": [
                "理解中断响应和处理流程",
                "区分程序查询、中断和 DMA"
              ],
              "content": "## 核心抓手\n中断适合事件驱动，DMA 适合大量数据块传输。比较 I/O 方式时从 CPU 参与程度和传输效率看。",
              "id": "computer-organization-5-2",
              "labs": [
                [
                  "程序查询、中断与 DMA",
                  "co-dma"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "操作系统",
      "slug": "operating-system",
      "icon": "OS",
      "color": "#b45309",
      "exam_weight": "约 35 分",
      "description": "从进程、内存、文件和 I/O 四条线理解资源管理与并发控制。",
      "chapters": [
        {
          "title": "进程与线程",
          "summary": "进程状态、线程模型、调度和上下文切换构成并发基础。",
          "difficulty": "中",
          "topics": [
            {
              "title": "进程状态与线程",
              "priority": "A",
              "minutes": 60,
              "tags": [
                "进程",
                "线程",
                "状态转换"
              ],
              "goals": [
                "掌握进程五状态模型",
                "理解进程与线程的资源和调度差异"
              ],
              "content": "## 核心抓手\n进程是资源分配单位，线程是调度基本单位。状态转换题要看事件触发：创建、调度、阻塞、唤醒和终止。",
              "id": "operating-system-1-1",
              "labs": [
                [
                  "进程五状态转换",
                  "os-process"
                ]
              ]
            },
            {
              "title": "处理机调度",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "FCFS",
                "SJF",
                "RR",
                "优先级调度"
              ],
              "goals": [
                "会手算周转时间和带权周转时间",
                "理解抢占式与非抢占式差异"
              ],
              "content": "## 核心抓手\n调度题先按时间轴画甘特图，再统计完成时间、周转时间和等待时间。RR 算法要注意时间片到期和新进程到达的先后规则。",
              "question": {
                "stem": "短作业优先调度的主要优点和潜在问题分别是什么？",
                "answer": "优点是平均等待时间较短；问题是长作业可能长期等待。",
                "explanation": "SJF 偏向短作业，因此整体平均指标好，但公平性不足。"
              },
              "id": "operating-system-1-2",
              "labs": [
                [
                  "CPU 调度与周转时间",
                  "os-scheduling"
                ]
              ]
            }
          ]
        },
        {
          "title": "同步、互斥与死锁",
          "summary": "信号量、管程、经典同步问题和死锁判断是大题常客。",
          "difficulty": "高",
          "topics": [
            {
              "title": "信号量与经典同步问题",
              "priority": "A",
              "minutes": 90,
              "tags": [
                "PV 操作",
                "同步",
                "互斥"
              ],
              "goals": [
                "能用信号量描述互斥和前驱关系",
                "会分析生产者消费者、读者写者等问题"
              ],
              "content": "## 核心抓手\n互斥信号量通常初值为 1，资源计数信号量初值为资源数。同步问题先列约束，再把约束翻译成 P/V 操作。",
              "question": {
                "stem": "互斥信号量 mutex 的常见初值是多少？",
                "answer": "1。",
                "explanation": "初值为 1 表示临界区初始可用；进入前 P，离开后 V。"
              },
              "id": "operating-system-2-1",
              "labs": [
                [
                  "信号量与生产者消费者",
                  "os-semaphore"
                ]
              ]
            },
            {
              "title": "死锁与银行家算法",
              "priority": "A",
              "minutes": 80,
              "tags": [
                "死锁",
                "银行家算法",
                "安全序列"
              ],
              "goals": [
                "掌握死锁四个必要条件",
                "会判断系统安全状态"
              ],
              "content": "## 核心抓手\n死锁预防是破坏必要条件，死锁避免是在分配前判断安全性。银行家算法题的核心是找安全序列。",
              "id": "operating-system-2-2",
              "labs": [
                [
                  "银行家算法",
                  "os-banker"
                ]
              ]
            }
          ]
        },
        {
          "title": "内存管理",
          "summary": "分页、分段、虚拟内存和页面置换算法是计算密集区。",
          "difficulty": "高",
          "topics": [
            {
              "title": "分页、分段与地址转换",
              "priority": "A",
              "minutes": 85,
              "tags": [
                "分页",
                "分段",
                "地址转换",
                "TLB"
              ],
              "goals": [
                "会拆分页号和页内偏移",
                "理解页表、快表和多级页表"
              ],
              "content": "## 核心抓手\n地址转换题先由页面大小确定偏移位数，再拆页号。TLB 命中时可跳过访问页表，缺页时还要进入缺页处理。",
              "id": "operating-system-3-1",
              "labs": [
                [
                  "分页与分段地址转换",
                  "os-address"
                ]
              ]
            },
            {
              "title": "虚拟内存与页面置换",
              "priority": "A",
              "minutes": 80,
              "tags": [
                "虚拟内存",
                "OPT",
                "FIFO",
                "LRU",
                "Clock"
              ],
              "goals": [
                "会手推页面置换过程",
                "理解缺页率和 Belady 异常"
              ],
              "content": "## 核心抓手\n置换题一定逐步维护内存块状态。FIFO 可能出现 Belady 异常，LRU 需要依据最近使用时间。",
              "question": {
                "stem": "哪种常见页面置换算法可能出现 Belady 异常？",
                "answer": "FIFO。",
                "explanation": "FIFO 不满足栈性质，页框数增加时缺页次数反而可能增加。"
              },
              "id": "operating-system-3-2",
              "labs": [
                [
                  "页面置换",
                  "os-page"
                ]
              ]
            }
          ]
        },
        {
          "title": "文件系统",
          "summary": "文件逻辑结构、目录、外存分配和空闲空间管理需要结合磁盘结构理解。",
          "difficulty": "中",
          "topics": [
            {
              "title": "文件组织与目录",
              "priority": "B",
              "minutes": 55,
              "tags": [
                "文件",
                "目录",
                "FCB",
                "索引节点"
              ],
              "goals": [
                "区分逻辑结构和物理结构",
                "理解目录项与索引节点分离的意义"
              ],
              "content": "## 核心抓手\n文件系统题常考目录检索和外存块定位。目录项保存名称映射，索引节点保存文件元数据和块地址。",
              "id": "operating-system-4-1",
              "labs": [
                [
                  "目录与 inode",
                  "os-directory"
                ]
              ]
            },
            {
              "title": "外存分配与空闲空间管理",
              "priority": "B",
              "minutes": 60,
              "tags": [
                "连续分配",
                "链接分配",
                "索引分配",
                "位示图"
              ],
              "goals": [
                "会比较三种外存分配方式",
                "理解位示图和成组链接法"
              ],
              "content": "## 核心抓手\n连续分配访问快但扩展难，链接分配扩展方便但随机访问差，索引分配折中但需要索引块开销。",
              "id": "operating-system-4-2",
              "labs": [
                [
                  "外存分配与位示图",
                  "os-blocks"
                ]
              ]
            }
          ]
        },
        {
          "title": "I/O 管理",
          "summary": "I/O 层次、缓冲、磁盘调度和设备分配体现 OS 的资源管理职责。",
          "difficulty": "中",
          "topics": [
            {
              "title": "I/O 控制与缓冲",
              "priority": "B",
              "minutes": 50,
              "tags": [
                "I/O",
                "缓冲",
                "设备管理"
              ],
              "goals": [
                "理解 I/O 软件层次",
                "区分单缓冲、双缓冲和循环缓冲"
              ],
              "content": "## 核心抓手\n缓冲的目标是协调速度差异、减少中断频率并提高并行度。题目给出处理和传输时间时，先画流水关系。",
              "id": "operating-system-5-1",
              "labs": [
                [
                  "单缓冲、双缓冲与循环缓冲",
                  "os-buffer"
                ]
              ]
            },
            {
              "title": "磁盘调度算法",
              "priority": "B",
              "minutes": 55,
              "tags": [
                "FCFS",
                "SSTF",
                "SCAN",
                "CSCAN"
              ],
              "goals": [
                "会手推磁头移动序列",
                "理解不同算法的公平性和寻道距离"
              ],
              "content": "## 核心抓手\n磁盘调度题要先确认当前磁头位置和移动方向。SCAN 像电梯一样沿方向处理请求，到边界或最远请求后再折返。",
              "id": "operating-system-5-2",
              "labs": [
                [
                  "磁盘调度",
                  "os-disk"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "计算机网络",
      "slug": "computer-network",
      "icon": "CN",
      "color": "#7c3aed",
      "exam_weight": "约 25 分",
      "description": "按层次模型掌握协议功能、地址、转发、可靠传输和常见应用协议。",
      "chapters": [
        {
          "title": "体系结构与物理层",
          "summary": "网络分层、性能指标和物理层编码调制是入门框架。",
          "difficulty": "低",
          "topics": [
            {
              "title": "网络体系结构与性能指标",
              "priority": "A",
              "minutes": 55,
              "tags": [
                "OSI",
                "TCP/IP",
                "时延",
                "吞吐量"
              ],
              "goals": [
                "掌握 OSI 和 TCP/IP 分层",
                "会计算发送时延、传播时延和总时延"
              ],
              "content": "## 核心抓手\n分层题看每层服务对象和协议数据单元。性能题先区分发送时延和传播时延，避免把带宽和传播速度混为一谈。",
              "question": {
                "stem": "发送时延主要由哪两个量决定？",
                "answer": "数据长度和发送速率。",
                "explanation": "发送时延 = 数据长度 / 发送速率。"
              },
              "id": "computer-network-1-1",
              "labs": [
                [
                  "分组转发与端到端时延",
                  "net-delay"
                ]
              ]
            },
            {
              "title": "物理层编码与传输介质",
              "priority": "B",
              "minutes": 45,
              "tags": [
                "编码",
                "调制",
                "奈奎斯特",
                "香农"
              ],
              "goals": [
                "理解编码和调制区别",
                "会使用奈奎斯特和香农公式做基础计算"
              ],
              "content": "## 核心抓手\n奈奎斯特看理想低通信道的码元速率，香农公式把信噪比纳入最大传输速率估计。",
              "id": "computer-network-1-2",
              "labs": [
                [
                  "物理层波形与速率上界",
                  "net-physical"
                ]
              ]
            }
          ]
        },
        {
          "title": "数据链路层",
          "summary": "差错控制、流量控制、介质访问控制和以太网是重点。",
          "difficulty": "中",
          "topics": [
            {
              "title": "差错控制与滑动窗口",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "CRC",
                "停等协议",
                "GBN",
                "SR"
              ],
              "goals": [
                "理解检错与纠错",
                "会比较停等、后退 N 帧和选择重传"
              ],
              "content": "## 核心抓手\n滑动窗口题先明确发送窗口、接收窗口和序号空间。GBN 接收窗口通常为 1，SR 需要缓存乱序帧。",
              "id": "computer-network-2-1",
              "labs": [
                [
                  "CRC 与滑动窗口",
                  "net-window"
                ]
              ]
            },
            {
              "title": "以太网、交换与 VLAN",
              "priority": "B",
              "minutes": 60,
              "tags": [
                "以太网",
                "CSMA/CD",
                "交换机",
                "VLAN"
              ],
              "goals": [
                "理解 MAC 地址和帧格式",
                "会分析交换机自学习和转发表"
              ],
              "content": "## 核心抓手\n交换机根据源地址学习端口，根据目的地址转发或泛洪。VLAN 用来划分广播域。",
              "id": "computer-network-2-2",
              "labs": [
                [
                  "交换机自学习与 VLAN",
                  "net-switch"
                ]
              ]
            }
          ]
        },
        {
          "title": "网络层",
          "summary": "IP 地址、子网划分、路由选择和 ICMP/ARP 是网络层核心。",
          "difficulty": "高",
          "topics": [
            {
              "title": "IP 地址、子网与 CIDR",
              "priority": "A",
              "minutes": 90,
              "tags": [
                "IPv4",
                "子网划分",
                "CIDR"
              ],
              "goals": [
                "会计算网络号、广播地址和可用主机数",
                "理解最长前缀匹配"
              ],
              "content": "## 核心抓手\n子网题先把掩码转成前缀长度，确定网络位和主机位。路由转发题按最长前缀匹配选择下一跳。",
              "question": {
                "stem": "IPv4 /24 网络通常有多少个可用主机地址？",
                "answer": "254 个。",
                "explanation": "主机位 8 位共有 256 个地址，通常去掉网络地址和广播地址。"
              },
              "id": "computer-network-3-1",
              "labs": [
                [
                  "IPv4 子网与 CIDR",
                  "net-cidr"
                ]
              ]
            },
            {
              "title": "路由协议与网络层辅助协议",
              "priority": "A",
              "minutes": 75,
              "tags": [
                "RIP",
                "OSPF",
                "BGP",
                "ARP",
                "ICMP"
              ],
              "goals": [
                "区分距离向量和链路状态",
                "理解 ARP 和 ICMP 的使用场景"
              ],
              "content": "## 核心抓手\nRIP 基于距离向量，OSPF 基于链路状态，BGP 面向自治系统之间的路径选择。ARP 用 IP 找 MAC，ICMP 常用于差错报告和诊断。",
              "id": "computer-network-3-2",
              "labs": [
                [
                  "最长前缀匹配与 ARP",
                  "net-route"
                ]
              ]
            }
          ]
        },
        {
          "title": "传输层",
          "summary": "UDP/TCP、可靠传输、流量控制和拥塞控制是高频综合题。",
          "difficulty": "高",
          "topics": [
            {
              "title": "UDP、TCP 与可靠传输",
              "priority": "A",
              "minutes": 85,
              "tags": [
                "UDP",
                "TCP",
                "三次握手",
                "可靠传输"
              ],
              "goals": [
                "掌握 TCP 连接建立和释放",
                "理解序号、确认号和重传机制"
              ],
              "content": "## 核心抓手\nTCP 面向连接、可靠、字节流；UDP 无连接、尽力交付、报文导向。序号题要看字节编号而不是报文编号。",
              "id": "computer-network-4-1",
              "labs": [
                [
                  "UDP、TCP 与序号重传",
                  "net-transport"
                ]
              ]
            },
            {
              "title": "流量控制与拥塞控制",
              "priority": "A",
              "minutes": 80,
              "tags": [
                "滑动窗口",
                "慢开始",
                "拥塞避免",
                "快重传"
              ],
              "goals": [
                "区分接收窗口和拥塞窗口",
                "会手推慢开始与拥塞避免过程"
              ],
              "content": "## 核心抓手\n流量控制保护接收方，拥塞控制保护网络。实际发送窗口通常取接收窗口和拥塞窗口的较小值。",
              "question": {
                "stem": "TCP 发送窗口通常受哪两个窗口共同限制？",
                "answer": "接收窗口和拥塞窗口。",
                "explanation": "发送方可发送但未确认的数据量一般不超过二者较小值。"
              },
              "id": "computer-network-4-2",
              "labs": [
                [
                  "流量控制与拥塞控制",
                  "net-congestion"
                ]
              ]
            }
          ]
        },
        {
          "title": "应用层",
          "summary": "DNS、HTTP、邮件和文件传输协议考查协议流程与端口概念。",
          "difficulty": "中",
          "topics": [
            {
              "title": "DNS 与 HTTP",
              "priority": "A",
              "minutes": 65,
              "tags": [
                "DNS",
                "HTTP",
                "缓存",
                "状态码"
              ],
              "goals": [
                "理解递归查询和迭代查询",
                "掌握 HTTP 请求响应基本结构"
              ],
              "content": "## 核心抓手\nDNS 题常问查询流程和缓存。HTTP 题看无状态、连接管理、状态码和缓存字段。",
              "id": "computer-network-5-1",
              "labs": [
                [
                  "DNS、HTTP 与连接复用",
                  "net-dns-http"
                ]
              ]
            },
            {
              "title": "邮件、FTP 与常见应用协议",
              "priority": "B",
              "minutes": 45,
              "tags": [
                "SMTP",
                "POP3",
                "IMAP",
                "FTP"
              ],
              "goals": [
                "区分邮件发送和读取协议",
                "理解 FTP 控制连接和数据连接"
              ],
              "content": "## 核心抓手\nSMTP 用于发送邮件，POP3/IMAP 用于读取邮件。FTP 使用控制连接传命令，数据连接传文件数据。",
              "id": "computer-network-5-2",
              "labs": [
                [
                  "邮件与 FTP 的通道",
                  "net-application"
                ]
              ]
            }
          ]
        }
      ]
    }
  ],
  "questions": {
    "data-structure-1-1": [
      [
        "外层从 1 循环到 n，内层恰执行当前外层下标次。总次数是多少？",
        [
          "n(n+1)/2",
          "n²",
          "n(n−1)/2",
          "n log₂n"
        ],
        "内层执行次数为 1、2、…、n，总和是 n(n+1)/2。"
      ],
      [
        "每次递归将问题规模减半，每层仅保留常量个局部变量。递归栈的额外空间是？",
        [
          "Θ(log n)",
          "Θ(n)",
          "Θ(n log n)",
          "Θ(1)"
        ],
        "依次减半需要对数层，尚未返回的调用帧同时占用空间。"
      ]
    ],
    "data-structure-1-2": [
      [
        "栈的抽象数据类型最直接规定的是？",
        [
          "按后进先出组织操作及其语义",
          "必须使用连续内存",
          "每个结点必须含 next",
          "入栈必须用递归"
        ],
        "ADT 规定数据关系与操作语义，数组和链表都是可能的实现。"
      ],
      [
        "顺序表能以常量时间访问已知下标，主要因为？",
        [
          "可以用基址、下标和元素大小计算地址",
          "所有元素必须有序",
          "每个元素都保存前驱地址",
          "数组按哈希值放置元素"
        ],
        "连续、等长的存储让地址可直接从下标计算，和关键字是否排序无关。"
      ]
    ],
    "data-structure-2-1": [
      [
        "长度为 7 的顺序表用从 0 开始的下标。在下标 2 插入且只移动必要元素，需要右移几个旧元素？",
        [
          "5",
          "2",
          "4",
          "6"
        ],
        "旧下标 2、3、4、5、6 的元素都需右移。"
      ],
      [
        "已知单链表待删除结点 q 的前驱 p，且 q 不是头结点。删除 q 时关键的改链是？",
        [
          "p.next = q.next",
          "q.next = p.next",
          "p.next = q",
          "q.next = p"
        ],
        "前驱直接指向 q 原来的后继，就能绕过 q。"
      ]
    ],
    "data-structure-2-2": [
      [
        "栈依次执行 push(A)、push(B)、pop、push(C)、pop。两次 pop 的顺序是？",
        [
          "B、C",
          "A、B",
          "A、C",
          "B、A"
        ],
        "第二个入栈的 B 先出栈，之后新顶 C 再出栈。"
      ],
      [
        "采用保留一个空槽来区别满和空的循环队列。数组长度为 8，最多存多少项？",
        [
          "7",
          "8",
          "6",
          "9"
        ],
        "满时下一尾下标等于头下标。保留的那一格不能用于存放数据。"
      ]
    ],
    "data-structure-3-1": [
      [
        "二叉树的根为 A，左孩子 B，右孩子 C；B 只有右孩子 D。中序序列是？",
        [
          "B D A C",
          "A B D C",
          "D B C A",
          "B A D C"
        ],
        "中序先遍历左子树 B、D，再访问根 A，最后访问 C。"
      ],
      [
        "给结点添加中序线索时，空的右孩子指针通常用来指向？",
        [
          "中序后继",
          "中序前驱",
          "父结点",
          "固定指向根"
        ],
        "中序线索通常用空左链指前驱，用空右链指后继，并用标志区分孩子链。"
      ]
    ],
    "data-structure-3-2": [
      [
        "权值 2、3、7、9 构造二叉哈夫曼树，带权路径长度 WPL 是？",
        [
          "38",
          "21",
          "28",
          "33"
        ],
        "依次合并 2+3=5、5+7=12、12+9=21，合并权值之和为 38。"
      ],
      [
        "孩子兄弟表示法中，二叉表示的右指针指向什么？",
        [
          "下一个兄弟",
          "最后一个孩子",
          "双亲",
          "第一个孩子"
        ],
        "二叉表示用左指针指第一个孩子，右指针指下一个兄弟。"
      ]
    ],
    "data-structure-4-1": [
      [
        "无向简单图中，邻接矩阵第 i 行元素之和（有边为 1）等于？",
        [
          "顶点 i 的度",
          "整个图的边数",
          "顶点 i 的最短路长度",
          "连通分量个数"
        ],
        "无向图矩阵对称，一行中的 1 对应和该顶点相连的边。"
      ],
      [
        "边 A-B、A-C、B-D、C-E。按字母顺序访问邻接点，从 A 广度优先遍历得到？",
        [
          "A B C D E",
          "A B D C E",
          "A C E B D",
          "A B D E C"
        ],
        "B、C 在同一层，B 先入队且先扩展 D，随后扩展 E。"
      ]
    ],
    "data-structure-4-2": [
      [
        "边权 A-B=1、B-C=2、A-C=4。该无向图的最小生成树权重为？",
        [
          "3",
          "4",
          "5",
          "7"
        ],
        "选最轻的 A-B 与 B-C 即可连通三个点，且没有环。"
      ],
      [
        "Kahn 拓扑排序的队列为空，还有顶点没有输出，说明？",
        [
          "图存在有向环",
          "所有边均为负权",
          "图恰好是树",
          "仅说明顶点名称重复"
        ],
        "剩余子图没有零入度顶点，因此其中存在有向环。"
      ]
    ],
    "data-structure-5-1": [
      [
        "升序表有 15 个不同关键字，标准折半查找命中一次最多需要比较几个关键字？",
        [
          "4",
          "3",
          "7",
          "15"
        ],
        "15 = 2⁴−1，判定树高度为 4；最深结点比较 4 次。"
      ],
      [
        "哈希函数 h(k)=k mod 7，关键字 17、24、11 中发生冲突的是？",
        [
          "17 与 24",
          "17 与 11",
          "24 与 11",
          "三者都落入同一个桶"
        ],
        "17 和 24 的余数都是 3，11 的余数是 4。"
      ]
    ],
    "data-structure-5-2": [
      [
        "标准归并排序遇到左右有序段的头部关键字相等，先取哪一项能保持稳定性？",
        [
          "左段头部",
          "右段头部",
          "任选一项",
          "向外取两个段的尾部"
        ],
        "左段元素在原序列中更靠前，优先它可保留同键元素的相对次序。"
      ],
      [
        "大顶堆堆顶和当前堆尾交换并缩小堆之后，通常如何恢复堆性质？",
        [
          "从新堆顶向下调整",
          "将原堆顶继续上浮",
          "交换两个任意叶结点",
          "对已就位区进行归并"
        ],
        "缩小后根处可能违反父结点不小于孩子的性质，从根与较大孩子比较下沉。"
      ]
    ],
    "computer-organization-1-1": [
      [
        "8 位补码中，100 + 40 的模 256 结果按有符号数解释为？",
        [
          "−116，发生溢出",
          "140，不溢出",
          "−116，不溢出",
          "127，发生饱和"
        ],
        "140 的低 8 位为 10001100，补码解释为 140−256=−116。两个正数相加得到负号，发生溢出。"
      ],
      [
        "8 位补码 11111011 表示的十进制数是？",
        [
          "−5",
          "−4",
          "−123",
          "251"
        ],
        "无符号值为 251；最高位为 1，计算 251−256=−5。"
      ]
    ],
    "computer-organization-1-2": [
      [
        "正规 IEEE 754 单精度数的阶码字段为 131，其实际指数是？",
        [
          "4",
          "3",
          "131",
          "−4"
        ],
        "单精度阶码采用 127 的偏置，计算 131−127=4。"
      ],
      [
        "普通偶校验对于任意两个位同时翻转的情况，结果如何？",
        [
          "不能检出",
          "能检出并定位两位",
          "能检出但不能纠正",
          "能纠正一位"
        ],
        "两个位翻转会改变两次奇偶性，校验位检查只观察最终奇偶性。"
      ]
    ],
    "computer-organization-2-1": [
      [
        "按字节编址，Cache 块大小 16 B、共有 8 组。地址 0xB4 的组号与块内偏移是？",
        [
          "组 3，偏移 4",
          "组 4，偏移 3",
          "组 11，偏移 4",
          "组 3，偏移 11"
        ],
        "块号为 0xB=11，11 mod 8=3；低 4 位为 4。"
      ],
      [
        "命中时间 2 ns、命中率 90%、额外缺失代价 30 ns，平均访问时间是多少？",
        [
          "5 ns",
          "3.2 ns",
          "32 ns",
          "2.2 ns"
        ],
        "平均时间 = 2 + (1−0.9)×30 = 5 ns。"
      ]
    ],
    "computer-organization-2-2": [
      [
        "页大小 256 字节，虚拟地址 0x345 对应页 3，若页框号为 5，则物理地址是？",
        [
          "0x545",
          "0x345",
          "0x503",
          "0x845"
        ],
        "页内偏移为 0x45，物理页框基址为 0x500，共为 0x545。"
      ],
      [
        "磁盘转速 6000 rpm，按半圈估算，平均旋转延迟是多少？",
        [
          "5 ms",
          "10 ms",
          "0.5 ms",
          "60 ms"
        ],
        "每分钟转 6000 圈，每圈 10 ms，平均等半圈为 5 ms。"
      ]
    ],
    "computer-organization-3-1": [
      [
        "16 位固定长度指令含两个各 5 位的地址字段，其操作码最多编码多少种？",
        [
          "64",
          "32",
          "1024",
          "6"
        ],
        "操作码剩 16−10=6 位，共有 2⁶ 种编码。"
      ],
      [
        "间接寻址中，指令字段是 12，M[12]=20，M[20]=77。取到的操作数是多少？",
        [
          "77",
          "20",
          "12",
          "32"
        ],
        "第一次访存取有效地址 20，第二次从该地址读取操作数 77。"
      ]
    ],
    "computer-organization-3-2": [
      [
        "取指时，存放要访问的主存地址的寄存器是？",
        [
          "MAR",
          "MDR",
          "IR",
          "ACC"
        ],
        "MAR 向主存提供地址；MDR 与存储器交换数据，IR 保存指令内容。"
      ],
      [
        "PC 按取指过程更新后，通常指向哪里？",
        [
          "下一条待取指令",
          "当前指令的操作码字段",
          "当前数据的内存值",
          "ALU 的结果寄存器"
        ],
        "PC 保存将要取的指令地址。顺序执行时它按当前指令长度前移。"
      ]
    ],
    "computer-organization-4-1": [
      [
        "执行 LW x3,4(x1)，且 x1=8。ALU 产生的有效地址是多少？",
        [
          "12",
          "4",
          "8",
          "3"
        ],
        "字读取的有效地址用基址寄存器 x1 与偏移 4 相加得到。"
      ],
      [
        "存储字指令 SW 应当使能哪条写路径？",
        [
          "数据内存写入",
          "通用目的寄存器写回",
          "指令存储器写入",
          "清空程序计数器"
        ],
        "存储指令将源寄存器值写入数据存储器，不写回通用目的寄存器。"
      ]
    ],
    "computer-organization-4-2": [
      [
        "无停顿的五级等时流水线顺序执行 6 条指令，从第一条进入到最后一条完成共多少周期？",
        [
          "10",
          "6",
          "11",
          "30"
        ],
        "第一条花 5 周期填充并完成，其余 5 条每周期完成一条，共 10 周期。"
      ],
      [
        "后一条指令需要前一条指令尚未产生的寄存器结果，这是哪类相关？",
        [
          "RAW",
          "WAW",
          "WAR",
          "结构冲突"
        ],
        "先有写、后有读的语义要求读到最新值，是 Read After Write。"
      ]
    ],
    "computer-organization-5-1": [
      [
        "数据总线每拍传 8 字节、时钟 100 MHz、每周期一拍，忽略开销的带宽是多少？",
        [
          "800 MB/s",
          "100 MB/s",
          "80 MB/s",
          "12.5 MB/s"
        ],
        "8 B × 100×10⁶ 次/s = 800×10⁶ B/s。"
      ],
      [
        "固定优先级仲裁中，高优先级设备持续提出请求时，低优先级设备可能遇到什么？",
        [
          "饥饿",
          "页表越界",
          "链路乱序",
          "进位溢出"
        ],
        "固定优先级可反复把总线给高优先级请求；轮询可改善等待公平性。"
      ]
    ],
    "computer-organization-5-2": [
      [
        "DMA 成块搬运时，CPU 通常在哪两个阶段直接参与？",
        [
          "配置控制器与处理完成通知",
          "逐字读设备并搬运到内存",
          "为每个数据位产生时钟",
          "只负责移动磁头"
        ],
        "CPU 设置传输参数，块内数据由控制器搬运，结束后通常通过中断通知 CPU。"
      ],
      [
        "程序查询式 I/O 在设备尚未就绪时的主要特点是？",
        [
          "CPU 反复读取状态，可能忙等",
          "由 DMA 自动把整块送入内存",
          "每条指令都触发缺页",
          "设备不需要状态寄存器"
        ],
        "CPU 循环询问设备状态，未就绪时占用 CPU 执行这些查询。"
      ]
    ],
    "operating-system-1-1": [
      [
        "运行进程主动请求等待未完成的 I/O，转入什么状态？",
        [
          "阻塞",
          "就绪",
          "新建",
          "终止"
        ],
        "等待事件完成时暂时无法继续执行；I/O 完成后通常先进入就绪。"
      ],
      [
        "同一进程的线程通常共享什么？",
        [
          "进程地址空间",
          "各自的栈顶指针",
          "各自的程序计数器",
          "每次调度时各自的寄存器快照"
        ],
        "线程共享进程资源；每个线程仍需自己的执行上下文和栈。"
      ]
    ],
    "operating-system-1-2": [
      [
        "进程到达时刻为 2，服务时间为 3，完成时刻为 8。带权周转时间是？",
        [
          "2",
          "6",
          "8/3",
          "1"
        ],
        "周转时间=8−2=6，带权周转时间=6/3=2。"
      ],
      [
        "时间片轮转中，运行进程尚未结束但时间片用完，通常如何处理？",
        [
          "进入就绪队列尾部",
          "进入阻塞队列",
          "终止并释放全部资源",
          "立即优先再次运行"
        ],
        "时间片到期是抢占而非阻塞，进程仍可执行，因此回到就绪队列。"
      ]
    ],
    "operating-system-2-1": [
      [
        "有界缓冲容量为 5，初始为空。empty、full 和 mutex 的初始值分别是？",
        [
          "5、0、1",
          "0、5、1",
          "1、5、0",
          "5、1、0"
        ],
        "empty 数空槽，full 数已占槽，mutex 为互斥锁。"
      ],
      [
        "生产者通常为什么要先申请 empty，再申请 mutex？",
        [
          "避免持锁等待空槽而妨碍消费者释放空槽",
          "这样生产永远不会阻塞",
          "避免时钟中断",
          "保证每次生产写入多个槽"
        ],
        "若生产者先持有互斥锁再等空槽，消费者进不了临界区释放空槽。"
      ]
    ],
    "operating-system-2-2": [
      [
        "银行家算法中 Need 向量的计算是？",
        [
          "Max − Allocation",
          "Allocation − Available",
          "Available + Allocation",
          "Max − Available"
        ],
        "Need 表示距该进程最大需求尚缺的资源。"
      ],
      [
        "Work=(2,1)，某进程 Need=(1,1)，Allocation=(2,0)。试运行该进程完成后，Work 变为？",
        [
          "(4,1)",
          "(3,2)",
          "(1,0)",
          "(2,0)"
        ],
        "Need 不超过 Work，完成后回收原来占用的 Allocation，Work 增加 (2,0)。"
      ]
    ],
    "operating-system-3-1": [
      [
        "页面大小 4 KiB，逻辑地址为 0x2345。页号和页内偏移是？",
        [
          "页号 2，偏移 0x345",
          "页号 3，偏移 0x245",
          "页号 0x23，偏移 0x45",
          "页号 0，偏移 0x2345"
        ],
        "4 KiB = 2¹² 字节，低 12 位是 0x345，高位是 2。"
      ],
      [
        "某段基址 1000、段长 200，段内偏移为 200，应当如何处理？",
        [
          "越界，不能形成合法物理地址",
          "得到物理地址 1200",
          "得到物理地址 1199",
          "因回绕得到 1000"
        ],
        "长度为 200 的段合法偏移是 0 到 199，等于段长已经越界。"
      ]
    ],
    "operating-system-3-2": [
      [
        "3 个空页框，访问串 1、2、3、1、4，按 FIFO 置换时，访问 4 淘汰哪一页？",
        [
          "1",
          "2",
          "3",
          "不淘汰"
        ],
        "页 1 最早装入，后续命中不会更新 FIFO 的装入次序。"
      ],
      [
        "对同一个访问串，增加页框数后缺页反而可能增加。该现象典型见于？",
        [
          "FIFO",
          "LRU",
          "OPT",
          "首次适配"
        ],
        "Belady 异常可出现在 FIFO 中，LRU 与 OPT 的栈性质避免了该现象。"
      ]
    ],
    "operating-system-4-1": [
      [
        "采用 inode 的文件系统中，普通目录项典型保存的是？",
        [
          "文件名与 inode 编号的对应",
          "文件全部内容",
          "进程控制块",
          "页面置换序列"
        ],
        "目录项负责由路径名查到 inode；文件元数据和块指针由 inode 保存。"
      ],
      [
        "解析绝对路径 /home/notes/a 时，一般从哪里开始查目录项？",
        [
          "根目录",
          "当前工作目录",
          "最新打开的文件",
          "任意空闲块"
        ],
        "绝对路径以 / 开始，查找依次经过根目录、home、notes。"
      ]
    ],
    "operating-system-4-2": [
      [
        "空闲块号为 1、2、4、5、7、8，要求连续分配 3 个数据块，结果怎样？",
        [
          "失败，没有三个连续空闲块",
          "分配 1、2、4",
          "分配 4、5、7",
          "分配 7、8、9"
        ],
        "空闲块总数足够，但每段连续空闲区只有两个块。"
      ],
      [
        "单级索引分配模型中，一个文件有 5 个数据块并且需要独占一个索引块。至少分配多少块？",
        [
          "6",
          "5",
          "4",
          "10"
        ],
        "索引块存储映射表，和五个实际承载文件数据的块分开。"
      ]
    ],
    "operating-system-5-1": [
      [
        "单缓冲模型中，设备刚把一块数据写入缓冲，CPU 何时允许设备覆盖该缓冲？",
        [
          "CPU 把旧数据从缓冲复制出去以后",
          "设备刚写完就可覆盖",
          "CPU 尚未取得旧数据之前",
          "设备提出 DMA 请求以后必定可以"
        ],
        "只要原数据已安全转移到工作区，原缓冲槽便可再次写入。"
      ],
      [
        "双缓冲比单缓冲更容易提高吞吐，直接原因是？",
        [
          "一槽等待或被处理时，设备还能填另一槽",
          "总块数永远减半",
          "CPU 时钟频率随缓冲数翻倍",
          "每次复制都变为零成本"
        ],
        "独立槽位允许 I/O 与处理不同块更好地重叠。"
      ]
    ],
    "operating-system-5-2": [
      [
        "初始磁头 50，请求依次为 10、60、70。SSTF 首先服务哪个柱面？",
        [
          "60",
          "10",
          "70",
          "50"
        ],
        "到这三个柱面的距离分别是 40、10、20，60 最近。"
      ],
      [
        "磁头依次移动 50→60→70→10，总寻道距离是多少？",
        [
          "80",
          "40",
          "60",
          "120"
        ],
        "每段取绝对差：10+10+60=80。"
      ]
    ],
    "computer-network-1-1": [
      [
        "1000 字节分组在 1 Mb/s 的链路上发送，需要的发送时延是多少？",
        [
          "8 ms",
          "1 ms",
          "80 ms",
          "0.8 ms"
        ],
        "1000 字节为 8000 位，除以 10⁶ bit/s，得到 0.008 s。"
      ],
      [
        "在链路速率不变的情况下，只增大物理传输距离，直接增大哪一项？",
        [
          "传播时延",
          "单个固定长度分组的发送时延",
          "分组中的首部字节数",
          "链路的帧差错校验字段长度"
        ],
        "传播时延由距离与传播速度决定，发送时延由数据位数和链路速率决定。"
      ]
    ],
    "computer-network-1-2": [
      [
        "理想无噪声低通信道带宽 3 kHz，信号有 4 个不同电平。奈奎斯特最高数据率是多少？",
        [
          "12 kb/s",
          "6 kb/s",
          "3 kb/s",
          "24 kb/s"
        ],
        "2B log₂M=2×3000×2=12000 bit/s。"
      ],
      [
        "曼彻斯特编码的定时信息主要来自什么？",
        [
          "每个比特区间中间固定有一次电平跳变",
          "所有比特的幅度恒为零",
          "每个字节只能有一个跳变",
          "在每个分组末尾增大电压"
        ],
        "位中间的跳变可供接收端提取时钟。"
      ]
    ],
    "computer-network-2-1": [
      [
        "生成多项式的二进制表示为 10011，CRC 校验位长度为多少？",
        [
          "4 位",
          "5 位",
          "3 位",
          "16 位"
        ],
        "最高项次数为 4，模 2 除法余数用 4 位表示。"
      ],
      [
        "3 位循环序号下，标准后退 N 帧发送窗口最多为多少？",
        [
          "7",
          "8",
          "4",
          "3"
        ],
        "序号空间有 8 个值，GBN 发送窗口上限为 2³−1，以区分新旧帧。"
      ]
    ],
    "computer-network-2-2": [
      [
        "交换机从端口 2 收到源 MAC 为 A 的帧，会学习哪一项？",
        [
          "A 对应入端口 2",
          "目的 MAC 对应入端口 2",
          "把 A 记为默认网关",
          "把来源 IP 写进 ARP 代理表"
        ],
        "交换机从源地址学习端口，从目的地址决定转发方向。"
      ],
      [
        "入端口属于 VLAN 10，收到未知目的单播。通常如何转发？",
        [
          "在 VLAN 10 中向其余合适端口泛洪",
          "所有 VLAN 同时泛洪",
          "只发回入端口",
          "在交换机内将目的 MAC 改成本机"
        ],
        "同一 VLAN 属于同一广播域，未知单播不会因此跨到别的 VLAN。"
      ]
    ],
    "computer-network-3-1": [
      [
        "192.0.2.137/26 的网络号是？",
        [
          "192.0.2.128",
          "192.0.2.0",
          "192.0.2.137",
          "192.0.2.192"
        ],
        "最后一个字节每 64 为一块，137 落在 128–191。"
      ],
      [
        "正常广播子网中，/27 的可用主机地址数通常是？",
        [
          "30",
          "32",
          "31",
          "62"
        ],
        "主机位有 5 位，共 32 个地址；保留网络地址和广播地址后为 30。"
      ]
    ],
    "computer-network-3-2": [
      [
        "主机判断目的 IP 不在本地链路，下一跳是默认网关。发送前 ARP 查询哪个 IP？",
        [
          "默认网关 IP",
          "远端服务器 IP",
          "本机回环地址",
          "DNS 服务器 IP"
        ],
        "本链路帧先交给网关，ARP 解析网关的链路层地址；IP 目的地址仍是远端。"
      ],
      [
        "目的地址同时匹配 0.0.0.0/0、192.0.2.0/24 与 192.0.2.128/26。应优先哪条？",
        [
          "192.0.2.128/26",
          "0.0.0.0/0",
          "192.0.2.0/24",
          "把分组复制并同时发送三条"
        ],
        "三条都匹配时，优先前缀长度更长的 /26。"
      ]
    ],
    "computer-network-4-1": [
      [
        "一个 TCP 段从序号 500 开始，连续收到它携带的 120 字节，无缺口。累计 ACK 应为？",
        [
          "620",
          "619",
          "501",
          "120"
        ],
        "ACK 表示下一期望字节的序号，500+120=620。"
      ],
      [
        "相比 TCP，UDP 在传输层提供的是？",
        [
          "无连接的数据报服务",
          "有序且必达的字节流",
          "连接建立后三次握手",
          "基于累计 ACK 的重传"
        ],
        "UDP 不建立传输连接，不自行提供重传、去重和有序交付。"
      ]
    ],
    "computer-network-4-2": [
      [
        "忽略已在途数据，cwnd 为 12 MSS、rwnd 为 7 MSS，发送窗口上限是多少？",
        [
          "7 MSS",
          "12 MSS",
          "19 MSS",
          "5 MSS"
        ],
        "同时受接收窗口和拥塞窗口限制，取较小者。"
      ],
      [
        "在教材中的经典 TCP 慢启动模型，确认充分且未触及门限时，cwnd 随 RTT 的增长趋势是？",
        [
          "近似指数增长",
          "每轮固定减 1",
          "始终等于接收窗口",
          "每轮固定增加 1 MSS"
        ],
        "慢启动尽管名为慢，充分确认时每轮近似翻倍；拥塞避免才按近似线性增长。"
      ]
    ],
    "computer-network-5-1": [
      [
        "客户端把 DNS 请求交给递归解析器后，常见情况下谁向根、顶级域和权威服务器逐级查询？",
        [
          "递归解析器",
          "浏览器必须直接查询三类服务器",
          "HTTP 服务器",
          "链路层交换机"
        ],
        "递归解析器替客户端得出最终结果，逐级查询通常是迭代的。"
      ],
      [
        "HTTP/1.1 的持久连接对同一服务器的多个串行请求有什么作用？",
        [
          "可复用 TCP 连接，减少重复握手",
          "把所有响应改成 UDP",
          "使 HTTP 请求不再需要方法",
          "保证启用流水线并行"
        ],
        "持久连接允许重复使用底层连接，但是否并行或流水线发送是另一项机制。"
      ]
    ],
    "computer-network-5-2": [
      [
        "从发件端提交邮件并在邮件服务器之间传递，使用的典型协议是？",
        [
          "SMTP",
          "IMAP",
          "POP3",
          "FTP"
        ],
        "SMTP 用于提交与转发；POP3 和 IMAP 用于接收方读取或同步邮件。"
      ],
      [
        "被动 FTP 中，建立数据连接的发起方是谁？",
        [
          "客户端",
          "服务器",
          "DNS 解析器",
          "双方都只能等待对方主动"
        ],
        "被动模式下服务端告知数据端口，客户端主动连接；主动模式则由服务端连接客户端。"
      ]
    ]
  }
};
