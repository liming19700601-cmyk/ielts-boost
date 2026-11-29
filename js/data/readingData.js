// 阅读专项核心题库：专为 4.5 -> 6.5/7.0 突破设计
window.READING_DATA = {
  diagnosticTips: [
    {
      title: "为什么口语 6.0，阅读却只有 4.5？（国际高中 OSSD 典型现象）",
      detail: "OSSD 日常课堂交流、Presentation 多，孩子语感好、敢开口；但平时查资料不限时、允许用词典。一到雅思阅读 60 分钟 3 篇 2500 词纯学术长文，容易陷入『逐词翻译 + 找原词匹配』，一旦原文换了同义词就找不到定位。"
    },
    {
      title: "阅读 4.5（对 13-15 题）→ 6.5（对 27-29 题）的三步提分公式",
      detail: "① 放弃通读全文，先划题干『定位词（人名/年代/专有名词）』+『考点词（动词/形容词/比较级）』；② 每天 15 分钟刷透剑雅同义替换；③ 严格区分 FALSE（原文直接反驳）与 NOT GIVEN（原文未提比较/因果）。"
    }
  ],

  synonymSets: [
    {
      id: "cause",
      name: "第一组：因果与影响（T/F/NG 头号考点）",
      pairs: [
        { qExpr: "lead to / result in", pExpr: "contribute to / trigger", cn: "导致；促成", example: "题干: Lack of sleep leads to memory loss. ↔ 原文: Sleep deprivation contributes to cognitive decline." },
        { qExpr: "be caused by", pExpr: "stem from / be attributed to", cn: "源于；归因于", example: "题干: The error was caused by human oversight. ↔ 原文: The failure stemmed from operator negligence." },
        { qExpr: "have a major impact on", pExpr: "exert a profound influence on", cn: "产生深远影响", example: "题干: Climate has a major impact on crops. ↔ 原文: Weather patterns exert a profound influence on yields." },
        { qExpr: "prevent / stop", pExpr: "inhibit / deter / halt", cn: "阻止；抑制", example: "题干: Shade prevents water loss. ↔ 原文: Canopy cover inhibits evaporation." },
        { qExpr: "depend on", pExpr: "rely on / be contingent upon", cn: "取决于；依赖", example: "题干: Survival depends on rainfall. ↔ 原文: Growth is contingent upon seasonal precipitation." },
        { qExpr: "encourage / promote", pExpr: "foster / stimulate", cn: "促进；激发", example: "题干: Group work encourages creativity. ↔ 原文: Collaborative tasks foster innovation." },
        { qExpr: "damage / harm", pExpr: "impair / undermine / erode", cn: "损害；削弱", example: "题干: Noise damages concentration. ↔ 原文: Background sound impairs sustained attention." },
        { qExpr: "accelerate / speed up", pExpr: "hasten / expedite", cn: "加速", example: "题干: Warming speeds up ice melt. ↔ 原文: Rising temperatures hasten glacier retreat." }
      ]
    },
    {
      id: "scale",
      name: "第二组：数量、趋势与程度（Summary 填空必考）",
      pairs: [
        { qExpr: "a sharp drop / decline", pExpr: "plummet / plunge / dwindle", cn: "急剧下降；减少", example: "题干: A sharp decline in bird numbers ↔ 原文: Avian populations have dwindled rapidly." },
        { qExpr: "enough / sufficient", pExpr: "adequate / ample", cn: "充足的", example: "题干: Without enough funding ↔ 原文: Lacking adequate financial backing" },
        { qExpr: "lack of / shortage", pExpr: "scarcity / dearth / deficit", cn: "缺乏；短缺", example: "题干: A shortage of skilled workers ↔ 原文: A acute scarcity of trained personnel" },
        { qExpr: "rapidly / quickly", pExpr: "swiftly / at an unprecedented rate", cn: "迅速地；以前所未有的速度", example: "题干: Cities grew rapidly. ↔ 原文: Urban centres expanded swiftly." },
        { qExpr: "small / unimportant", pExpr: "negligible / marginal / trivial", cn: "微不足道的", example: "题干: The difference was small. ↔ 原文: The variation proved negligible." },
        { qExpr: "widespread / common", pExpr: "prevalent / ubiquitous / pervasive", cn: "普遍的；无处不在的", example: "题干: Smartphones are widespread. ↔ 原文: Mobile devices have become ubiquitous." },
        { qExpr: "limit / restrict", pExpr: "curb / constrain / cap", cn: "限制；遏制", example: "题干: Policies to limit emissions ↔ 原文: Regulations designed to curb carbon output" },
        { qExpr: "almost all / majority", pExpr: "predominantly / the bulk of", cn: "绝大多数；主要地", example: "题干: Most energy comes from coal. ↔ 原文: Power is generated predominantly from fossil fuels." }
      ]
    },
    {
      id: "eco",
      name: "第三组：生态、环境与城市（剑雅高频话题）",
      pairs: [
        { qExpr: "native species", pExpr: "indigenous flora and fauna", cn: "本土动植物/物种", example: "题干: Threaten native species ↔ 原文: Endanger indigenous wildlife" },
        { qExpr: "survive harsh conditions", pExpr: "withstand extreme environments", cn: "承受恶劣环境而存活", example: "题干: Desert plants survive heat. ↔ 原文: Succulents withstand arid extremes." },
        { qExpr: "destroy habitats", pExpr: "wipe out / degrade ecosystems", cn: "破坏栖息地/生态系统", example: "题干: Logging destroys habitats. ↔ 原文: Deforestation degrades forest ecosystems." },
        { qExpr: "harmful chemicals", pExpr: "toxic pollutants / contaminants", cn: "有毒污染物", example: "题干: Remove harmful chemicals ↔ 原文: Filter out toxic contaminants" },
        { qExpr: "fertile land", pExpr: "arable soil / productive farmland", cn: "肥沃可耕种的土地", example: "题干: Loss of fertile land ↔ 原文: Shrinkage of arable soil" },
        { qExpr: "keep / preserve", pExpr: "conserve / retain / sustain", cn: "保护；保留", example: "题干: Soil keeps moisture. ↔ 原文: Mulch helps retain soil moisture." },
        { qExpr: "adapt to changes", pExpr: "acclimatize / adjust to shifts", cn: "适应变化", example: "题干: Animals adapt to warmer winters. ↔ 原文: Species adjust to seasonal shifts." },
        { qExpr: "nearby / surrounding", pExpr: "adjacent / neighbouring / vicinity", cn: "邻近的；周边的", example: "题干: Farms nearby the river ↔ 原文: Fields adjacent to the waterway" }
      ]
    },
    {
      id: "psych",
      name: "第四组：心理、教育与认知（Passage 2/3 常客）",
      pairs: [
        { qExpr: "inborn / natural ability", pExpr: "innate / inherent capacity", cn: "天生的能力", example: "题干: Music is an inborn talent. ↔ 原文: Rhythm is an innate human capacity." },
        { qExpr: "copy / imitate", pExpr: "mimic / replicate / emulate", cn: "模仿；复制", example: "题干: Infants copy facial expressions. ↔ 原文: Babies mimic adult gestures." },
        { qExpr: "mental effort", pExpr: "cognitive load / intellectual demand", cn: "认知负荷；脑力消耗", example: "题干: Tasks requiring mental effort ↔ 原文: Activities imposing heavy cognitive load" },
        { qExpr: "motivate from within", pExpr: "intrinsic motivation", cn: "内在驱动力", example: "题干: Driven by personal interest ↔ 原文: Fuelled by intrinsic motivation" },
        { qExpr: "bias / unfairness", pExpr: "prejudice / subjectivity / distortion", cn: "偏见；主观偏差", example: "题干: Avoid researcher bias ↔ 原文: Eliminate observer subjectivity" },
        { qExpr: "know / be aware of", pExpr: "perceive / recognize / be conscious of", cn: "察觉；意识到", example: "题干: Participants were unaware of the rule. ↔ 原文: Subjects were not conscious of the pattern." },
        { qExpr: "teenager / youth", pExpr: "adolescent / juvenile", cn: "青少年", example: "题干: Sleep habits of teenagers ↔ 原文: Circadian rhythms in adolescents" },
        { qExpr: "remember / recall", pExpr: "retrieve from memory / retain", cn: "回忆；记忆留存", example: "题干: Easier to remember words ↔ 原文: Faster to retrieve vocabulary" }
      ]
    },
    {
      id: "claims",
      name: "第五组：学者观点、质疑与证据（配对题核心）",
      pairs: [
        { qExpr: "doubt / question", pExpr: "be sceptical of / challenge / dispute", cn: "质疑；怀疑", example: "题干: Critics questioned the data. ↔ 原文: Peers remained sceptical of the findings." },
        { qExpr: "support / agree with", pExpr: "endorse / corroborate / back up", cn: "支持；证实", example: "题干: New fossils support the theory. ↔ 原文: Recent excavations corroborate the hypothesis." },
        { qExpr: "initial guess", pExpr: "preliminary hypothesis / assumption", cn: "初步假设", example: "题干: Their initial guess was wrong. ↔ 原文: Their preliminary assumption proved flawed." },
        { qExpr: "hard to prove", pExpr: "elusive / inconclusive / unverified", cn: "难以证实的；无定论的", example: "题干: Clear proof remains hard to find. ↔ 原文: Definitive evidence remains elusive." },
        { qExpr: "overlook / ignore", pExpr: "neglect / disregard / fail to account for", cn: "忽视；未考虑", example: "题干: Early studies ignored age. ↔ 原文: Prior models failed to account for age." },
        { qExpr: "contradict / go against", pExpr: "conflict with / run counter to / refute", cn: "与…矛盾；反驳", example: "题干: Results go against expectations. ↔ 原文: Outcomes run counter to conventional wisdom." },
        { qExpr: "main reason", pExpr: "primary driver / overriding factor", cn: "首要因素", example: "题干: Cost was the main reason. ↔ 原文: Expense was the overriding factor." },
        { qExpr: "unexpected / surprising", pExpr: "counter-intuitive / unforeseen", cn: "反直觉的；出乎意料的", example: "题干: A surprising benefit ↔ 原文: A counter-intuitive advantage" }
      ]
    }
  ],

  sentenceXrayDrills: [
    {
      id: "sx1",
      topic: "生态与农业",
      chunks: [
        { text: "Although intensive farming practices", type: "logic", role: "让步状语从句（次要背景）" },
        { text: "adopted after the 1950s", type: "mod", role: "过去分词后置定语，修饰 practices" },
        { text: "dramatically boosted global grain output,", type: "logic", role: "从句谓语部分" },
        { text: "they simultaneously depleted soil microbes", type: "core", role: "【主句核心主谓宾】它们同时耗尽了土壤微生物" },
        { text: "that naturally protect crops from drought.", type: "mod", role: "that 定语从句，修饰 microbes" }
      ],
      question: "这句话真正想强调的【主句核心意思】是什么？",
      options: [
        "1950年代后的密集农业大幅提高了全球粮食产量。",
        "密集农业在增产的同时，耗尽了帮助农作物抗旱的土壤微生物。",
        "土壤微生物能够自然地保护农作物免受干旱侵害。",
        "农民在1950年代之后才开始关注干旱问题。"
      ],
      answer: 1,
      tip: "看到 Although A, B 结构，雅思考点 90% 在逗号后面的主句 B！先抓主干 they depleted soil microbes，阅读速度立刻翻倍。"
    },
    {
      id: "sx2",
      topic: "认知心理学",
      chunks: [
        { text: "What distinguishes expert musicians from novices", type: "core", role: "【主语从句（充当大主语）】区分专家乐手与新手的关键" },
        { text: "— aside from thousands of hours of physical practice —", type: "mod", role: "双破折号插入语（阅读首遍可直接跳过！）" },
        { text: "is their ability", type: "core", role: "【系表核心】在于他们的能力" },
        { text: "to recognize complex musical patterns at a glance", type: "mod", role: "不定式后置定语，说明什么能力" },
        { text: "rather than reading individual notes one by one.", type: "logic", role: "对比逻辑（而不是逐个读音符）" }
      ],
      question: "遇到双破折号 `— aside from ... —` 时，第一遍定位阅读应该怎么处理？",
      options: [
        "必须先把插入语每个词背下来再往下读",
        "先跨过双破折号，直接把主语 What distinguishes... 和谓语 is their ability 连起来读",
        "只读破折号里面的内容，因为那才是主干",
        "说明专家乐手不需要练习几千小时"
      ],
      answer: 1,
      tip: "双破折号、双逗号中间常是补充说明。4.5分同学常被插入语打断记忆，跨过去连读『What distinguishes A from B is their ability...』瞬间清晰！"
    },
    {
      id: "sx3",
      topic: "语言与大脑（加拿大研究）",
      chunks: [
        { text: "Neuroimaging studies", type: "core", role: "【核心主语】神经影像学研究" },
        { text: "conducted on lifelong bilingual residents in Toronto", type: "mod", role: "过去分词短语修饰 studies（地点与对象）" },
        { text: "suggest that", type: "core", role: "【核心谓语】表明" },
        { text: "constantly switching between two linguistic systems", type: "core", role: "【宾语从句动名词主语】在两种语言系统间不断切换" },
        { text: "delays the onset of dementia symptoms by up to four years.", type: "core", role: "【宾语从句谓宾】能将失智症状出现时间推迟多达四年" }
      ],
      question: "根据该句，什么行为推迟了失智症症状的出现？",
      options: [
        "搬到多伦多居住四年",
        "接受大脑神经影像学扫描",
        "长期在两套语言系统之间切换使用",
        "在老年时期才开始学习第一门外语"
      ],
      answer: 2,
      tip: "见到 suggest / indicate / demonstrate / reveal that...，重点永远在 that 后面的宾语从句！"
    },
    {
      id: "sx4",
      topic: "历史与技术",
      chunks: [
        { text: "Not until reliable marine chronometers were mass-produced in the late eighteenth century", type: "logic", role: "【Not until 时间状语前置】直到18世纪末航海天文钟量产" },
        { text: "could merchant captains accurately calculate", type: "core", role: "【部分倒装主干】商船船长才能准确计算" },
        { text: "their longitude", type: "core", role: "【核心宾语】所处经度" },
        { text: "while sailing across featureless open oceans.", type: "mod", role: "时间状语，修饰航行场景" }
      ],
      question: "这句话对应的事实判断，哪一项为 TRUE？",
      options: [
        "在18世纪末之前，商船船长就已经能精准计算远洋经度了。",
        "航海天文钟的量产使得商船船长终于能够准确计算经度。",
        "天文钟主要是为了测量海洋深度而发明的。",
        "商船船长拒绝使用18世纪末生产的航海天文钟。"
      ],
      answer: 1,
      tip: "『Not until A + 助动词倒装 B』= 直到 A 发生，B 才成为可能（即 A 之前不能 B）！这是 T/F/NG 极高频考点。"
    },
    {
      id: "sx5",
      topic: "城市建筑与气候",
      chunks: [
        { text: "Critics of glass-walled skyscrapers,", type: "core", role: "【核心主语】玻璃幕墙摩天大楼的批评者" },
        { text: "which dominate financial districts from London to Shanghai,", type: "mod", role: "which 非限制性定语从句，修饰 skyscrapers" },
        { text: "argue that", type: "core", role: "【核心谓语】认为/指出" },
        { text: "cooling these heat-trapping towers", type: "core", role: "【从句动名词主语】给这些吸热高楼降温" },
        { text: "consumes unsustainable amounts of electricity.", type: "core", role: "【从句谓宾】消耗了不可持续的巨额电力" }
      ],
      question: "从句中的主语 `cooling these heat-trapping towers` 里，真正决定谓语单数 `consumes` 的核心词是？",
      options: [
        "towers（高楼）",
        "Critics（批评者）",
        "cooling（给…降温这件事，动名词作主语视为单数）",
        "districts（金融区）"
      ],
      answer: 2,
      tip: "V-ing 动名词短语作主语（cooling... / switching...）在阅读和写作中都极其常见，不仅帮你在阅读中抓准主语，写作中用出来也是 6.5+ 亮眼句型！"
    }
  ],

  tfngClinic: [
    {
      id: "tf1",
      tag: "最易错：NOT GIVEN 过度脑补",
      passage: "The municipal council introduced congestion pricing in 2019 to ease downtown traffic jams, and commuter bus ridership rose by 18% within twelve months.",
      statement: "Most drivers abandoned their private cars and switched to buses after congestion pricing began.",
      answer: "NOT GIVEN",
      trap: "很多同学选 TRUE！但原文只说『公交客流涨了18%』，完全没提『大多数私家车主（Most drivers）放弃了开车』——客流增长可能来自原本骑车/步行的人或少量车主。看到 Most / All / Mainly 务必核对原文是否有比例词！"
    },
    {
      id: "tf2",
      tag: "FALSE 绝对词反驳",
      passage: "While early solar panels functioned poorly under overcast skies, modern photovoltaic cells can still generate a modest amount of electricity on cloudy winter days.",
      statement: "Direct sunlight is essential for modern solar panels to produce any electricity.",
      answer: "FALSE",
      trap: "题干说『直射阳光是产生任何电力的必要条件（essential ... any）』，原文明确说阴天（cloudy days）仍能发少量电，直接矛盾，选 FALSE。"
    },
    {
      id: "tf3",
      tag: "NOT GIVEN 虚假比较级",
      passage: "Sea otters play a vital role in maintaining kelp forests along the Pacific coast by preying on sea urchins that would otherwise graze the kelp bare.",
      statement: "Sea otters are more effective at protecting kelp forests than any other marine predator.",
      answer: "NOT GIVEN",
      trap: "原文承认海獭很重要（vital role），但根本没有把它和『其他海洋捕食者（more effective than any other...）』做比较！『原文没比，题干硬比』99% 是 NOT GIVEN。"
    },
    {
      id: "tf4",
      tag: "TRUE 同义替换识别",
      passage: "Because archaeological textiles decay rapidly in damp European soils, surviving prehistoric garments are exceedingly rare outside arid desert caves or frozen alpine ice.",
      statement: "Weather and soil moisture explain why very few ancient cloth items have been found in Europe.",
      answer: "TRUE",
      trap: "完美同义替换：damp European soils → soil moisture；exceedingly rare → very few；textiles/garments → cloth items；Because → explain why。选 TRUE！"
    },
    {
      id: "tf5",
      tag: "FALSE 时间/因果颠倒",
      passage: "Public libraries in nineteenth-century Britain initially met resistance from aristocrats who feared that free reading rooms would stir political unrest among factory workers.",
      statement: "Nineteenth-century British aristocrats enthusiastically funded the earliest public libraries for factory workers.",
      answer: "FALSE",
      trap: "原文是 met resistance（遭到抵制，担心引发骚乱），题干说 enthusiastically funded（热情资助），态度完全相反 → FALSE。"
    },
    {
      id: "tf6",
      tag: "NOT GIVEN 目的未提及",
      passage: "Dr. Sato's team analysed 400 ice-core samples from Greenland and discovered trace amounts of Roman-era lead pollution trapped in layers dating back two millennia.",
      statement: "Dr. Sato went to Greenland specifically in search of Roman lead pollution.",
      answer: "NOT GIVEN",
      trap: "原文只说团队分析了冰芯并『发现了（discovered）』古罗马铅污染，但没说他们最初去格陵兰是不是『专门为了找罗马铅污染（specifically in search of）』，也可能是测气候时顺便发现的 → NOT GIVEN。"
    }
  ],

  passages: [
    {
      id: "p1",
      level: "阶梯一：5.5 → 6.0 破冰篇",
      recommendedMinutes: 15,
      title: "Cool Canopies: How Urban Trees Combat City Heat Islands",
      topicTag: "环境与城市规划",
      paragraphs: [
        {
          label: "A",
          sentences: [
            { id: "p1s1", text: "Modern metropolitan areas frequently experience temperatures three to five degrees Celsius higher than those of surrounding rural landscapes, a phenomenon meteorologists call the urban heat island (UHI) effect." },
            { id: "p1s2", text: "Dark asphalt roads, concrete rooftops, and dense building blocks absorb solar radiation throughout the day and release stored heat slowly after sunset, preventing cities from cooling down overnight." }
          ]
        },
        {
          label: "B",
          sentences: [
            { id: "p1s3", text: "While reflective roof coatings offer partial relief, urban forestry researchers increasingly view mature street trees as the most cost-effective defence against extreme summer heat." },
            { id: "p1s4", text: "Trees cool streets through two distinct mechanisms: direct shading, which blocks sunlight from striking pavement, and evapotranspiration, a process in which leaves release water vapour that absorbs ambient heat from the air." }
          ]
        },
        {
          label: "C",
          sentences: [
            { id: "p1s5", text: "However, simply planting thousands of saplings does not guarantee cooler neighbourhoods." },
            { id: "p1s6", text: "A 2022 study in Montreal found that newly planted roadside trees often perish within seven years because compacted underground soil and winter road salt stunt root expansion." },
            { id: "p1s7", text: "Consequently, municipal planners are now redesigning sidewalks with porous structural cells that give roots adequate room and moisture to reach full canopy size." }
          ]
        },
        {
          label: "D",
          sentences: [
            { id: "p1s8", text: "Tree distribution also raises questions of social equity." },
            { id: "p1s9", text: "Satellite mapping across North American cities consistently reveals that wealthier suburbs enjoy up to forty percent tree cover, whereas lower-income districts often have less than ten percent, leaving vulnerable residents exposed to higher air-conditioning bills and heat-related illness." }
          ]
        }
      ],
      questions: [
        {
          id: "p1q1",
          type: "TFNG",
          prompt: "1. Concrete and asphalt surfaces lose their absorbed heat very rapidly once the sun goes down.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "FALSE",
          evidenceId: "p1s2",
          synonymNote: "lose heat very rapidly ↔ 原文 release stored heat slowly after sunset（直接反义）",
          explanation: "A段第2句指出柏油路和混凝土在日落后缓慢释放热量（release stored heat slowly），阻碍城市夜间降温，与题干 very rapidly 相反。"
        },
        {
          id: "p1q2",
          type: "TFNG",
          prompt: "2. Reflective roof coatings are more expensive to install than porous sidewalk cells.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "NOT GIVEN",
          evidenceId: "p1s3",
          synonymNote: "虚假比较：原文未对比屋顶涂层与透水人行道网格的安装造价",
          explanation: "B段提到反光屋顶涂层能提供部分缓解，树木最具性价比；C段提到透水网格，但全文从未比较这两项工程谁更贵 → NOT GIVEN。"
        },
        {
          id: "p1q3",
          type: "TFNG",
          prompt: "3. Many young roadside trees in Montreal died early due to poor soil space and chemicals used in winter.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "TRUE",
          evidenceId: "p1s6",
          synonymNote: "young trees = saplings/newly planted trees; die early = perish within seven years; chemicals used in winter = winter road salt",
          explanation: "C段明确指出蒙特利尔新种的路边树常在7年内死亡，原因是地下土壤板结以及冬季融雪盐（winter road salt）抑制根系生长。"
        },
        {
          id: "p1q4",
          type: "MC",
          prompt: "4. How does 'evapotranspiration' help lower city air temperatures?",
          options: [
            "A. Tree bark reflects sunlight back into the upper atmosphere.",
            "B. Moisture released by leaves draws heat out of the surrounding air.",
            "C. Tree roots cool underground water pipes beneath pavements.",
            "D. Falling leaves create an insulating layer on dark asphalt."
          ],
          answer: "B. Moisture released by leaves draws heat out of the surrounding air.",
          evidenceId: "p1s4",
          synonymNote: "Moisture released by leaves = leaves release water vapour; surrounding air = ambient air",
          explanation: "B段末句解释蒸腾作用：树叶释放水蒸气，吸收周围空气中的热量（absorbs ambient heat from the air）。"
        },
        {
          id: "p1q5",
          type: "FILL",
          prompt: "5. Summary 填空（限填1词）：To help city trees survive to maturity, planners are installing ________ structural cells beneath sidewalks.",
          answer: "porous",
          evidenceId: "p1s7",
          synonymNote: "survive to maturity = reach full canopy size; beneath sidewalks = redesigning sidewalks with...",
          explanation: "定位到 C 段最后一句：redesigning sidewalks with porous structural cells，空格修饰 structural cells，填原词 porous。"
        },
        {
          id: "p1q6",
          type: "MC",
          prompt: "6. What does satellite mapping of North American cities demonstrate in Paragraph D?",
          options: [
            "A. Suburbs are cutting down trees to build more shopping centres.",
            "B. Air-conditioning units are the primary cause of urban heat islands.",
            "C. Neighbourhood income levels are closely linked to the amount of local tree shade.",
            "D. Ten percent tree cover is sufficient to prevent heat-related illness."
          ],
          answer: "C. Neighbourhood income levels are closely linked to the amount of local tree shade.",
          evidenceId: "p1s9",
          synonymNote: "wealthier suburbs vs lower-income districts ↔ income levels",
          explanation: "D段卫星地图显示富裕郊区绿化率高达40%，而低收入街区往往不足10%，说明收入水平与树木覆盖率高度相关。"
        }
      ]
    },
    {
      id: "p2",
      level: "阶梯二：6.5 目标实战篇",
      recommendedMinutes: 16,
      title: "Rethinking Procrastination: A Matter of Mood, Not Clocks",
      topicTag: "心理学与学习行为",
      paragraphs: [
        {
          label: "A",
          sentences: [
            { id: "p2s1", text: "For decades, university counselling centres treated student procrastination as a time-management deficit, prescribing colour-coded calendars and strict daily to-do lists." },
            { id: "p2s2", text: "Yet behavioural psychologists such as Dr. Tim Pychyl at Carleton University in Ottawa have overturned this view, arguing that chronic delay has remarkably little to do with scheduling skills." }
          ]
        },
        {
          label: "B",
          sentences: [
            { id: "p2s3", text: "Instead, procrastination represents a short-term failure of emotion regulation." },
            { id: "p2s4", text: "When confronted with an assignment that triggers self-doubt, boredom, or fear of poor evaluation, the brain's threat-detection centre — the amygdala — treats the blank document as an immediate source of distress." },
            { id: "p2s5", text: "Switching to social media or tidying one's desk provides instant mood repair, rewarding avoidance even though guilt intensifies the following morning." }
          ]
        },
        {
          label: "C",
          sentences: [
            { id: "p2s6", text: "Longitudinal experiments with undergraduates revealed a striking finding about self-criticism." },
            { id: "p2s7", text: "Contrary to popular belief that harsh self-blame motivates harder work next time, students who forgave themselves for procrastinating on their first midterm exam were significantly less likely to delay studying for their second exam." },
            { id: "p2s8", text: "By reducing shame associated with the subject, self-forgiveness lowered emotional resistance to reopening the textbook." }
          ]
        },
        {
          label: "D",
          sentences: [
            { id: "p2s9", text: "Researchers also recommend shrinking the 'activation threshold' of intimidating tasks." },
            { id: "p2s10", text: "Rather than vowing to finish an entire essay chapter, committing to write for merely five minutes — or drafting a single imperfect paragraph — bypasses the amygdala's alarm response and allows momentum to build naturally." }
          ]
        }
      ],
      questions: [
        {
          id: "p2q1",
          type: "TFNG",
          prompt: "1. Dr. Tim Pychyl believes that teaching students how to make better schedules is the key to curing procrastination.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "FALSE",
          evidenceId: "p2s2",
          synonymNote: "overturned this view / remarkably little to do with scheduling skills",
          explanation: "A段指出渥太华卡尔顿大学的 Pychyl 博士推翻了时间管理缺陷论，认为拖延与日程规划技巧几乎无关（little to do with scheduling skills）。"
        },
        {
          id: "p2q2",
          type: "TFNG",
          prompt: "2. Cleaning a bedroom instead of writing an essay temporarily relieves negative feelings.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "TRUE",
          evidenceId: "p2s5",
          synonymNote: "tidying one's desk = cleaning; temporarily relieves negative feelings = provides instant mood repair",
          explanation: "B段末句：刷社交媒体或整理书桌能提供即时的情绪修复（instant mood repair），暂时缓解负面感受。"
        },
        {
          id: "p2q3",
          type: "TFNG",
          prompt: "3. Female undergraduates showed higher levels of self-forgiveness than male undergraduates in the midterm study.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "NOT GIVEN",
          evidenceId: "p2s7",
          synonymNote: "全文未提及男女生性别差异",
          explanation: "C段只提到了大学生（undergraduates）整体实验结果，只字未提男女生对比 → NOT GIVEN。"
        },
        {
          id: "p2q4",
          type: "MC",
          prompt: "4. What did the longitudinal study on midterm exams discover?",
          options: [
            "A. Strict self-punishment helped students earn higher grades on the second exam.",
            "B. Forgiving oneself for past delay reduced procrastination on subsequent tests.",
            "C. Students procrastinated more on multiple-choice exams than on essays.",
            "D. Most students stopped studying altogether after failing their first midterm."
          ],
          answer: "B. Forgiving oneself for past delay reduced procrastination on subsequent tests.",
          evidenceId: "p2s7",
          synonymNote: "subsequent tests = second exam; reduced procrastination = less likely to delay studying",
          explanation: "C段核心反直觉发现：原谅自己第一次期中拖延的学生，在第二次考试前反而更少拖延。"
        },
        {
          id: "p2q5",
          type: "FILL",
          prompt: "5. Summary 填空（限填1词）：When a student faces a stressful task, the brain's ________ reacts to the assignment as a source of distress.",
          answer: "amygdala",
          evidenceId: "p2s4",
          synonymNote: "stressful task = assignment that triggers self-doubt; brain's ___ = brain's threat-detection centre — the amygdala",
          explanation: "双破折号解释专有名词是雅思填空最爱考的位置！定位到 B 段第 2 句填 amygdala。"
        },
        {
          id: "p2q6",
          type: "FILL",
          prompt: "6. Summary 填空（限填1词）：Starting with a tiny five-minute goal lowers emotional barriers and lets ________ develop on its own.",
          answer: "momentum",
          evidenceId: "p2s10",
          synonymNote: "develop on its own = build naturally; lets ___ = allows momentum to...",
          explanation: "定位到 D 段末句：allows momentum to build naturally，填 momentum（惯性/动力）。"
        }
      ]
    },
    {
      id: "p3",
      level: "阶梯三：6.5 → 7.0 学术进阶篇（加拿大科研背景）",
      recommendedMinutes: 18,
      title: "Two Languages, One Resilient Mind: Bilingualism and Cognitive Reserve",
      topicTag: "神经科学与语言学",
      paragraphs: [
        {
          label: "A",
          sentences: [
            { id: "p3s1", text: "In the early twentieth century, educators in many English-speaking countries warned immigrant parents that raising children with two languages would confuse young minds and stunt academic vocabulary." },
            { id: "p3s2", text: "Controlled studies conducted since the 1960s, however, have thoroughly discredited that assumption, revealing instead that managing two languages reshapes attention networks across the human lifespan." }
          ]
        },
        {
          label: "B",
          sentences: [
            { id: "p3s3", text: "Crucially, both languages in a bilingual person's brain remain active simultaneously, even when only one is being spoken." },
            { id: "p3s4", text: "To select the appropriate word in English without accidentally uttering its Mandarin or French equivalent, the prefrontal cortex must continuously suppress interference — a mental workout neuroscientists refer to as executive control." }
          ]
        },
        {
          label: "C",
          sentences: [
            { id: "p3s5", text: "Pioneering research led by Professor Ellen Bialystok at York University in Toronto examined hospital records of hundreds of older adults diagnosed with Alzheimer's disease." },
            { id: "p3s6", text: "Surprisingly, CT scans showed that bilingual patients actually had MORE physical brain pathology than monolingual patients of the exact same cognitive functioning level." },
            { id: "p3s7", text: "In other words, bilingualism did not prevent biological brain disease from forming, but it built 'cognitive reserve' — alternative neural pathways that allowed patients to function normally for four to five years longer despite underlying tissue damage." }
          ]
        },
        {
          label: "D",
          sentences: [
            { id: "p3s8", text: "Some recent scholars have questioned whether bilingual advantages consistently appear in healthy twenty-year-olds, who are already at peak cognitive speed." },
            { id: "p3s9", text: "Bialystok acknowledges that ceiling effects often mask differences on simple laboratory button-pressing tasks in young adults, yet maintains that protective benefits become unmistakable during childhood development and late-life aging." }
          ]
        }
      ],
      questions: [
        {
          id: "p3q1",
          type: "TFNG",
          prompt: "1. Early twentieth-century educators generally encouraged immigrant families to maintain their native languages at home.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "FALSE",
          evidenceId: "p3s1",
          synonymNote: "warned ... would confuse young minds ↔ encouraged（直接相反）",
          explanation: "A段第1句指出20世纪初的教育工作者警告移民家长双语会让孩子思维混乱，并非鼓励。"
        },
        {
          id: "p3q2",
          type: "TFNG",
          prompt: "2. When a bilingual speaker is conversing in English, their second language switches off completely inside the brain.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "FALSE",
          evidenceId: "p3s3",
          synonymNote: "remain active simultaneously ↔ switches off completely",
          explanation: "B段第1句明确说明两种语言在大脑中同时保持激活（remain active simultaneously），即使当前只说其中一种。"
        },
        {
          id: "p3q3",
          type: "MC",
          prompt: "3. What did CT scans of bilingual Alzheimer's patients in Toronto reveal?",
          options: [
            "A. Bilingualism completely stopped Alzheimer's plaques from developing in brain tissue.",
            "B. Bilingual patients functioned just as well as monolinguals despite having heavier physical brain damage.",
            "C. Monolingual patients recovered faster when taught a second language in hospital.",
            "D. CT scans could not detect Alzheimer's disease in people who spoke French."
          ],
          answer: "B. Bilingual patients functioned just as well as monolinguals despite having heavier physical brain damage.",
          evidenceId: "p3s6",
          synonymNote: "heavier physical brain damage = MORE physical brain pathology; functioned just as well = exact same cognitive functioning level",
          explanation: "C段第2-3句是典型的7分高难题：双语并没有阻止大脑器质性病变，而是在同等认知表现下，双语者大脑其实承受了更多病变却依然能正常运作（认知储备）。"
        },
        {
          id: "p3q4",
          type: "TFNG",
          prompt: "4. Speaking three languages provides twice as much cognitive reserve as speaking two languages.",
          options: ["TRUE", "FALSE", "NOT GIVEN"],
          answer: "NOT GIVEN",
          evidenceId: "p3s7",
          synonymNote: "未提及三语者与双语者的倍数比较",
          explanation: "全文只对比了双语者（bilingual）与单语者（monolingual），完全没提三门语言及两倍效果 → NOT GIVEN。"
        },
        {
          id: "p3q5",
          type: "FILL",
          prompt: "5. Summary 填空（限填2词）：Suppressing the non-target language trains the prefrontal cortex and strengthens a skill called ________.",
          answer: "executive control",
          evidenceId: "p3s4",
          synonymNote: "refer to as = called",
          explanation: "定位 B 段末句：neuroscientists refer to as executive control，填 executive control。"
        },
        {
          id: "p3q6",
          type: "MC",
          prompt: "6. Why do simple lab tests sometimes fail to show a bilingual advantage in 20-year-olds?",
          options: [
            "A. Young adults rarely use two languages in university settings.",
            "B. Young adults already process simple tasks near maximum speed, hiding subtle differences.",
            "C. Laboratory equipment is calibrated only for children and seniors.",
            "D. Twenty-year-olds lose their childhood executive control skills."
          ],
          answer: "B. Young adults already process simple tasks near maximum speed, hiding subtle differences.",
          evidenceId: "p3s9",
          synonymNote: "near maximum speed = peak cognitive speed / ceiling effects; hiding = mask",
          explanation: "D段解释了天花板效应（ceiling effects）：20岁年轻人反应速度本就处于巅峰，简单按键实验掩盖了差异。"
        }
      ]
    }
  ]
};
