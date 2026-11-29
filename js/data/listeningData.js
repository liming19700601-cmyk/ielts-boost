// 听力专项核心题库：专为 5.5 -> 7.0+ 提分设计（内置浏览器多口音语音合成，无需外链音频）
window.LISTENING_DATA = {
  distractorDrills: [
    {
      id: "ld1",
      scene: "Part 1 · 加拿大大学夏校住宿登记（邮编与日期干扰）",
      script: [
        "Receptionist: Good morning, University of Toronto Summer Residence. Could I take your current mailing postcode first?",
        "Student: Sure, I used to live in M4W 1A8, oh wait — my family moved last month, so it's actually M5S 2E8 now.",
        "Receptionist: Got it, M-5-S, 2-E-8. And will you arrive on the fourteenth of July?",
        "Student: Flight prices on the fourteenth were way too high, so I booked for the sixteenth instead."
      ],
      questions: [
        { q: "1. Current Postcode（注意加拿大邮编格式 字母数字交替，含空格或不含均可）:", answer: "M5S 2E8", altAnswers: ["M5S2E8"], trapNote: "干扰项 M4W 1A8 配有过去时 used to live；听到 oh wait / actually 后面才是真答案！" },
        { q: "2. Arrival Date in July (只填数字日期，如 14th 或 16):", answer: "16th", altAnswers: ["16", "16 July", "July 16", "the 16th"], trapNote: "14th 被否定（way too high），instead 引出最终决定的 16th。" }
      ]
    },
    {
      id: "ld2",
      scene: "Part 1 · 社区运动中心会员办理（费用与拼写陷阱）",
      script: [
        "Staff: Standard membership is eighty-five dollars a month, though high school students get a discounted rate of fifty-eight dollars.",
        "Student: Oh great, I'm in Grade 11! Where do I send my student card copy?",
        "Staff: Email it to our coordinator, Mr. Kellerman. That's K-E-double L-E-R-M-A-N.",
        "Student: And does the fee include racquet rental?",
        "Staff: Racquets are free on weekdays, except you do need to bring your own shuttlecocks — or buy them at reception."
      ],
      questions: [
        { q: "1. Monthly student fee: $ ________ (只填数字)", answer: "58", altAnswers: ["fifty-eight"], trapNote: "85 是成人原价（eighty-five），十几与几十、以及 85 vs 58 是听力经典数字反套路！" },
        { q: "2. Coordinator's surname: Mr. ________", answer: "Kellerman", altAnswers: [], trapNote: "注意 double L 以及 E 与 A 的区分：K-E-L-L-E-R-M-A-N。" }
      ]
    },
    {
      id: "ld3",
      scene: "Part 3 · OSSD 选课式大学研讨课（导师与学生讨论否定排除）",
      script: [
        "Tutor: Have you two narrowed down the focus for your environmental presentation?",
        "Liam: Initially I wanted to compare wind turbines and tidal energy, but there's barely any local data on tidal projects.",
        "Maya: Yeah, and Professor Patel warned us that wind turbines were already covered by three groups last semester, so we switched to geothermal heating in northern schools.",
        "Tutor: Smart move. Make sure you interview the maintenance engineer rather than just quoting government brochures."
      ],
      questions: [
        { q: "1. Final presentation topic: ________ heating in northern schools (填1词)", answer: "geothermal", altAnswers: [], trapNote: "干扰项1 wind turbines（上学期三组做过了），干扰项2 tidal energy（缺本地数据），switched to 引出最终答案 geothermal。" },
        { q: "2. Who the tutor advises them to interview: the ________ engineer (填1词)", answer: "maintenance", altAnswers: [], trapNote: "高频拼写必背词 maintenance（注意中间是 ten 不是 tain！）。" }
      ]
    }
  ],

  dictationSets: [
    {
      id: "must1",
      title: "租房、校园与日常高频易错词（错1个字母即0分！）",
      words: [
        { word: "accommodation", cn: "住宿（双c双m！）", sentence: "Campus accommodation must be reserved before May." },
        { word: "schedule", cn: "日程表；时刻表", sentence: "Check the shuttle bus schedule at the main gate." },
        { word: "colleague", cn: "同事（结尾 -gue）", sentence: "My colleague will guide you through the laboratory." },
        { word: "maintenance", cn: "维护；保养（中间是 ten！）", sentence: "Pool maintenance takes place every Wednesday morning." },
        { word: "exhibition", cn: "展览（中间有不发音的 h！）", sentence: "Admission to the photography exhibition is free." },
        { word: "insurance", cn: "保险", sentence: "International students require medical insurance." },
        { word: "vegetarian", cn: "素食者/素食的", sentence: "Please indicate if you need a vegetarian meal." },
        { word: "souvenir", cn: "纪念品", sentence: "You can purchase a souvenir at the museum gift shop." },
        { word: "questionnaire", cn: "调查问卷（双n！）", sentence: "Forty commuters completed the online questionnaire." },
        { word: "government", cn: "政府（千万别漏掉中间的 n！）", sentence: "Local government grants funded the bike lanes." }
      ]
    },
    {
      id: "must2",
      title: "Part 3 & Part 4 学术讲座核心填空词（冲7.0必备）",
      words: [
        { word: "environment", cn: "环境（别漏掉第二个 n！）", sentence: "Marine mammals adapt to a cold environment." },
        { word: "laboratory", cn: "实验室", sentence: "Safety goggles are mandatory inside the laboratory." },
        { word: "bibliography", cn: "参考书目", sentence: "Attach a full bibliography at the end of your essay." },
        { word: "archaeology", cn: "考古学", sentence: "Aerial photography transformed modern archaeology." },
        { word: "curriculum", cn: "课程体系", sentence: "Coding was integrated into the secondary curriculum." },
        { word: "predators", cn: "捕食者（注意复数 -s！）", sentence: "Bright colours warn potential predators to stay away." },
        { word: "erosion", cn: "侵蚀；水土流失", sentence: "Coastal mangroves protect villages from soil erosion." },
        { word: "fertilizer", cn: "化肥（英式 fertiliser 亦可）", sentence: "Excess chemical fertilizer pollutes nearby streams.", alt: ["fertiliser"] },
        { word: "bacteria", cn: "细菌（本身就是复数！）", sentence: "Beneficial bacteria break down organic waste." },
        { word: "renewable", cn: "可再生的", sentence: "Iceland relies almost entirely on renewable energy." }
      ]
    }
  ],

  part4Lectures: [
    {
      id: "p4_1",
      title: "Part 4 仿真讲座：海草草甸对海洋碳汇的贡献 (Seagrass Meadows)",
      topic: "海洋生态学 · 限填 ONE WORD ONLY",
      audioParagraphs: [
        "Good morning everyone. Today's ecology lecture focuses on an often overlooked coastal habitat: seagrass meadows. Unlike seaweed, seagrasses are true flowering plants that evolved from land plants and migrated back into shallow seas roughly one hundred million years ago.",
        "Although seagrass beds occupy less than zero point two percent of the global ocean floor, they trap carbon up to thirty-five times faster than tropical rainforests. Dead leaves and organic particles settle into the mud beneath the meadow, where a lack of oxygen slows decomposition and locks carbon underground for millennia.",
        "Seagrass meadows also serve as vital nurseries for commercial fish species. Their dense blades shelter juvenile cod and seahorses from larger predators, while simultaneously filtering agricultural sediment out of coastal water.",
        "Unfortunately, global seagrass coverage has shrunk rapidly since the 1930s. Aside from coastal dredging, boat anchors drag heavy chains across the seabed, tearing up root networks that take decades to regrow. Conservationists in Wales and British Columbia are now planting seeds inside small burlap bags to restore damaged bays."
      ],
      notes: [
        {
          id: "n1",
          prefix: "• Origin: Unlike seaweed, seagrasses are flowering plants with true",
          predict: "[预判：复数名词，最后一段也提及]",
          suffix: "and flowers, having returned to shallow seas from land.",
          blanks: null
        },
        {
          id: "q1",
          before: "• Carbon storage: Organic matter stays trapped in seafloor mud for thousands of years because little",
          predict: "名词(不可数)",
          after: "is present to break it down.",
          answer: "oxygen",
          paraphrase: "little ___ is present ↔ 原文 a lack of oxygen；break it down ↔ decomposition"
        },
        {
          id: "q2",
          before: "• Marine life & water quality: Meadows protect young fish and remove farming",
          predict: "名词",
          after: "from coastal water.",
          answer: "sediment",
          paraphrase: "remove ↔ filtering ... out of；farming ↔ agricultural"
        },
        {
          id: "q3",
          before: "• Human threats: Heavy chains attached to boat",
          predict: "复数名词",
          after: "destroy underground root systems.",
          answer: "anchors",
          paraphrase: "destroy ↔ tearing up；boat anchors drag heavy chains（注意复数 -s！）"
        },
        {
          id: "q4",
          before: "• Restoration: Teams place seagrass",
          predict: "复数名词",
          after: "into cloth bags to replant damaged bays.",
          answer: "seeds",
          paraphrase: "place ... into ↔ planting ... inside；cloth bags ↔ burlap bags"
        }
      ]
    }
  ]
};
