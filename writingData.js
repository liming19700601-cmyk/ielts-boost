// 写作专项核心题库：专为 OSSD 高中生破除 5.5 魔咒、稳拿加拿大名校单项 6.0-6.5+ 设计
window.WRITING_DATA = {
  clinicDrills: [
    {
      id: "wc1",
      errorType: "OSSD 高频扣分点 1：逗号连接两个完整句（Comma Splice 语法硬伤）",
      band55: "Many teenagers spend hours on short-video apps, they struggle to focus on long textbooks.",
      question: "上面这句在雅思 GRA（语法准确性）中属于典型 5.5 分硬伤（两个独立句子直接用逗号连）。哪项改写最符合 6.5-7.0 学术标准？",
      options: [
        "Many teenagers spend hours on short-video apps, so they are hard to focus on textbooks.",
        "Spending hours on short-video apps, many teenagers consequently struggle to sustain attention on lengthy academic texts.",
        "Because teenagers spend hours on apps, and they struggle to focus on long textbooks.",
        "Teenagers spend hours on short-video apps, make them struggle to focus."
      ],
      answer: 1,
      explanation: "解析：A 项 `they are hard to focus` 是中式英语（人不能用 hard 修饰）；C 项 `Because..., and...` 冲突；D 项缺连词或分词 `making`。B 项使用分词状语 + 学术词汇 `sustain attention on lengthy academic texts`，语法零瑕疵且地道！"
    },
    {
      id: "wc2",
      errorType: "OSSD 高频扣分点 2：口语词汇直接搬进学术作文（口语6.0反噬写作）",
      band55: "Nowadays, more and more kids get a lot of stress from school exams, and it is a big problem.",
      question: "句中 `more and more`、`kids`、`get a lot of`、`big problem` 全是口语词。请选择最佳 6.5+ 学术升级版：",
      options: [
        "Today, lots of children get huge pressure from tests, which is very bad.",
        "An increasing number of adolescents experience considerable academic pressure from standardized assessments, posing a serious concern for educators.",
        "Nowadays, plenty of youngsters have super big stress from exams.",
        "More and more adolescents are having a lot of exam stress."
      ],
      answer: 1,
      explanation: "升级密码：more and more → an increasing number of；kids → adolescents / school-aged youth；get a lot of stress → experience considerable academic pressure；it is a big problem → posing a serious concern。"
    },
    {
      id: "wc3",
      errorType: "OSSD 高频扣分点 3：可数名词裸奔（漏冠词 / 漏复数）",
      band55: "Government should build bike lane to reduce air pollution in city.",
      question: "雅思判卷官对『可数名词单数不加冠词也不变复数』极其敏感（直接锁死 GRA 5.5）。哪句完全正确？",
      options: [
        "Municipal governments should construct dedicated cycle lanes to curb urban air pollution.",
        "Government should build bike lanes to reduce the air pollution in city.",
        "The governments should build a bike lane for all city.",
        "Governments should builds bike lanes to reduce air pollutions."
      ],
      answer: 0,
      explanation: "解析：可数名词泛指最稳妥的做法是直接用【复数】：`Municipal governments`、`cycle lanes`；而 `pollution` 是不可数名词绝不加 s！养成写完检查每个名词单复数的习惯，GRA 立涨 0.5 分。"
    },
    {
      id: "wc4",
      errorType: "OSSD 高频扣分点 4：论证断层（只下断言，缺少因果链条 TR 5.5）",
      band55: "University tuition should be free, so poor students will become rich and crime rates will drop.",
      question: "从『免学费』直接跳到『变富、犯罪率下降』属于逻辑跳跃（Over-generalization）。哪项补全了严密的因果链且使用了学术谨慎语气（Hedging）？",
      options: [
        "If tuition is free, every poor student will definitely get a high-paying CEO job.",
        "Abolishing tuition fees removes financial barriers for low-income applicants, enabling talented students to acquire professional qualifications and thereby narrowing socioeconomic inequality over time.",
        "Free university is good for society because everyone loves free education and nobody commits crimes.",
        "Without tuition, universities will have more students and cities will be safer."
      ],
      answer: 1,
      explanation: "6.5-7.0 逻辑链公式：政策动作（免学费）→ 直接结果（消除低收入申请者经济门槛）→ 中间机制（获得专业资质）→ 长期影响（逐步缩小社会经济差距）。"
    },
    {
      id: "wc5",
      errorType: "Task 1 小作文扣分点：句型机械重复",
      band55: "In 2000, solar energy was 5%. In 2020, solar energy increased to 22%.",
      question: "把这两句平淡的流水账合并成一句 7.0 分小作文高分句：",
      options: [
        "Solar energy increased from 5% in 2000 to 22% in 2020, it was very fast.",
        "Accounting for merely 5% in 2000, the share of solar power more than quadrupled over the subsequent two decades, reaching 22% by 2020.",
        "2000 saw 5% solar energy and 2020 saw 22% solar energy increase.",
        "Solar energy had a big jump between 2000 and 2020."
      ],
      answer: 1,
      explanation: "亮点拆解：① 分词作状语 `Accounting for merely 5% in 2000` 起步；② 倍数动词 `more than quadrupled`（翻了四倍多）展现数据洞察力；③ `reaching 22% by 2020` 收尾！"
    }
  ],

  task1Formulas: [
    {
      category: "Overview 总体特征段（没写 Overview 小作文最高 5.0！）",
      pattern: "Overall, it is immediately apparent that [A趋势], whereas [B相反趋势]. Notably, [极值/最大项] remained the dominant source throughout the period.",
      example: "Overall, it is immediately apparent that online retail sales experienced steady growth across all age groups, whereas in-store spending declined gradually. Notably, consumers aged 25–34 accounted for the largest proportion of digital purchases throughout the decade."
    },
    {
      category: "动态图：先抑后扬 / 转折对比",
      pattern: "After declining modestly from [X] to [Y] between [Year1] and [Year2], [主体] rebounded sharply, peaking at [Z] in the final year.",
      example: "After declining modestly from 18% to 14% between 2010 and 2014, rail ridership rebounded sharply, peaking at 29% in the final year."
    },
    {
      category: "静态图：倍数与排名对比",
      pattern: "[A] stood at [数据], which was roughly twice / three times as high as the figure for [B] ([数据]).",
      example: "Household expenditure on housing in Vancouver stood at 36%, which was roughly twice as high as the figure for entertainment (17%)."
    }
  ],

  task2Prompts: [
    {
      id: "w_edu",
      topic: "教育类（加拿大留学申请同源高频题）",
      prompt: "Some people believe secondary school students should only study core academic subjects (such as maths, science, and language), while others argue that practical skills like financial literacy, cooking, and car maintenance are equally important. Discuss both views and give your own opinion.",
      peelHints: [
        "引言段（2句，35-45词）：背景改写题干两方观点 + 明确给出你的平衡立场（核心学术打基础，但必修实用生活课不可或缺）。",
        "主体段1（让步段 90-100词）：探讨核心学术科目的价值 —— 培养抽象逻辑推理（analytical reasoning）并满足大学专业先修要求（university prerequisites，可结合理工医科举例）。",
        "主体段2（支持段 100-110词）：论证实用生活技能为何同等重要 —— 许多高中毕业生独立出国或上大学时缺乏预算管理（budgeting/credit card debt）与独立生活能力，每周2小时实操课能降低成年过渡期焦虑。",
        "结尾段（1-2句，30-40词）：重申两者并非零和博弈（not mutually exclusive），混合课程体系（a balanced curriculum）最有利于培养全面发展的年轻人。"
      ],
      modelEssay: `Debate persists over whether secondary curricula should focus exclusively on traditional academic disciplines or incorporate practical life skills. While core subjects remain vital for intellectual development and higher education entry, I contend that integrating practical competencies such as financial management and nutrition is equally essential for preparing adolescents for independent adulthood.

On the one hand, prioritizing foundational subjects like mathematics, sciences, and literature equips students with rigorous analytical tools. University degree programmes — ranging from engineering to medicine — rely heavily on theoretical knowledge acquired during high school. Were secondary schools to substantially cut classroom hours for physics or academic writing, graduates might struggle to meet university prerequisites and compete in knowledge-intensive industries. Moreover, abstract problem-solving trains cognitive discipline that transfers across diverse professional fields.

On the other hand, academic excellence alone rarely guarantees a smooth transition into adult life. Every autumn, thousands of eighteen-year-olds leave home for university campuses without knowing how to prepare balanced meals, interpret rental contracts, or manage credit-card interest. Financial illiteracy, in particular, frequently traps young adults in avoidable consumer debt, while reliance on ultra-processed convenience food undermines physical and mental health. Allocating even two hours per week to practical workshops would empower students to live self-sufficiently without compromising their academic grades.

In conclusion, theoretical scholarship and everyday life skills are complementary rather than mutually exclusive. Secondary schools should maintain high academic standards while embedding concise, practical modules that enable graduates to thrive both inside lecture halls and in daily life.`
    },
    {
      id: "w_tech",
      topic: "科技与学习类（AI 与数字化教育高频题）",
      prompt: "Many students today rely on artificial intelligence tools and online summaries to complete homework instead of reading full books and writing drafts themselves. Do the advantages of this trend outweigh the disadvantages?",
      peelHints: [
        "引言段：改写现象 + 明确表态（虽然提升了检索效率，但过度依赖削弱深度阅读与独立思辨，弊大于利 disadvantages outweigh advantages）。",
        "主体段1（承认合理优势 85-95词）：合理辅助的益处 —— 解释晦涩概念（clarify complex terminology）、打破信息壁垒、节省机械排版时间。",
        "主体段2（核心弊端深入剖析 105-115词）：为何弊大于利 —— 直接生成答案绕过了『认知挣扎（cognitive struggle）』，导致深度阅读耐力退化（erode reading stamina）与批判性写作能力萎缩，考试或真实讨论时暴露短板。",
        "结尾段：总结只有将数字工具作为辅导而非替代品（a supplement rather than a substitute），学生才能真正受益。"
      ],
      modelEssay: `The rapid adoption of artificial intelligence assistants and condensed online summaries has transformed how young people approach schoolwork. Although these digital tools offer undeniable convenience when clarifying unfamiliar concepts, I firmly believe that the drawbacks of relying on them to bypass full reading and drafting far outweigh the benefits.

Admittedly, digital summaries and AI tutors can serve as efficient study aids when used judiciously. High school learners encountering dense scientific terminology or historical background can obtain instant explanations tailored to their comprehension level, which reduces frustration and saves hours of unproductive searching. For non-native English speakers in international programmes, automated feedback on grammar can also highlight recurring sentence errors quickly.

Nevertheless, outsourcing reading and essay drafting to algorithms undermines the very purpose of education. Deep comprehension and persuasive writing develop precisely through cognitive effort — wrestling with complex arguments across an entire book and organizing messy ideas into coherent paragraphs. When students routinely consume bullet-point summaries instead of complete texts, their attention spans shrink and their ability to detect subtle bias withers. Worse still, habitual dependence on generated drafts creates an illusion of competence that collapses during invigilated examinations or university seminars where independent reasoning is required.

In conclusion, while digital tools provide helpful scaffolding, using them to replace primary reading and original writing stunts intellectual maturity. Schools should therefore train students to treat technology as a diagnostic tutor rather than a shortcut around effortful learning.`
    }
  ],

  bannedSpokenWords: [
    { bad: "a lot of", good: "a substantial number of / considerable" },
    { bad: "lots of", good: "numerous / a wide range of" },
    { bad: "more and more", good: "an increasing proportion of / increasingly" },
    { bad: "kids", good: "children / adolescents / school-aged youth" },
    { bad: "big problem", good: "pressing issue / serious concern" },
    { bad: "good thing", good: "notable advantage / constructive development" },
    { bad: "bad thing", good: "detrimental consequence / drawback" },
    { bad: "get", good: "acquire / obtain / experience / receive" },
    { bad: "nowadays", good: "in contemporary society / in recent years" },
    { bad: "very", good: "remarkably / considerably / exceedingly" }
  ]
};
