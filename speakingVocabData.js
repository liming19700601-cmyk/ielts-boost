// 口语保温提分 + 加拿大名校目标看板 + OSSD 每日定制课表
window.PLAN_SPEAKING_DATA = {
  canadianUniversities: [
    { name: "多伦多大学 (U of T)", overall: "6.5", minBand: "单项不低于 6.0", note: "OSSD 核心看 ENG4U + 雅思达标（未满4年全英授课通常需交雅思）" },
    { name: "英属哥伦比亚大学 (UBC)", overall: "6.5", minBand: "单项不低于 6.0", note: "阅读和写作单项卡得很严，阅读4.5必须优先攻克至6.0+" },
    { name: "滑铁卢大学 (Waterloo)", overall: "6.5", minBand: "写作/口语 ≥ 6.5，阅读/听力 ≥ 6.0", note: "数学/工程/CS 等王牌专业要求写作与口语均达 6.5！" },
    { name: "麦吉尔大学 (McGill)", overall: "6.5", minBand: "单项不低于 6.0", note: "学术声誉极高，建议冲刺总分 7.0 更稳妥" },
    { name: "麦克马斯特 / 韦仕敦 / 女王大学", overall: "6.5", minBand: "单项不低于 6.0", note: "主流商科、工程、社科通用硬指标" }
  ],

  scorePathways: [
    {
      target: "第一阶段稳拿 6.5 分（满足绝大多数加本直录）",
      breakdown: "听力 6.5 (+1.0) · 阅读 6.5 (+2.0) · 写作 6.0 (+0.5) · 口语 6.5 (+0.5)  ⇒ 均分 6.375 进位 = 6.5（且四科全 ≥ 6.0！）",
      focus: "核心战役在【阅读 +2.0分】和【听力 +1.0分】！中国及国际高中学生输入型科目（听/读）提分最快，只要写作稳上 6.0 不拖后腿即可通关。"
    },
    {
      target: "第二阶段冲刺 7.0 分（顶尖专业/奖学金竞争力）",
      breakdown: "听力 7.5 (+2.0) · 阅读 7.0 (+2.5) · 写作 6.0~6.5 · 口语 6.5  ⇒ 均分 6.75 进位 = 7.0！",
      focus: "不要幻想靠写作考 7.0 来拉总分（雅思写作 6.5→7.0 极难），冲 7.0 的黄金公式永远是『听力 7.5 + 阅读 7.0 + 口语 6.5 + 写作 6.0/6.5』！"
    }
  ],

  dailyChecklist: [
    { id: "dt1", weight: "阅读核心 · 20分钟", module: "reading", title: "完成 1 篇机考分屏限时阅读 + 逐题核对原文同义替换", desc: "错题自动收入错题本，重点搞懂每个 NOT GIVEN 和 FALSE 的边界" },
    { id: "dt2", weight: "阅读地基 · 10分钟", module: "reading", title: "通关 1 组剑雅同义替换连连看 + 2 句长难句主干秒抓", desc: "告别逐词硬译，训练一眼定位主句谓语动词" },
    { id: "dt3", weight: "听力提分 · 15分钟", module: "listening", title: "完成 1 组必拼词听写或 Part 1/4 干扰项精听填空", desc: "杜绝漏写复数 -s 与拼写失误，把 5.5 稳步推向 7.0" },
    { id: "dt4", weight: "写作破6 · 10分钟", module: "writing", title: "改写 2 道 5.5→6.5 学术升级句（周末写 1 篇完整 Task 2）", desc: "戒掉 kids / a lot of / 逗号连句，与 OSSD ENG3U/4U 学术写作双向赋能" },
    { id: "dt5", weight: "口语保温 · 5分钟", module: "speaking", title: "用录音计时器自测 1 张当季话题卡（检查过去时态不嘴瓢）", desc: "保持 6.0 流畅度优势，加入 2 个 Part 3 学术词稳冲 6.5" }
  ],

  speakingCards: [
    {
      id: "sp1",
      part2Title: "Describe a difficult skill you learned outside regular school classes.",
      bullets: [
        "What the skill was and when you started learning it",
        "Who taught you or how you practiced it",
        "What obstacles you encountered at the beginning",
        "And explain how mastering this skill changed your confidence"
      ],
      tenseAlert: "⚠️ 6.0→6.5 关键提分点：Part 2 描述过去经历，全程注意过去时态一致（started / struggled / overcame / realized），避免讲嗨了全部滑回一般现在时！",
      part3Question: "Part 3 追问：Should high schools assess practical skills with exams in the same way they test maths and science?",
      hedgingPhrases: [
        "To a large extent, standardized testing works poorly for creative or hands-on skills...",
        "Rather than grading students with rigid written exams, schools could evaluate portfolio projects...",
        "That said, having clear benchmarks still motivates teenagers to take these workshops seriously."
      ]
    },
    {
      id: "sp2",
      part2Title: "Describe a quiet place in your city or school where you like to concentrate.",
      bullets: [
        "Where this place is located",
        "How often you go there and what you usually do",
        "What makes its atmosphere different from bustling areas",
        "And explain why you find it easy to focus there"
      ],
      tenseAlert: "⚠️ 词汇升级提示：把 very quiet 升级为 serene / free from distractions；把 help me study 升级为 sharpen my concentration / recharge my mental batteries。",
      part3Question: "Part 3 追问：Why do modern urban residents find it increasingly difficult to enjoy silence?",
      hedgingPhrases: [
        "One primary factor is the constant stream of digital notifications competing for our attention...",
        "From an urban-planning perspective, high-density traffic leaves very few tranquil public spaces...",
        "Interestingly, many young people have grown so accustomed to background noise that complete silence feels uncomfortable."
      ]
    }
  ]
};
