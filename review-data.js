"use strict";

// Generated from the public tells-408 course seed.
const reviewData = {
  "sourceBlob": "08825f5366dae218926a4286759c2b93a7d237b5",
  "questionBlob": "714596fdfdbaec4e0d0fae39c2027dc6e0452fa6",
  "writtenBlob": "dee031d6affc95df40f9dad2e767ac419fe922d7",
  "guideBlob": "5f42e3689e3171de0168387ccc319231e165ef68",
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
      ],
      [
        "递归式 T(n)=2T(n/2)+n，T(1)=Θ(1)，其时间复杂度为？",
        [
          "Θ(n log n)",
          "Θ(log n)",
          "Θ(n)",
          "Θ(n²)"
        ],
        "递归树每层总工作量为 n，有 Θ(log n) 层。"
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
      ],
      [
        "折半插入排序与直接插入排序相比，哪一项仍可能达到平方量级？",
        [
          "元素移动次数",
          "二分定位的比较总次数",
          "额外顺序表容量",
          "递归调用深度"
        ],
        "折半只减少定位比较次数，在逆序输入上仍要逐项移动已有元素。"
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
      ],
      [
        "Cache 的块大小和总行数均固定，把直接映射改为两路组相联，哪个字段会少 1 位？",
        [
          "组索引",
          "块内偏移",
          "主存地址总长度",
          "Tag"
        ],
        "总行数固定，路数翻倍时组数减半。块大小不变，Tag 反而多 1 位。"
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
      ],
      [
        "单发射五级流水线中，执行 n 条指令的理想周期数为 n+4。额外发生 3 次、每次 1 周期的停顿后，周期数为？",
        [
          "n+7",
          "n+3",
          "n+4",
          "3n+4"
        ],
        "三个不重叠的停顿各向总周期数增加 1。"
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
  },
  "written": {
    "calculations": [
      {
        "id": "calc-ds-loops",
        "topic": "data-structure-1-1",
        "title": "双层循环计数",
        "stem": "外层 i 从 1 到 12，内层 j 从 1 到 i，每轮只执行一次基本操作。",
        "parts": [
          {
            "prompt": "基本操作共执行多少次？",
            "points": 4,
            "answer": 78
          }
        ],
        "explanation": "求等差数列和 1+2+…+12=12×13/2=78。"
      },
      {
        "id": "calc-ds-array",
        "topic": "data-structure-1-2",
        "title": "顺序存储地址",
        "stem": "一个从下标 0 开始的顺序数组，基址为 1200，每项 8 字节。",
        "parts": [
          {
            "prompt": "下标 17 的元素首地址是多少？",
            "points": 4,
            "answer": 1336
          }
        ],
        "explanation": "首地址为 1200+17×8=1336。"
      },
      {
        "id": "calc-ds-list",
        "topic": "data-structure-2-1",
        "title": "顺序表位移",
        "stem": "长度变更前为 18，从 0 起编号。先在下标 5 插入一个元素，再删除新表的下标 12。",
        "parts": [
          {
            "prompt": "插入时移动多少个旧元素？",
            "points": 2,
            "answer": 13
          },
          {
            "prompt": "删除时移动多少个后续元素？",
            "points": 2,
            "answer": 6
          }
        ],
        "explanation": "插入移动原下标 5～17 共 13 项。删除时长度为 19，下标 13～18 共 6 项左移。"
      },
      {
        "id": "calc-ds-queue",
        "topic": "data-structure-2-2",
        "title": "循环队列",
        "stem": "容量为 12 的数组中，front=9、rear=3。rear 指向下一入队槽，留一个空槽判满。",
        "parts": [
          {
            "prompt": "当前实际元素数？",
            "points": 2,
            "answer": 6
          },
          {
            "prompt": "还能入队多少个元素才满？",
            "points": 2,
            "answer": 5
          }
        ],
        "explanation": "元素数为 (3−9+12) mod 12=6；有效容量是 11，还可入队 5 项。"
      },
      {
        "id": "calc-ds-huffman",
        "topic": "data-structure-3-2",
        "title": "求哈夫曼 WPL",
        "stem": "给定四个叶权值 2、4、8、10，构造二叉哈夫曼树。",
        "parts": [
          {
            "prompt": "最小带权路径长度？",
            "points": 4,
            "answer": 44
          }
        ],
        "explanation": "合并 2+4=6、6+8=14、10+14=24。各合并权之和 6+14+24=44。"
      },
      {
        "id": "calc-ds-graph",
        "topic": "data-structure-4-1",
        "title": "由度恢复边数",
        "stem": "一个无向简单图有六个顶点，度分别为 3、3、2、2、1、1。",
        "parts": [
          {
            "prompt": "有多少条边？",
            "points": 4,
            "answer": 6
          }
        ],
        "explanation": "度数之和是 12，每条边给两个端点各贡献 1，故边数为 6。"
      },
      {
        "id": "calc-ds-search",
        "topic": "data-structure-5-1",
        "title": "成功查找 ASL",
        "stem": "均匀查找 7 个不同键，折半查找按下中位数取中点，每次只计一次关键字比较。",
        "parts": [
          {
            "prompt": "成功查找 ASL，允许用分数。",
            "points": 4,
            "answer": 2.4285714285714284
          }
        ],
        "explanation": "满判定树的比较总数为 1×1+2×2+4×3=17，ASL 为 17/7。"
      },
      {
        "id": "calc-ds-sorting",
        "topic": "data-structure-5-2",
        "title": "选择排序比较次数",
        "stem": "用普通选择排序对 16 项排序，每个未排序区都扫到底。",
        "parts": [
          {
            "prompt": "关键字比较次数？",
            "points": 4,
            "answer": 120
          }
        ],
        "explanation": "逐轮比较 15、14、…、1 次，合计 16×15/2=120。"
      },
      {
        "id": "calc-co-twos",
        "topic": "computer-organization-1-1",
        "title": "补码加法",
        "stem": "6 位补码做 24+13，保留低 6 位，按有符号数解释。",
        "parts": [
          {
            "prompt": "截断结果的有符号真值？",
            "points": 4,
            "answer": -27
          }
        ],
        "explanation": "数学结果为 37，超过 6 位有符号上界 31。低 6 位无符号值 37，减 64 为 −27。"
      },
      {
        "id": "calc-co-float",
        "topic": "computer-organization-1-2",
        "title": "单精度指数",
        "stem": "一个正规 IEEE 754 单精度数，阶码字段为 10000101。",
        "parts": [
          {
            "prompt": "实际指数？",
            "points": 4,
            "answer": 6
          }
        ],
        "explanation": "10000101₂=133，正规数实际指数为 133−127=6。"
      },
      {
        "id": "calc-co-cache",
        "topic": "computer-organization-2-1",
        "title": "Cache 位段",
        "stem": "32 位字节地址，块 32 B，Cache 共 256 行、4 路组相联。",
        "parts": [
          {
            "prompt": "组索引的位数？",
            "points": 2,
            "answer": 6
          },
          {
            "prompt": "标记 Tag 的位数？",
            "points": 2,
            "answer": 21
          }
        ],
        "explanation": "共 64 组用 6 位，块偏移占 5 位，Tag 为 32−6−5=21 位。"
      },
      {
        "id": "calc-co-disk",
        "topic": "computer-organization-2-2",
        "title": "磁盘服务时延",
        "stem": "转速 7500 rpm，平均寻道 6 ms，传输用时 2 ms。旋转平均按半圈计。",
        "parts": [
          {
            "prompt": "平均服务时间（ms）？",
            "points": 4,
            "answer": 12
          }
        ],
        "explanation": "一圈 60000/7500=8 ms，平均旋转 4 ms，总计 6+4+2=12 ms。"
      },
      {
        "id": "calc-co-addr",
        "topic": "computer-organization-3-1",
        "title": "PC 相对寻址",
        "stem": "取完指令后的 PC 为 1008，有符号字节位移为 −28，按字节寻址。",
        "parts": [
          {
            "prompt": "转移的目标地址？",
            "points": 4,
            "answer": 980
          }
        ],
        "explanation": "题目已经给出取指后的 PC，直接计算 1008−28=980。"
      },
      {
        "id": "calc-co-pipe",
        "topic": "computer-organization-4-2",
        "title": "流水线周期数",
        "stem": "单发射五级流水线执行 21 条指令，发生 4 个互不重叠的单周期停顿。",
        "parts": [
          {
            "prompt": "从第一条进入到最后一条完成的周期数？",
            "points": 4,
            "answer": 29
          }
        ],
        "explanation": "理想时间为 21+5−1=25 周期，再加 4 个停顿得到 29 周期。"
      },
      {
        "id": "calc-co-bus",
        "topic": "computer-organization-5-1",
        "title": "有效总线带宽",
        "stem": "64 位总线频率为 50 MHz，一个事务占 1 周期仲裁和 4 周期数据传输，每个传输周期传一拍。",
        "parts": [
          {
            "prompt": "忽略其他开销时带宽（十进制 MB/s）？",
            "points": 4,
            "answer": 320
          }
        ],
        "explanation": "一事务在 5 周期中发送 4×8=32 B。50×32/5=320 MB/s。"
      },
      {
        "id": "calc-co-dma",
        "topic": "computer-organization-5-2",
        "title": "DMA 的 CPU 开销",
        "stem": "CPU 启动一次 DMA 用 12 周期，处理完成中断用 18 周期，设备搬运阶段耗时 300 周期且 CPU 不参与。三个阶段不重叠。",
        "parts": [
          {
            "prompt": "总耗时（周期）？",
            "points": 2,
            "answer": 330
          },
          {
            "prompt": "CPU 为该 I/O 忙碌多少周期？",
            "points": 2,
            "answer": 30
          }
        ],
        "explanation": "总耗时 12+300+18=330；CPU 只参与启动和处理完成中断，共 30。"
      },
      {
        "id": "calc-os-schedule",
        "topic": "operating-system-1-2",
        "title": "FCFS 周转",
        "stem": "A(到达0，服务4)、B(到达1，服务2)、C(到达2，服务1)，单 CPU 非抢占 FCFS。",
        "parts": [
          {
            "prompt": "B 的周转时间？",
            "points": 2,
            "answer": 5
          },
          {
            "prompt": "C 的等待时间？",
            "points": 2,
            "answer": 4
          }
        ],
        "explanation": "运行区间是 A:[0,4)、B:[4,6)、C:[6,7)。B 周转 6−1=5，C 等待 6−2=4。"
      },
      {
        "id": "calc-os-semaphore",
        "topic": "operating-system-2-1",
        "title": "有界缓冲信号量",
        "stem": "容量 8 的空缓冲，已完整执行 5 次生产、3 次消费，当前没有操作在临界区或处于等待。",
        "parts": [
          {
            "prompt": "empty 值？",
            "points": 2,
            "answer": 6
          },
          {
            "prompt": "full 值？",
            "points": 2,
            "answer": 2
          }
        ],
        "explanation": "槽内还剩 5−3=2 项，空槽数为 8−2=6。"
      },
      {
        "id": "calc-os-banker",
        "topic": "operating-system-2-2",
        "title": "释放后的 Work",
        "stem": "两个资源类型的 Work=(2,3)，进程可以完成，完成前持有 Allocation=(1,4)。",
        "parts": [
          {
            "prompt": "完成后 Work，按资源顺序填两数。",
            "points": 4,
            "answer": [
              3,
              7
            ]
          }
        ],
        "explanation": "完成后归还现有 Allocation，Work 变为 (2,3)+(1,4)=(3,7)。"
      },
      {
        "id": "calc-os-page",
        "topic": "operating-system-3-1",
        "title": "分页地址转换",
        "stem": "页大小 1024 字节，逻辑地址 2500，对应页表项的页框号为 6。",
        "parts": [
          {
            "prompt": "页内偏移（字节）？",
            "points": 2,
            "answer": 452
          },
          {
            "prompt": "物理地址（十进制）？",
            "points": 2,
            "answer": 6596
          }
        ],
        "explanation": "2500=2×1024+452。转换后为 6×1024+452=6596。"
      },
      {
        "id": "calc-os-fault",
        "topic": "operating-system-3-2",
        "title": "页框缺页估算",
        "stem": "3 个空页框，访问串 1、2、3、1、4、1，采用 FIFO。",
        "parts": [
          {
            "prompt": "缺页次数？",
            "points": 4,
            "answer": 5
          }
        ],
        "explanation": "前三次缺页，第四次访问 1 命中。4 淘汰最早装入的 1，末尾再次访问 1 又缺页。"
      },
      {
        "id": "calc-os-index",
        "topic": "operating-system-4-2",
        "title": "一级索引容量",
        "stem": "索引块 1024 B，每个块地址 4 B。数据块也为 1024 B，一个文件只用一个全索引块。",
        "parts": [
          {
            "prompt": "该文件的数据容量上限（KiB）？",
            "points": 4,
            "answer": 256
          }
        ],
        "explanation": "索引块能放 256 个指针，对应 256 个各 1 KiB 的数据块。"
      },
      {
        "id": "calc-os-buffer",
        "topic": "operating-system-5-1",
        "title": "缓冲时间线",
        "stem": "单缓冲。每块设备输入 4，CPU 复制 1、处理 3。复制完即可释放该槽，CPU 处理与设备输入可重叠。共传 3 块。",
        "parts": [
          {
            "prompt": "全部处理完成时刻？",
            "points": 4,
            "answer": 18
          }
        ],
        "explanation": "设备输入依次 0–4、5–9、10–14；相应 CPU 复制和处理结束于 8、13、18。"
      },
      {
        "id": "calc-os-disk",
        "topic": "operating-system-5-2",
        "title": "SSTF 总距离",
        "stem": "初始磁头 40，请求柱面 70、10、46、50，使用 SSTF，每轮最近请求唯一。",
        "parts": [
          {
            "prompt": "总寻道距离？",
            "points": 4,
            "answer": 90
          }
        ],
        "explanation": "顺序为 40→46→50→70→10，距离 6+4+20+60=90。"
      },
      {
        "id": "calc-cn-delay",
        "topic": "computer-network-1-1",
        "title": "两跳存储转发",
        "stem": "一个 1500 B 的完整分组经两条 2 Mb/s 链路传送。每跳传播 3 ms，忽略处理和排队。",
        "parts": [
          {
            "prompt": "端到端时延（ms）？",
            "points": 4,
            "answer": 18
          }
        ],
        "explanation": "每跳发送 12000/(2×10⁶)=6 ms，加传播 3 ms。两跳合计 18 ms。"
      },
      {
        "id": "calc-cn-capacity",
        "topic": "computer-network-1-2",
        "title": "奈奎斯特上界",
        "stem": "理想低通无噪声信道带宽为 4 kHz，信号使用 8 个电平。",
        "parts": [
          {
            "prompt": "奈奎斯特数据率上限（kb/s）？",
            "points": 4,
            "answer": 24
          }
        ],
        "explanation": "2B log₂ M = 2×4×3=24 kb/s。"
      },
      {
        "id": "calc-cn-window",
        "topic": "computer-network-2-1",
        "title": "选择重传发送窗口",
        "stem": "序号循环空间为 4 位。采用发送与接收窗口相同的标准选择重传。",
        "parts": [
          {
            "prompt": "最大窗口大小？",
            "points": 4,
            "answer": 8
          }
        ],
        "explanation": "SR 的相同发送和接收窗口上限是序号空间的一半：2⁴/2=8。"
      },
      {
        "id": "calc-cn-vlan",
        "topic": "computer-network-2-2",
        "title": "未知单播副本",
        "stem": "交换机 VLAN 10 的成员端口为 1、2、4、7，其他端口属于不同 VLAN。端口 2 收到一帧未知单播，所有成员端口均可转发。",
        "parts": [
          {
            "prompt": "向多少个端口发送副本？",
            "points": 4,
            "answer": 3
          }
        ],
        "explanation": "只向所属 VLAN 的其余端口 1、4、7 泛洪，不发回入端口。"
      },
      {
        "id": "calc-cn-cidr",
        "topic": "computer-network-3-1",
        "title": "划分等长子网",
        "stem": "把一个 /24 地址段平均划成 8 个普通广播子网。",
        "parts": [
          {
            "prompt": "新前缀长度？",
            "points": 2,
            "answer": 27
          },
          {
            "prompt": "每个子网的可用主机地址数？",
            "points": 2,
            "answer": 30
          }
        ],
        "explanation": "借 3 位做子网号，前缀变为 /27。主机位 5 位，去掉网络和广播地址后为 30。"
      },
      {
        "id": "calc-cn-tcp",
        "topic": "computer-network-4-1",
        "title": "累积确认字节",
        "stem": "接收方从序号 7000 起连续收到两段，分别含 400、600 字节，之后有一个缺口。",
        "parts": [
          {
            "prompt": "应发送的累积 ACK 值？",
            "points": 4,
            "answer": 8000
          }
        ],
        "explanation": "已连续接收 1000 B，下一期望字节序号 7000+1000=8000。"
      },
      {
        "id": "calc-cn-flow",
        "topic": "computer-network-4-2",
        "title": "可继续发送的量",
        "stem": "cwnd=15 MSS，rwnd=10 MSS，已有 6 MSS 发出尚未确认。假设无其他限制。",
        "parts": [
          {
            "prompt": "还能新发多少 MSS？",
            "points": 4,
            "answer": 4
          }
        ],
        "explanation": "发送窗口上限 min(15,10)=10 MSS，减去 6 MSS 在途，还可新发 4 MSS。"
      },
      {
        "id": "calc-cn-http",
        "topic": "computer-network-5-1",
        "title": "串行 HTTP 时延",
        "stem": "同一主机的 5 个对象用一个持久 HTTP/1.1 连接串行取得。TCP 建连耗 1 RTT，每个请求响应耗 1 RTT，忽略传输及 DNS 时间。RTT=25 ms。",
        "parts": [
          {
            "prompt": "总时延（ms）？",
            "points": 4,
            "answer": 150
          }
        ],
        "explanation": "共 1 次握手加 5 次请求响应，6 RTT，共 150 ms。"
      }
    ],
    "comprehensive": [
      {
        "id": "case-ds-bst",
        "topic": "data-structure-5-1",
        "title": "搜索树删除与范围核对",
        "stem": "按 35、20、55、10、28、42、70、46 插入一棵空二叉搜索树。随后删除 35，若结点有两个孩子则用右子树的最小键替代。",
        "parts": [
          {
            "prompt": "替代根 35 的键是什么？",
            "points": 3,
            "answer": 42
          },
          {
            "prompt": "删除后中序遍历，用空格分隔键。",
            "points": 4,
            "answer": [
              10,
              20,
              28,
              42,
              46,
              55,
              70
            ]
          },
          {
            "prompt": "用文字说明替换及删除旧后继的指针操作，并给出复杂度。",
            "points": 6,
            "answer": "在右子树沿左链找到 42；将根的键替换为 42；原 42 只有右孩子 46，将 55 的左指针接到 46。查找和删除沿树高执行，时间 O(h)。",
            "rubric": [
              "右子树沿左链找后继，2 分",
              "说明将 55 的左指针重新接到 46，2 分",
              "说明复杂度 O(h)，2 分"
            ]
          }
        ],
        "explanation": "先定位后继，再把后继原位置的唯一孩子提升。必须完成两步才能保留全部其余结点。"
      },
      {
        "id": "case-ds-heap",
        "topic": "data-structure-5-2",
        "title": "建堆与提取",
        "stem": "下标从 0 开始，数组 [4,11,7,2,9,6] 自底向上调整，得到大顶堆。再交换堆首堆尾、缩小堆并下沉堆顶一次。",
        "parts": [
          {
            "prompt": "初始建堆后的层序。",
            "points": 4,
            "answer": [
              11,
              9,
              7,
              2,
              4,
              6
            ]
          },
          {
            "prompt": "第一次提取并完成调整后的全部 6 项。",
            "points": 3,
            "answer": [
              9,
              6,
              7,
              2,
              4,
              11
            ]
          },
          {
            "prompt": "解释下沉时为什么要选择较大的孩子。",
            "points": 3,
            "answer": "父结点必须不小于两个孩子。若交换较小孩子，可能仍小于另一个孩子。用较大孩子上移，失衡只可能继续出现在下沉位置。",
            "rubric": [
              "指出父结点与两个孩子的关系，1 分",
              "解释较小孩子上移仍可能违规，1 分",
              "指出只需从下沉位置继续修复，1 分"
            ]
          }
        ],
        "explanation": "根 4 与 11 交换后，在左子树与 9 再换。提取时先就位 11，6 与 9 交换，之后 6 不小于 2 和 4。"
      },
      {
        "id": "case-ds-mst",
        "topic": "data-structure-4-2",
        "title": "最小生成树与最短路径比较",
        "stem": "无向图边权为 AB=2、AC=6、BC=1、BD=5、CD=2。按升序使用 Kruskal；同权先检查 AB。",
        "parts": [
          {
            "prompt": "最小生成树总权重？",
            "points": 3,
            "answer": 5
          },
          {
            "prompt": "从 A 到 D 的最短路径长度？",
            "points": 4,
            "answer": 5
          },
          {
            "prompt": "列出所选边，解释选边停止条件及最短路和最小生成树的目标区别。",
            "points": 6,
            "answer": "选 BC、AB、CD，四个顶点已由三条无环边连通。最小生成树最小化整棵树的边权和；最短路径最小化某起点到某终点的路径权重。",
            "rubric": [
              "列出三条正确的边，2 分",
              "说明达到 n−1 条无环边并连通，2 分",
              "准确区分两个优化目标，2 分"
            ]
          }
        ],
        "explanation": "A→B→C→D 的权为 2+1+2=5；这组边在此例恰好也是最小生成树。"
      },
      {
        "id": "case-ds-traversal",
        "topic": "data-structure-3-1",
        "title": "由两序列还原树",
        "stem": "结点键互不相同。先序为 8、4、2、6、12、10、14，中序为 2、4、6、8、10、12、14。",
        "parts": [
          {
            "prompt": "还原后给出后序序列。",
            "points": 5,
            "answer": [
              2,
              6,
              4,
              10,
              14,
              12,
              8
            ]
          },
          {
            "prompt": "说明每轮如何用先序与中序切出左右子树。",
            "points": 5,
            "answer": "取先序首项作为根，在中序定位该值并以此切开左右子树。左中序的长度就是左子树结点数，用它切分先序中根之后的左右段，递归处理。",
            "rubric": [
              "用先序首项定根，1 分",
              "用中序位置划分两个子树，2 分",
              "按左子树长度切分先序并递归，2 分"
            ]
          }
        ],
        "explanation": "根是 8，左根 4，右根 12；两侧各有两个叶子。后序按左、右、根输出。"
      },
      {
        "id": "case-co-cache",
        "topic": "computer-organization-2-1",
        "title": "组相联 Cache 联合计算",
        "stem": "16 位字节地址，块大小 16 B，Cache 有 4 组、每组 2 路，初始为空，采用 LRU。访问地址 0x00、0x40、0x00、0x80、0x40。命中耗时 2 ns，额外缺失代价为 20 ns。",
        "parts": [
          {
            "prompt": "Tag 字段位数？",
            "points": 2,
            "answer": 10
          },
          {
            "prompt": "共命中多少次？",
            "points": 3,
            "answer": 1
          },
          {
            "prompt": "平均访问时间（ns）？",
            "points": 3,
            "answer": 18
          },
          {
            "prompt": "解释访问 0x80 时为何淘汰某一行。",
            "points": 2,
            "answer": "这些地址都属于组 0。访问第三项 0x00 更新近期性，0x40 所在行成为最久未使用；0x80 缺失时淘汰 0x40。",
            "rubric": [
              "知道这些块映射到同组，1 分",
              "说明 0x00 刷新后替换 0x40，1 分"
            ]
          }
        ],
        "explanation": "偏移 4 位、组号 2 位。命中序列为缺失、缺失、命中、缺失、缺失，平均 2+4/5×20=18 ns。"
      },
      {
        "id": "case-co-pipeline",
        "topic": "computer-organization-4-2",
        "title": "流水线与加载使用相关",
        "stem": "单发射五级流水线，理想每级 1 周期。指令顺序为 LD R1,[R0]；ADD R2,R1,R0；SUB R3,R2,R0。无结构冒险，有完整转发，加载结果在 MEM 末可用，ALU 结果在 EX 末可用。",
        "parts": [
          {
            "prompt": "全序列最终完成的总周期数？",
            "points": 4,
            "answer": 8
          },
          {
            "prompt": "ADD 进入 EX 的周期编号（第一个 IF 为 1）？",
            "points": 4,
            "answer": 5
          },
          {
            "prompt": "说明为何 LOAD→ADD 与 ADD→SUB 所需 RAW 停顿数不同。",
            "points": 5,
            "answer": "LOAD 在第 4 周期 MEM 末才产生数据，ADD 原计划第 4 周期 EX，需要停顿到第 5 周期。ADD 在第 5 周期 EX 末产生结果，SUB 第 6 周期进入 EX 时可接受转发，无额外停顿。",
            "rubric": [
              "指出加载数据在 MEM 末可用，2 分",
              "解释加载使用停顿 1 周期，1 分",
              "解释 ALU 结果可在下一周期转发，2 分"
            ]
          }
        ],
        "explanation": "理想为 3+4=7 周期，加一次加载使用停顿为 8 周期。"
      },
      {
        "id": "case-co-tlb",
        "topic": "computer-organization-2-2",
        "title": "TLB、页表与物理地址",
        "stem": "虚拟地址按字节编号，页大小 1 KiB。页表中 VPN 0→PFN 7、VPN 1→PFN 3、VPN 2 为已映射虚页但当前不在内存。TLB 初始为空，容量 2，先访问逻辑地址 1536、12、1024、2048。",
        "parts": [
          {
            "prompt": "第一次访问的物理地址（十进制）？",
            "points": 3,
            "answer": 3584
          },
          {
            "prompt": "四次访问中 TLB 命中多少次？",
            "points": 3,
            "answer": 1
          },
          {
            "prompt": "解释第四次访问、缺页处理以及是否应当立即填入 TLB。",
            "points": 4,
            "answer": "2048 属于 VPN 2，页当前不在内存，触发缺页。由操作系统使所需页进入某个页框，更新页表；只有有效映射确定并恢复访问后才能用该映射缓存到 TLB。",
            "rubric": [
              "正确指出 VPN 2 与缺页，2 分",
              "说明先建立有效页框映射再填 TLB，2 分"
            ]
          }
        ],
        "explanation": "1536=1×1024+512，物理地址为 3×1024+512=3584。第三次重用 VPN 1，第四次缺页。"
      },
      {
        "id": "case-co-io",
        "topic": "computer-organization-5-2",
        "title": "块读传输方式比较",
        "stem": "盘读取 512 个 32 位字。每字总线传输用 3 周期。逐字中断额外消耗 CPU 12 周期/字，且 CPU 执行传输；DMA 由控制器执行总线传输，CPU 设置 30 周期、完成中断 40 周期。传输和额外开销按不重叠计。",
        "parts": [
          {
            "prompt": "DMA 占用 CPU 的周期数？",
            "points": 3,
            "answer": 70
          },
          {
            "prompt": "逐字中断方式的 CPU 忙碌周期数？",
            "points": 3,
            "answer": 7680
          },
          {
            "prompt": "DMA 总经过时间（周期）？",
            "points": 3,
            "answer": 1606
          },
          {
            "prompt": "说明 DMA 的数据路径以及何时需要 CPU。",
            "points": 4,
            "answer": "设备控制器通过获准的总线，在设备和主存之间直接成块交换数据。CPU 用于配置方向、地址与计数，完成后处理中断。",
            "rubric": [
              "说明设备与主存之间由控制器搬运，2 分",
              "说明启动配置与完成中断，2 分"
            ]
          }
        ],
        "explanation": "逐字方式为 512×(12+3)=7680。DMA 经过 512×3+30+40=1606，只有设置和结束开销计入 CPU 忙碌。"
      },
      {
        "id": "case-os-rr",
        "topic": "operating-system-1-2",
        "title": "轮转调度与等待",
        "stem": "A(0,5)、B(1,3)、C(2,2)，括号内为到达和服务时长。轮转时间片为 2；若新到达与时间片用尽同时发生，新到达进程先入队。",
        "parts": [
          {
            "prompt": "按 A、B、C 顺序给出完成时刻。",
            "points": 4,
            "answer": [
              10,
              9,
              6
            ]
          },
          {
            "prompt": "写出执行区间，并说明怎样由完成时刻得到 B 的等待时间。",
            "points": 3,
            "answer": "A 0–2，B 2–4，C 4–6，A 6–8，B 8–9，A 9–10。B 的等待为 9−1−3=5。",
            "rubric": [
              "区间及到达时刻顺序正确，2 分",
              "等待时间公式与 B 的结果正确，1 分"
            ]
          }
        ],
        "explanation": "时刻 2 先将 C 放入队，再把 A 放回队尾，因此 B、C 先于 A 的第二个片段执行。"
      },
      {
        "id": "case-os-banker",
        "topic": "operating-system-2-2",
        "title": "试分配与安全序列",
        "stem": "两种资源。Available=(2,1)；P0 的 Allocation=(1,0)、Max=(3,1)；P1 的 Allocation=(1,1)、Max=(2,2)。P1 请求 (1,0)。",
        "parts": [
          {
            "prompt": "试分配后 P1 的 Need 向量。",
            "points": 2,
            "answer": [
              0,
              1
            ]
          },
          {
            "prompt": "P1 完成并释放资源后，Work 向量是多少？",
            "points": 3,
            "answer": [
              3,
              2
            ]
          },
          {
            "prompt": "说明此请求是否可批准并写出安全序列。",
            "points": 3,
            "answer": "请求不超过其 Need=(1,1) 和 Available=(2,1)，试分配后 Available=(1,1)。可以先完成 P1，释放后再完成 P0，所以安全序列 P1→P0，可批准。",
            "rubric": [
              "核对请求与当前 Need、Available 的约束，1 分",
              "给出 P1→P0 的安全序列与批准结论，2 分"
            ]
          }
        ],
        "explanation": "P1 释放的是试分配后已经占用的 (2,1)，要加在试分配后的 Work=(1,1) 上。"
      },
      {
        "id": "case-os-fifo",
        "topic": "operating-system-3-2",
        "title": "比较 FIFO 与 LRU",
        "stem": "有 3 个空页框，页面访问串为 1、2、3、1、4、1，缺页时分别使用 FIFO、LRU。",
        "parts": [
          {
            "prompt": "FIFO 的缺页总数。",
            "points": 2,
            "answer": 5
          },
          {
            "prompt": "LRU 的缺页总数。",
            "points": 2,
            "answer": 4
          },
          {
            "prompt": "说明两种算法在访问 4 时各淘汰哪一页，并解释原因。",
            "points": 3,
            "answer": "FIFO 淘汰 1，因为它最早装入，命中不会改装入时间。LRU 淘汰 2，因为 1 刚用过，2 比 3 更久没用。",
            "rubric": [
              "给出 FIFO 受装入时间控制、淘汰 1，1 分",
              "给出 LRU 淘汰 2 及最近访问的理由，2 分"
            ]
          }
        ],
        "explanation": "最后再次访问 1 时，FIFO 已把它换掉产生一次额外缺页，而 LRU 下 1 仍在页框中。"
      },
      {
        "id": "case-os-buffer",
        "topic": "operating-system-5-1",
        "title": "单缓冲的 I/O 联合推演",
        "stem": "一个设备按序输入三块，每块输入 5 ms；CPU 每块复制 1 ms 后处理 4 ms，CPU 复制和处理串行。使用单缓冲，复制结束即可重用该槽，设备和 CPU 可以重叠。",
        "parts": [
          {
            "prompt": "第二块输入的开始时刻（ms）。",
            "points": 2,
            "answer": 6
          },
          {
            "prompt": "三块全部处理完的时刻（ms）。",
            "points": 3,
            "answer": 22
          },
          {
            "prompt": "列出第三块输入、复制、处理区间，并解释为何不必等前一块处理完才开始输入。",
            "points": 3,
            "answer": "第三块输入 12–17，复制 17–18，处理 18–22。复制结束即释放那个缓冲槽；CPU 此后从用户区处理，不再占用设备输入槽。",
            "rubric": [
              "三阶段区间正确，2 分",
              "说明复制与处理对缓冲槽的占用区别，1 分"
            ]
          }
        ],
        "explanation": "第一块输入 0–5，复制 5–6，处理 6–10；第二块输入 6–11，复制 11–12，处理 12–16；第三块在 22 ms 完成。"
      },
      {
        "id": "case-cn-subnet",
        "topic": "computer-network-3-1",
        "title": "子网划分与下一跳",
        "stem": "将 192.0.2.0/24 平均划分成 4 个普通路由子网，按地址从小到大编号 0～3。路由表额外有 192.0.2.128/25 直连与 192.0.2.128/26 经 10.0.0.1 两项。",
        "parts": [
          {
            "prompt": "子网 2 的前缀长度。",
            "points": 2,
            "answer": 26
          },
          {
            "prompt": "普通子网的可用主机数。",
            "points": 2,
            "answer": 62
          },
          {
            "prompt": "目标为 192.0.2.145 时选择哪条路由？说明链路层解析哪个地址以及 IP 目的地址。",
            "points": 5,
            "answer": "两个前缀均匹配，使用更长的 192.0.2.128/26，下一跳是 10.0.0.1。ARP 解析该下一跳，IP 目的地址仍是 192.0.2.145。",
            "rubric": [
              "指出最长前缀 /26，2 分",
              "正确说明 ARP 查下一跳，2 分",
              "说明 IP 目的不变，1 分"
            ]
          }
        ],
        "explanation": "每块 64 地址，子网 2 为 128–191。/26 比 /25 更具体。"
      },
      {
        "id": "case-cn-tcp",
        "topic": "computer-network-4-1",
        "title": "TCP 序号、窗口和缺口",
        "stem": "连接已建立，接收端期望序号 3000。发送端 cwnd=1000 B、rwnd=800 B，当前无在途数据。分两段发送长度各 400 B 的连续数据；第一段丢失，第二段到达且被缓存，不考虑 SACK。",
        "parts": [
          {
            "prompt": "初始可发送上限（字节）。",
            "points": 2,
            "answer": 800
          },
          {
            "prompt": "第二段先到时的累积 ACK。",
            "points": 2,
            "answer": 3000
          },
          {
            "prompt": "第一段后来重传并到达，给出新的累积 ACK，并解释之前为什么不确认到第二段末尾。",
            "points": 5,
            "answer": "新 ACK=3800。题目采用累积确认；第一段尚缺时，即便第二段已缓存，连续收到的区间也未越过 3000，填上缺口后连续覆盖两个数据段。",
            "rubric": [
              "给出新 ACK 3800，2 分",
              "解释累计确认按连续区间推进，2 分",
              "说明缓存段与是否已累计确认的区别，1 分"
            ]
          }
        ],
        "explanation": "窗口受 min(cwnd,rwnd) 限制。累积 ACK 总是指向下一个未连续收到的字节。"
      },
      {
        "id": "case-cn-dns",
        "topic": "computer-network-5-1",
        "title": "DNS 与 HTTP 时间线",
        "stem": "设备使用空缓存递归解析器。在教学模型中，解析器迭代发出根、顶级域、权威三次查询，各耗 1 RTT。然后以 HTTP/1.1 持久连接串行取 3 个对象，建连 1 RTT，每对象往返 1 RTT，RTT 均为 35 ms，忽略客户端到递归器的单独耗时。",
        "parts": [
          {
            "prompt": "总耗时（ms）。",
            "points": 4,
            "answer": 245
          },
          {
            "prompt": "分别解释客户端递归请求和解析器迭代查询的角色，以及持久连接节省的时间。",
            "points": 5,
            "answer": "客户端向递归解析器请求最终结果；解析器根据转介逐级查询并缓存。复用一条连接，比每个对象都新建连接少两次握手，共省 70 ms。",
            "rubric": [
              "区分客户端调用与解析器迭代，2 分",
              "指出减少两次握手，2 分",
              "正确计算 70 ms，1 分"
            ]
          }
        ],
        "explanation": "DNS 3 RTT、TCP 握手 1 RTT、对象请求 3 RTT，共 7 RTT，即 245 ms。"
      },
      {
        "id": "case-cn-switch",
        "topic": "computer-network-2-2",
        "title": "VLAN 内的学习与转发",
        "stem": "同一交换机端口 1、2、3 在 VLAN 10，端口 4、5 在 VLAN 20，表初始为空。依次收到：1 上 A→B，2 上 B→A，4 上 A→B。",
        "parts": [
          {
            "prompt": "第一帧分别被发往哪些端口（升序输入）？",
            "points": 3,
            "answer": [
              2,
              3
            ]
          },
          {
            "prompt": "第二帧转发端口是？",
            "points": 2,
            "answer": 1
          },
          {
            "prompt": "解释第三帧为何不会转发到端口 2，以及 A 为什么可以在两条表项中同时出现。",
            "points": 4,
            "answer": "VLAN 20 中尚未学习 B，第三帧只向 VLAN 20 的端口 5 泛洪。交换机使用 VLAN 和 MAC 的组合键，A 在 VLAN 10 对应端口 1，在 VLAN 20 对应端口 4。",
            "rubric": [
              "指出第三帧只发端口 5，2 分",
              "指出组合键及两条独立记录，2 分"
            ]
          }
        ],
        "explanation": "每帧先学习源，再查目的；VLAN 限定查表范围和泛洪范围。"
      }
    ],
    "papers": [
      {
        "id": "mock-a",
        "title": "四科模拟卷 A",
        "minutes": 180,
        "choice": [
          "data-structure-1-1-q1",
          "data-structure-1-2-q1",
          "data-structure-2-1-q1",
          "data-structure-2-2-q1",
          "data-structure-3-1-q1",
          "data-structure-3-2-q1",
          "data-structure-4-1-q1",
          "data-structure-4-2-q1",
          "data-structure-5-1-q1",
          "data-structure-5-2-q1",
          "data-structure-1-1-q3",
          "computer-organization-1-1-q1",
          "computer-organization-1-2-q1",
          "computer-organization-2-1-q1",
          "computer-organization-2-2-q1",
          "computer-organization-3-1-q1",
          "computer-organization-3-2-q1",
          "computer-organization-4-1-q1",
          "computer-organization-4-2-q1",
          "computer-organization-5-1-q1",
          "computer-organization-5-2-q1",
          "computer-organization-2-1-q3",
          "operating-system-1-1-q1",
          "operating-system-1-2-q1",
          "operating-system-2-1-q1",
          "operating-system-2-2-q1",
          "operating-system-3-1-q1",
          "operating-system-3-2-q1",
          "operating-system-4-1-q1",
          "operating-system-4-2-q1",
          "operating-system-5-1-q1",
          "operating-system-5-2-q1",
          "computer-network-1-1-q1",
          "computer-network-1-2-q1",
          "computer-network-2-1-q1",
          "computer-network-2-2-q1",
          "computer-network-3-1-q1",
          "computer-network-3-2-q1",
          "computer-network-4-1-q1",
          "computer-network-4-2-q1"
        ],
        "written": [
          "case-ds-bst",
          "case-ds-heap",
          "case-co-cache",
          "case-co-pipeline",
          "case-os-rr",
          "case-os-banker",
          "case-cn-subnet"
        ]
      },
      {
        "id": "mock-b",
        "title": "四科模拟卷 B",
        "minutes": 180,
        "choice": [
          "data-structure-1-1-q2",
          "data-structure-1-2-q2",
          "data-structure-2-1-q2",
          "data-structure-2-2-q2",
          "data-structure-3-1-q2",
          "data-structure-3-2-q2",
          "data-structure-4-1-q2",
          "data-structure-4-2-q2",
          "data-structure-5-1-q2",
          "data-structure-5-2-q2",
          "data-structure-5-2-q3",
          "computer-organization-1-1-q2",
          "computer-organization-1-2-q2",
          "computer-organization-2-1-q2",
          "computer-organization-2-2-q2",
          "computer-organization-3-1-q2",
          "computer-organization-3-2-q2",
          "computer-organization-4-1-q2",
          "computer-organization-4-2-q2",
          "computer-organization-5-1-q2",
          "computer-organization-5-2-q2",
          "computer-organization-4-2-q3",
          "operating-system-1-1-q2",
          "operating-system-1-2-q2",
          "operating-system-2-1-q2",
          "operating-system-2-2-q2",
          "operating-system-3-1-q2",
          "operating-system-3-2-q2",
          "operating-system-4-1-q2",
          "operating-system-4-2-q2",
          "operating-system-5-1-q2",
          "operating-system-5-2-q2",
          "computer-network-2-1-q2",
          "computer-network-2-2-q2",
          "computer-network-3-1-q2",
          "computer-network-3-2-q2",
          "computer-network-4-1-q2",
          "computer-network-4-2-q2",
          "computer-network-5-1-q2",
          "computer-network-5-2-q2"
        ],
        "written": [
          "case-ds-mst",
          "case-ds-traversal",
          "case-co-tlb",
          "case-co-io",
          "case-os-fifo",
          "case-os-buffer",
          "case-cn-tcp"
        ]
      }
    ]
  },
  "guides": {
    "data-structure-1-1": {
      "title": "时间复杂度与空间复杂度",
      "steps": [
        "标出输入规模与主操作",
        "按每层实际迭代次数列求和式，递归先写递推式和边界",
        "分别给时间阶与额外空间阶"
      ],
      "pitfall": "内层上界随外层变化时先求和；递归深度决定同时存在的栈帧数",
      "video": "算法时间复杂度",
      "bv": "BV1Zw411w7u1"
    },
    "data-structure-1-2": {
      "title": "抽象数据类型与存储结构",
      "steps": [
        "先画元素间的逻辑关系",
        "再为插入、查找各选两种存储表示",
        "标出索引、指针和容量的代价"
      ],
      "pitfall": "树形逻辑关系可以用数组表示；判断操作代价时要说明输入条件",
      "video": "数据结构的基本概念和术语",
      "bv": "BV1MX4y1p7ud",
      "supplement": [
        {
          "label": "多维数组和矩阵压缩",
          "body": "行优先存储 m×n 矩阵时，0 起下标 (i,j) 的偏移为 i×n+j。按行存下三角时，第 i 行前有 i(i+1)/2 项；包含对角线且 j≤i 时，再加 j 得到偏移。"
        }
      ]
    },
    "data-structure-2-1": {
      "title": "顺序表与链表",
      "steps": [
        "标出下标或前驱结点",
        "顺序表先确定移动区间和方向，链表先保存后继再更新指针",
        "逐个检查首元、尾元和空表"
      ],
      "pitfall": "已知前驱时链表修改可为 O(1)，从头定位前驱仍可能需 O(n)",
      "video": "单链表查找、插入、删除",
      "bv": "BV1T2NZ6REg3",
      "supplement": [
        {
          "label": "算法设计题",
          "body": "链表反转先设 prev=null，循环中保存 next，再反转当前指针。提交前用空表、单结点和三结点各手推一遍，并说明时间与额外空间。"
        }
      ]
    },
    "data-structure-2-2": {
      "title": "栈、队列与递归",
      "steps": [
        "给栈顶和队头队尾标初值",
        "逐项写入栈、出栈或入队、出队后的状态",
        "表达式遇二元运算符时先弹右操作数"
      ],
      "pitfall": "循环队列的满空条件取决于题设实现；递归要记录每层返回位置",
      "video": "前缀与后缀表达式求值",
      "bv": "BV1vG411Q7oz"
    },
    "data-structure-3-1": {
      "title": "二叉树遍历与线索二叉树",
      "steps": [
        "写出根在三种深度遍历中的位置",
        "用中序序列围绕根切分子树",
        "线索化时对每个空指针记录遍历前驱或后继"
      ],
      "pitfall": "先序加后序通常不能唯一复原普通二叉树；线索标志必须和实际指针类型对应",
      "video": "二叉树遍历及复原",
      "bv": "BV12T411J72x",
      "extraVideos": [
        {
          "label": "二叉树做题技巧",
          "href": "https://www.douyin.com/video/7721992272896495986"
        },
        {
          "label": "二叉树遍历做题技巧",
          "href": "https://www.douyin.com/video/7722460251068673673"
        },
        {
          "label": "二叉树遍历例题",
          "href": "https://www.douyin.com/video/7722488323667408522"
        }
      ]
    },
    "data-structure-3-2": {
      "title": "哈夫曼树、树与森林",
      "steps": [
        "将权值放入小根堆",
        "反复合并最小的两项并记入合并权值",
        "用叶权乘深度复核 WPL，再按边标号取得编码"
      ],
      "pitfall": "同权可产生不同的最优树；树转二叉树时左指针指向首孩子，右指针指向下一兄弟",
      "video": "哈夫曼树与哈夫曼编码",
      "bv": "BV1qu411F7Zs",
      "extraVideos": [
        {
          "label": "构造哈夫曼树与编码",
          "href": "https://www.douyin.com/video/7722862333051449562"
        }
      ],
      "supplement": [
        {
          "label": "并查集",
          "body": "以根判断连通。路径压缩让经过的结点指向根；按秩合并只连接两个根，两根秩相同才增加新根的秩。"
        }
      ]
    },
    "data-structure-4-1": {
      "title": "图的存储与遍历",
      "steps": [
        "按顶点顺序列邻接表或矩阵",
        "先定义访问顺序与标记时机",
        "把 BFS 的队列与 DFS 的递归栈分别逐步展开"
      ],
      "pitfall": "对 BFS 在入队时标记可避免重复入队；图不连通时还要继续检查未访问顶点",
      "video": "图的广度优先遍历",
      "bv": "BV1VK411t74h",
      "supplement": [
        {
          "label": "十字链表与邻接多重表",
          "body": "有向图的十字链表让每条弧同时加入弧头的入边链和弧尾的出边链；无向图的邻接多重表让一条边只存一份，但分别挂到两端的边链。"
        }
      ]
    },
    "data-structure-4-2": {
      "title": "最短路径、最小生成树与拓扑排序",
      "steps": [
        "按任务选算法：单源非负边、全源距离、最小生成树或依赖序列",
        "给每轮写边、距离或入度的变化",
        "AOE 网再沿拓扑序与反向序求最早和最迟时刻"
      ],
      "pitfall": "Dijkstra 一般不能处理负权边；最小生成树总权重与单源最短路径的目标不同；拓扑序可能不唯一",
      "video": "Prim 与 Kruskal 最小生成树",
      "bv": "BV1wG411z79G"
    },
    "data-structure-5-1": {
      "title": "查找结构",
      "steps": [
        "先写关键字比较范围",
        "折半查找记录 low、mid、high",
        "查找树按比较路线、散列按探测路线计算各关键字比较次数，再按题设概率加权"
      ],
      "pitfall": "失败 ASL 的统计对象跟成功 ASL 不同；B 树阶数、结点最少关键字数与根结点例外应按题设",
      "video": "折半查找判定树与 ASL",
      "bv": "BV14K421478y",
      "supplement": [
        {
          "label": "分块查找",
          "body": "先查每块的最大关键字以定位可能存在的块，再在块内顺序查找。平均比较次数应把索引查找与块内查找分开。"
        },
        {
          "label": "字符串模式匹配",
          "body": "朴素匹配失配后会重试文本起点。KMP 用模式串的最长相等真前后缀计算回退位置，失配时保留可复用的已匹配部分。手算前确认题目采用的 next 下标约定。",
          "href": "https://www.bilibili.com/video/BV1b7411N798?p=36"
        }
      ]
    },
    "data-structure-5-2": {
      "title": "内部排序",
      "steps": [
        "让相等元素带原始编号",
        "逐趟写有效区间、枢轴或堆边界",
        "记录关键字比较、移动次数和额外空间"
      ],
      "pitfall": "快速排序首趟结果随划分方式变化；堆的数组只满足父子约束；可用相等元素的相对次序检验稳定性",
      "video": "快速排序",
      "bv": "BV1y4421Z7hK",
      "supplement": [
        {
          "label": "外部排序",
          "body": "先分批读入内存得到初始归并段，再据缓冲区数量选归并路数。k 路归并通常至少需要 k 个输入缓冲区和一个输出缓冲区，比较方案时优先计算磁盘读写趟数。",
          "href": "https://www.bilibili.com/video/BV1BD4y1U7m1/"
        }
      ]
    },
    "computer-organization-1-1": {
      "title": "定点数、补码与溢出",
      "steps": [
        "固定字长与小数点位置",
        "分别写真值、机器数与可表示范围",
        "按位相加后用符号规则验证是否溢出"
      ],
      "pitfall": "最高位产生进位不等于有符号溢出；最小负数在原字长下取负仍会溢出",
      "video": "定点数的编码、运算与溢出",
      "supplement": [
        {
          "label": "整机性能与整数运算",
          "body": "CPU 时间等于指令条数乘平均 CPI 再乘时钟周期。多类指令按各类条数加权。补码减法可转为加上取反加一的减数；乘法题要明确乘积位宽及是否有符号。"
        }
      ]
    },
    "computer-organization-1-2": {
      "title": "浮点数与数据校验",
      "steps": [
        "拆出符号、阶码和尾数",
        "先处理特殊阶码，再还原规格化数",
        "遇奇偶校验或海明码先写校验覆盖位置"
      ],
      "pitfall": "非规格化数没有隐含的前导 1；计算尾数舍入时先保留足够的中间位",
      "video": "浮点数的表示、运算与校验",
      "supplement": [
        {
          "label": "浮点加减",
          "body": "按对阶、有效数加减、规格化、舍入、检查指数范围推演。对阶通常让小阶有效数右移，计算舍入时保留移出的低位信息。"
        }
      ]
    },
    "computer-organization-2-1": {
      "title": "Cache 映射与命中率",
      "steps": [
        "从地址位数、块大小和组数拆出三段",
        "逐次列块号、组号、标记与命中情况",
        "套用题设命中时间和缺失代价"
      ],
      "pitfall": "块内偏移按字节或字的编址单位取位；替换与写策略要分别判断",
      "video": "Cache 和主存的映射方式"
    },
    "computer-organization-2-2": {
      "title": "主存、虚拟存储与磁盘",
      "steps": [
        "从编址单位求地址线",
        "画芯片的位扩展和字扩展",
        "虚拟存储题先做地址翻译，磁盘题分解寻道、旋转和传输"
      ],
      "pitfall": "芯片数不能只算容量比还要满足字长；虚拟地址与 Cache 索引的先后要依题设",
      "video": "主存与 CPU 的连接、虚拟存储",
      "supplement": [
        {
          "label": "存储器件",
          "body": "用刷新要求区分 DRAM 和 SRAM。低位交叉编址时，相邻地址可分布到不同存储体。SSD 的读写页与擦除块可能使用不同粒度。"
        }
      ]
    },
    "computer-organization-3-1": {
      "title": "指令格式与寻址方式",
      "steps": [
        "划分操作码与地址字段",
        "写寻址公式和寄存器读数",
        "单独列出取指与取操作数的访存次数"
      ],
      "pitfall": "相对寻址的 PC 基准通常是更新后的值，以题设为准；立即数地址字段就是操作数",
      "video": "扩展操作码与数据寻址",
      "supplement": [
        {
          "label": "对齐与字节序",
          "body": "32 位字 0x12345678 在小端机器的低地址处先放 0x78，大端先放 0x12。判断对齐时检查起始地址是否为规定对齐字节数的倍数。"
        }
      ]
    },
    "computer-organization-3-2": {
      "title": "机器指令执行过程",
      "steps": [
        "按取指、译码、执行、访存、写回列动作",
        "对每个动作写出源、目的和更新时刻",
        "最后核对 PC 与标志位"
      ],
      "pitfall": "区分取指时更新 PC 和转移时改写 PC；存储指令通常写存储器而非通用寄存器",
      "video": "指令执行过程",
      "supplement": [
        {
          "label": "高级语言与机器代码",
          "body": "识别比较、条件跳转和循环回边。跟踪函数时分别记录参数位置、返回地址、栈帧分配，以及调用者和被调用者分别保存的寄存器。"
        }
      ]
    },
    "computer-organization-4-1": {
      "title": "数据通路与控制器",
      "steps": [
        "画数据从寄存器经功能部件到目标的路径",
        "同一节拍检查总线冲突",
        "给 ALU、多路选择器和寄存器列控制信号"
      ],
      "pitfall": "多个寄存器经同一单总线时不能同时驱动；微指令控制字段与机器指令操作码不同",
      "video": "数据通路与控制器"
    },
    "computer-organization-4-2": {
      "title": "指令流水线",
      "steps": [
        "画指令×时钟的时空图",
        "找 RAW、资源和分支冲突",
        "按旁路、停顿和冲刷规则计算完成时间与吞吐率"
      ],
      "pitfall": "带旁路也不保证消除 load-use 冒险；总时间含填充和排空",
      "video": "指令流水线及冒险",
      "supplement": [
        {
          "label": "并行处理",
          "body": "流水线重叠不同阶段，超标量可在一周期发射多条指令，SIMD 用一条指令处理多个数据元素。计算加速比前先确认题设允许的并发范围。"
        }
      ]
    },
    "computer-organization-5-1": {
      "title": "总线结构与性能",
      "steps": [
        "先判断总线的位宽、传输次数和仲裁规则",
        "画一个事务的时序",
        "用有效传输字节除以总耗时"
      ],
      "pitfall": "总线时钟与数据传输率未必相同；总线位宽须换算成字节",
      "video": "总线定时与性能指标"
    },
    "computer-organization-5-2": {
      "title": "中断与 DMA",
      "steps": [
        "区分提出请求、响应、服务和恢复",
        "中断列保存现场与向量取址",
        "DMA 列初始化、传输与结束通知"
      ],
      "pitfall": "DMA 传输期间 CPU 仍可能因争用总线被短暂停顿；屏蔽与优先级是两个条件",
      "video": "程序中断与 DMA"
    },
    "operating-system-1-1": {
      "title": "进程状态与线程",
      "steps": [
        "画就绪、运行、阻塞及转换边",
        "给时间线上的每个事件标触发原因",
        "按地址空间和执行现场区分进程与线程"
      ],
      "pitfall": "阻塞结束通常先变就绪；线程共享进程资源但各有栈和寄存器现场",
      "video": "进程状态与转换、线程模型",
      "supplement": [
        {
          "label": "操作系统基础",
          "body": "系统调用通过受控入口进入内核态，返回可恢复用户态。内核调用可能由原进程继续执行，进程切换则更换执行上下文。复习还应区分链接、装入、程序运行时的地址空间，以及宏内核、微内核与虚拟机。"
        }
      ]
    },
    "operating-system-1-2": {
      "title": "处理机调度",
      "steps": [
        "先写到达、服务和优先级",
        "按调度规则模拟时间轴",
        "从首次运行和完成时刻算响应、等待与周转"
      ],
      "pitfall": "带权周转时间用周转时间除以服务时间；抢占时只比较当前剩余时间和题设策略",
      "video": "FCFS、SJF、HRRN 与 RR"
    },
    "operating-system-2-1": {
      "title": "信号量与经典同步问题",
      "steps": [
        "将共享区画成资源和事件",
        "给 empty、full、mutex 写初值",
        "逐行检查 P/V 的先后与阻塞后持有的资源"
      ],
      "pitfall": "先持有 mutex 再等资源可能阻塞其他进程释放该资源；临界区外的耗时动作应单独考虑",
      "video": "信号量及生产者—消费者",
      "supplement": [
        {
          "label": "进程通信和条件变量",
          "body": "共享内存需要额外同步；管道按读写语义交换数据。等待条件变量通常释放锁，唤醒后重新获取锁，并在循环中重查谓词。"
        }
      ]
    },
    "operating-system-2-2": {
      "title": "死锁与银行家算法",
      "steps": [
        "从 Max 和 Allocation 算 Need",
        "逐轮查 Need≤Work 并回收模拟完成进程的 Allocation",
        "新请求先试分配再验安全"
      ],
      "pitfall": "安全序列可有多个；不安全状态不等于已经死锁",
      "video": "死锁与银行家算法"
    },
    "operating-system-3-1": {
      "title": "分页、分段与地址转换",
      "steps": [
        "分页用除法拆页号与偏移",
        "先查 TLB 或页表，再拼物理块号与偏移",
        "分段先判偏移越界再加段基址"
      ],
      "pitfall": "页大小与页表项大小承担不同的换算；TLB 未命中不必然缺页",
      "video": "基本分页、地址变换与段页式",
      "supplement": [
        {
          "label": "装入和连续内存管理",
          "body": "运行前确定位置可使用静态重定位；动态重定位依赖运行时地址转换。外部碎片是分散的空闲间隙，内部碎片是已分配单元内未使用的空间。"
        }
      ]
    },
    "operating-system-3-2": {
      "title": "虚拟内存与页面置换",
      "steps": [
        "写初始页框和置换规则",
        "逐次访问更新驻留页和最近使用状态",
        "数缺页次数，再按题设时延做加权"
      ],
      "pitfall": "首次装入空闲页框也算缺页；FIFO 命中时通常不改装入顺序",
      "video": "请求分页与页面置换",
      "supplement": [
        {
          "label": "工作集和抖动",
          "body": "工作集描述进程近期访问的页面，驻留集描述实际在内存中的页面。工作集容纳不下时，页面可能频繁在内外存间交换。"
        }
      ]
    },
    "operating-system-4-1": {
      "title": "文件组织与目录",
      "steps": [
        "从路径逐层解析目录项",
        "区分文件名与索引结点",
        "按连续、链接或索引结构求目标数据块和读盘次数"
      ],
      "pitfall": "打开文件与读数据可能使用不同缓存；硬链接共享索引结点，符号链接保存路径",
      "video": "文件目录与文件的组织",
      "supplement": [
        {
          "label": "打开文件与权限",
          "body": "打开后通常经进程的描述符查系统打开文件结构。路径解析、权限判断和读写数据是不同步骤；硬链接通过共同的索引结点指向同一个文件。"
        }
      ]
    },
    "operating-system-4-2": {
      "title": "外存分配与空闲空间管理",
      "steps": [
        "列出每级索引可容纳的块数",
        "用逻辑块号定位直接、一级和二级索引区",
        "再用位示图求盘块号和余量"
      ],
      "pitfall": "区分数据容量与索引块本身大小；位示图的位号从 0 还是从 1 依题设",
      "video": "外存分配与空闲盘块管理"
    },
    "operating-system-5-1": {
      "title": "I/O 控制与缓冲",
      "steps": [
        "画设备、缓冲区和进程三条时间线",
        "按题设标注可重叠步骤",
        "分别写首次完成耗时和稳定阶段周期"
      ],
      "pitfall": "单、双缓冲的瓶颈取决于重叠条件；设备忙与 CPU 忙不是同一状态",
      "video": "输入输出控制、假脱机与缓冲区",
      "supplement": [
        {
          "label": "设备独立性与假脱机",
          "body": "设备驱动落实具体控制，设备独立性层提供统一接口。假脱机可用磁盘排队，由后台进程依次访问独占设备，例如打印机。"
        }
      ]
    },
    "operating-system-5-2": {
      "title": "磁盘调度算法",
      "steps": [
        "给请求画磁道数轴",
        "记录初始磁头和方向",
        "列完整服务路线并累加相邻距离"
      ],
      "pitfall": "SCAN 与 LOOK 是否走到端点不同；循环返回是否计入总移动量以题设为准",
      "video": "磁盘调度算法"
    },
    "computer-network-1-1": {
      "title": "网络体系结构与性能指标",
      "steps": [
        "给数据单元标层次和封装头",
        "把端到端路经拆成链路",
        "分别计算发送、传播、排队与处理时间"
      ],
      "pitfall": "Mbps 用 bit/s，报文大小常给字节；存储转发和流水转发的首末分组时间不同",
      "video": "交换方式、性能指标与分层模型"
    },
    "computer-network-1-2": {
      "title": "物理层编码与传输介质",
      "steps": [
        "画码元时钟和波形",
        "由每个码元可区分的状态求承载位数",
        "检查是否有带宽或信噪比限制"
      ],
      "pitfall": "码元速率和比特率单位不同；香农公式用线性信噪比",
      "video": "编码与调制、传输介质",
      "supplement": [
        {
          "label": "介质与信道复用",
          "body": "比较双绞线、光纤和无线时，关注距离、衰减、抗干扰与共享方式。频分划频段，时分轮流占用时隙，波分区分光信号的波长。"
        }
      ]
    },
    "computer-network-2-1": {
      "title": "差错控制与滑动窗口",
      "steps": [
        "CRC 先补位再模 2 除",
        "窗口题画序号循环和 ACK 时间线",
        "按协议确认收到哪些帧、需要重传哪些帧"
      ],
      "pitfall": "GBN 通常累积确认，SR 可单独确认；序号空间必须满足协议窗口约束",
      "video": "滑动窗口、GBN 与选择重传"
    },
    "computer-network-2-2": {
      "title": "以太网、交换与 VLAN",
      "steps": [
        "先写入端口学习的源地址",
        "按目的地址、端口和 VLAN 决定转发、过滤或泛洪",
        "最后更新转发表"
      ],
      "pitfall": "二层交换机从源 MAC 学习；泛洪只能去同一 VLAN 的合适端口",
      "video": "局域网、以太网交换机与 VLAN",
      "supplement": [
        {
          "label": "共享介质与无线局域网",
          "body": "共享半双工以太网用 CSMA/CD 检测碰撞；交换机全双工链路没有这种冲突。802.11 的 CSMA/CA 用避让机制降低碰撞概率，隐藏站可结合 RTS/CTS 理解。"
        }
      ]
    },
    "computer-network-3-1": {
      "title": "IP 地址、子网与 CIDR",
      "steps": [
        "将 IPv4 地址与掩码做按位与",
        "求网络地址、广播地址和可用范围",
        "转发时匹配前缀并选最长一项"
      ],
      "pitfall": "聚合的地址块要连续且对齐；常规主机地址计数还需检查题设的特殊前缀",
      "video": "子网掩码与 CIDR",
      "supplement": [
        {
          "label": "分片与 IPv6",
          "body": "IPv4 分片偏移以 8 字节为单位，除末片外数据长度须按此对齐。IPv6 路由器不做中途分片，需要时由源端处理。"
        }
      ]
    },
    "computer-network-3-2": {
      "title": "路由协议与网络层辅助协议",
      "steps": [
        "静态转发先最长匹配",
        "动态路由题区分距离向量和链路状态",
        "逐跳标出目的 IP、下一跳和 ARP 查询对象"
      ],
      "pitfall": "同一 IP 包逐跳更换链路层地址；跨网段的发送端通常解析网关 MAC",
      "video": "RIP、OSPF 和网络层辅助协议",
      "supplement": [
        {
          "label": "ARP、DHCP、ICMP 和 NAT",
          "body": "ARP 解析本地链路 MAC；DHCP 提供地址等配置信息；ICMP 报告差错或用于诊断；NAT 映射可能同时依赖地址和端口。"
        }
      ]
    },
    "computer-network-4-1": {
      "title": "UDP、TCP 与可靠传输",
      "steps": [
        "按字节画 TCP 序号和 ACK 序号",
        "把建立、传数据与释放分开",
        "有丢包时标出重复 ACK、重传与新累计确认"
      ],
      "pitfall": "SYN 和 FIN 各占一个序号；纯 ACK 通常不占；ACK 表示下一期望字节",
      "video": "TCP 可靠传输与连接管理",
      "supplement": [
        {
          "label": "连接终止",
          "body": "用各自初始序号为两个方向分别编号。常见关闭流程中，主动关闭方的 TIME_WAIT 便于在末次 ACK 丢失后对重传的 FIN 再次确认。"
        }
      ]
    },
    "computer-network-4-2": {
      "title": "流量控制与拥塞控制",
      "steps": [
        "分别列 rwnd、cwnd、ssthresh",
        "按每轮事件更新窗口",
        "用题设的最小窗口与已在途字节求可发送量"
      ],
      "pitfall": "接收窗口对应接收缓存，拥塞窗口对应网络状况；超时与重复 ACK 的处理需按题设版本",
      "video": "TCP 流量控制和拥塞控制"
    },
    "computer-network-5-1": {
      "title": "DNS 与 HTTP",
      "steps": [
        "列出本地缓存、递归方和依次查询的服务器",
        "按连接建立、请求响应、对象并行情况累计 RTT"
      ],
      "pitfall": "DNS 命中缓存可省略外部查询；HTTP 是否持久及能否并行会改变计算",
      "video": "DNS 解析过程和 HTTP"
    },
    "computer-network-5-2": {
      "title": "邮件、FTP 与常见应用协议",
      "steps": [
        "画发送者、邮件服务器和接收者",
        "分别标 SMTP、POP3 或 IMAP",
        "FTP 题把控制连接和数据连接分开"
      ],
      "pitfall": "FTP 主动与被动模式的数据连接发起方不同；SMTP 负责提交与转发邮件",
      "video": "FTP 以及电子邮件协议"
    }
  }
};
