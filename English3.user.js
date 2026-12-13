// ==UserScript==
// @name         大学英语3 · 章节习题（1000310510160）
// @namespace    local.english3.chapter
// @version      1.4.1
// @author       SerendipityZzz
// 联系邮箱       serendipityzzz0145@gmail.com
// 致谢           感谢 24-大卡米（CamelliaGreen）提供参考答案。
// @description  选定当前章节任务，使用本地参考答案填写并提交，成功后自动切换下一节。
// @match        *://*.chaoxing.com/mycourse/studentstudy*
// @match        *://*.chaoxing.com/mycourse/studentStudy*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
'use strict';
if (window.__english3Restore141) { window.__english3Restore141(); return; }
if (!/^\/mycourse\/studentstudy/i.test(location.pathname)) return;
document.getElementById('english3-panel')?.remove();
// PDF 原序。字符串按位拆分，数组按空拆分。? 或 null 为原文标错项。
function inCourse(){
  const params = new URLSearchParams(location.search.toLowerCase());
  const read = (names,selector)=>{
    for(const name of names) if(params.get(name)) return params.get(name);
    const val=document.querySelector(selector)?.value;
    if(val) return val;
    const ids=new Set();
    for(const frame of document.querySelectorAll('iframe[src]')){
      try{
        const p=new URL(frame.src.toLowerCase()).searchParams;
        for(const name of names) if(p.has(name)) ids.add(p.get(name));
      }catch{}
    }
    return ids.size===1 ? [...ids][0] : '';
  };
  const course=read(['courseid'],'#courseId,#courseid,input[name="courseId" i]');
  return course==='266073559';
}
const pageIds=new URLSearchParams(location.search.toLowerCase());
if(pageIds.get('courseid') && pageIds.get('courseid')!=='266073559') return;
const courseMap = {
  "1.1": {"id": "1219853382", "papers": [{"n": 12, "c": 0, "blanks": [6, 6], "title": "Video Watching"}]},
  "1.2": {"id": "1219853397", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "Reading comprehension"}]},
  "1.3": {"id": "1219853405", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "Exercise 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "Exercise 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "Exercise 3"}]},
  "1.4": {"id": "1219853425", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "Activity 1"}, {"n": 3, "c": 3, "blanks": [], "title": "Activity 2"}, {"n": 3, "c": 3, "blanks": [], "title": "Activity 3 Lecture 1"}, {"n": 3, "c": 3, "blanks": [], "title": "Activity 3 Lecture 2"}]},
  "1.5": {"id": "1219853426", "papers": [{"n": 5, "c": 0, "blanks": [5], "title": "Matching"}]},
  "1.6": {"id": "1219853730", "papers": [{"n": 15, "c": 0, "blanks": [15], "title": "Phrases"}]},
  "2.1": {"id": "1219853427", "papers": [{"n": 12, "c": 0, "blanks": [5, 7], "title": "u2 warm up matching"}]},
  "2.2": {"id": "1219853429", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u2 reading comprehension"}]},
  "2.3": {"id": "1219853430", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u2 language building (1)"}, {"n": 5, "c": 0, "blanks": [5], "title": "u2 language building (2)"}, {"n": 10, "c": 0, "blanks": [10], "title": "u2 language building (3)"}]},
  "2.4": {"id": "1219853432", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u2 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u2 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u2 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u2 listening 4"}]},
  "2.5": {"id": "1219853433", "papers": [{"n": 2, "c": 2, "blanks": [], "title": "u2 writing 1"}, {"n": 4, "c": 0, "blanks": [4], "title": "u2 writing 2"}]},
  "2.6": {"id": "1219853742", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u2 chinese culture"}]},
  "3.1": {"id": "1219853435", "papers": [{"n": 17, "c": 0, "blanks": [9, 8], "title": "u3 warm up"}]},
  "3.2": {"id": "1219853436", "papers": [{"n": 7, "c": 0, "blanks": [7], "title": "u3 reading comprehension"}]},
  "3.3": {"id": "1219853437", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u3 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u3 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u3 language building 3"}]},
  "3.4": {"id": "1219853438", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u3 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u3 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u3 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u3 listening 4"}]},
  "3.5": {"id": "1219853440", "papers": [{"n": 2, "c": 2, "blanks": [], "title": "u3 writing"}]},
  "3.6": {"id": "1219853758", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u3 writing"}]},
  "4.1": {"id": "1219853441", "papers": [{"n": 13, "c": 0, "blanks": [6, 7], "title": "u4 warm up"}]},
  "4.2": {"id": "1219853442", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u4 reading comprehension"}]},
  "4.3": {"id": "1219853443", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u4 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u4 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u4 language building 3"}]},
  "4.4": {"id": "1219853449", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u4 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u4 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u4 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u4 listening 4"}]},
  "4.5": {"id": "1219853529", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u4 writing"}]},
  "4.6": {"id": "1219853769", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u4 Chinese culture"}]},
  "5.1": {"id": "1219853531", "papers": [{"n": 13, "c": 0, "blanks": [6, 7], "title": "u5 warm up"}]},
  "5.2": {"id": "1219853532", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u5 reading comprehension"}]},
  "5.3": {"id": "1219853533", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u5 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u5 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u5 language building 3"}]},
  "5.4": {"id": "1219853534", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u5 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u5 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u5 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u5 listening 4"}]},
  "5.5": {"id": "1219853535", "papers": [{"n": 15, "c": 0, "blanks": [15], "title": "u5 writing"}]},
  "5.6": {"id": "1219853776", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u5 Chinese culture"}]},
  "6.1": {"id": "1219853536", "papers": [{"n": 14, "c": 0, "blanks": [6, 8], "title": "u6 warm up"}]},
  "6.2": {"id": "1219853537", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u6 reading comprehension"}]},
  "6.3": {"id": "1219853538", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u6 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u6 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u6 language building 3"}]},
  "6.4": {"id": "1219853539", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u6 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u6 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u6 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u6 listening 4"}]},
  "6.5": {"id": "1219853540", "papers": [{"n": 5, "c": 2, "blanks": [1, 1, 1], "title": "u6 writing"}]},
  "6.6": {"id": "1219853789", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u6 Chinese culture"}]},
  "7.1": {"id": "1219853541", "papers": [{"n": 14, "c": 0, "blanks": [6, 8], "title": "u7 warm up"}]},
  "7.2": {"id": "1219853542", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u7 reading comprehension"}]},
  "7.3": {"id": "1219853543", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u7 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u7 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u7 language building 3"}]},
  "7.4": {"id": "1219853544", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u7 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u7 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u7 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u7 listening 4"}]},
  "7.5": {"id": "1219853545", "papers": [{"n": 3, "c": 0, "blanks": [3], "title": "u7 writing"}]},
  "7.6": {"id": "1219853812", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u7 Chinese culture"}]},
  "8.1": {"id": "1219853546", "papers": [{"n": 14, "c": 0, "blanks": [6, 8], "title": "u8 warm up"}]},
  "8.2": {"id": "1219853547", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u8 reading comprehension"}]},
  "8.3": {"id": "1219853548", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u8 language building 1"}, {"n": 10, "c": 0, "blanks": [10], "title": "u8 language building 2"}]},
  "8.4": {"id": "1219853549", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u8 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u8 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u8 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u8 listening 4"}]},
  "8.5": {"id": "1219853550", "papers": []},
  "8.6": {"id": "1219853823", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u8 Chinese culture"}]},
  "9.1": {"id": "1219853551", "papers": [{"n": 14, "c": 0, "blanks": [6, 8], "title": "u9 warm up"}]},
  "9.2": {"id": "1219853552", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u9 reading comprehension"}]},
  "9.3": {"id": "1219853553", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u9 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u9 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u9 language building 3"}]},
  "9.4": {"id": "1219853558", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u9 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "U9 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u9 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u9 listening 4"}]},
  "9.5": {"id": "1219853591", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u9 writing"}]},
  "9.6": {"id": "1219853832", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u9 Chinese Culture"}]},
  "10.1": {"id": "1219853596", "papers": [{"n": 14, "c": 0, "blanks": [6, 8], "title": "u10 warm up"}]},
  "10.2": {"id": "1219853599", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u10 reading comprehension"}]},
  "10.3": {"id": "1219853603", "papers": [{"n": 10, "c": 0, "blanks": [10], "title": "u10 language building 1"}, {"n": 10, "c": 0, "blanks": [5, 5], "title": "u10 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u10 language building 3"}]},
  "10.4": {"id": "1219853611", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u10 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u10 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u10 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u10 listening 4"}]},
  "10.5": {"id": "1219853646", "papers": [{"n": 3, "c": 0, "blanks": [3], "title": "u10 writing"}]},
  "10.6": {"id": "1219853856", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u10 Chinese Culture"}]},
  "11.1": {"id": "1219853652", "papers": [{"n": 13, "c": 0, "blanks": [6, 7], "title": "u11 warm up"}]},
  "11.2": {"id": "1219853660", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u11 reading comprehension"}]},
  "11.3": {"id": "1219853668", "papers": [{"n": 8, "c": 0, "blanks": [8], "title": "u11 language building 1"}, {"n": 8, "c": 0, "blanks": [4, 4], "title": "u11 language building 2"}, {"n": 10, "c": 0, "blanks": [10], "title": "u11 language building 3"}]},
  "11.4": {"id": "1219853692", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u11 listening 1"}, {"n": 3, "c": 3, "blanks": [], "title": "u11 listening 2"}, {"n": 3, "c": 3, "blanks": [], "title": "u11 listening 3"}, {"n": 3, "c": 3, "blanks": [], "title": "u11 listening 4"}]},
  "11.5": {"id": "1219853723", "papers": [{"n": 4, "c": 0, "blanks": [4], "title": "u11 writing"}]},
  "11.6": {"id": "1219853888", "papers": [{"n": 3, "c": 3, "blanks": [], "title": "u11 Chinese Culture"}]},
  "12.1": {"id": "1219853900", "papers": []},
  "12.2": {"id": "1219853901", "papers": []},
  "12.3": {"id": "1219853902", "papers": []}
};
const titles = {"1": "AugmentedReality", "2": "DigitalCurrencies", "3": "IntelligentEducation", "4": "SmartTransportation", "5": "SmartMedicine", "6": "SmartHomes", "7": "QuantumCommunication", "8": "Biotechnology", "9": "CloudComputing", "10": "Information,SecurityandPrivateProtection", "11": "AIEthics"};
const bank = {
  "1.1": [
    "EFABGC",
    [
      "aquarium",
      "attract",
      "the way to",
      "Human instincts",
      "motion capture technology",
      "change boring, point to point travel into entertainment"
    ]
  ],
  "1.2": [
    "TFFFFTTF"
  ],
  "1.3": [
    [
      "seamless",
      "aviation",
      "integral",
      "simulation",
      "graphics",
      "landmark",
      "immersive",
      "tangible",
      "synthetic",
      "leverage"
    ],
    [
      "apart",
      "in",
      "from",
      "into",
      "with"
    ],
    [
      "excelled in",
      "sets apart",
      "integrate into",
      "were equipped with",
      "isolated from"
    ],
    "BFGKMOHDAJ"
  ],
  "1.4": [
    "BCB",
    "BBB",
    "CBB",
    "ABC"
  ],
  "1.5": [
    "EADCB"
  ],
  "1.6": [
    [
      "cutting-edge technology",
      "immersive experience",
      "motion control algorithms",
      "perfect fusion",
      "humanoid robot",
      "Spring Festival couplets",
      "integrate into daily life",
      "boost consumer engagement",
      "serve as a platform",
      "merge cultural heritage with technological advancements",
      "blend ancient customs with",
      "features AI-powered applications",
      "a testament to",
      "showcase their latest innovations",
      "tailored to local businesses"
    ]
  ],
  "2.1": [
    "DEABC",
    [
      "digital currency",
      "lives online",
      "financial institution",
      "trades online",
      "actual money",
      null,
      "The next day, the value could be half of that"
    ]
  ],
  "2.2": [
    "BCBBCCCB"
  ],
  "2.3": [
    [
      "tokens",
      "inflation",
      "harnessed",
      "transaction",
      "currency",
      "susceptible",
      "universally",
      "robust",
      "cryptography",
      "volatility"
    ],
    [
      "associated with",
      "wear and tear",
      "in contrast",
      "comes with",
      "are subject to"
    ],
    "MBCDEGNIJK"
  ],
  "2.4": [
    "CCC",
    "BCB",
    "ABC",
    "BBC"
  ],
  "2.5": [
    "BB",
    "2413"
  ],
  "2.6": [
    "BCC"
  ],
  "3.1": [
    "GHDEFIABC",
    [
      "rows",
      "ingenuity",
      "clumsy procedures",
      "electronic precision",
      "big shift",
      "need to be flexible because the world will change",
      "the introduction of these exponential technologies creating a paradigm shift to create education 4.0",
      "use smart robotics, smart computers to make learning more accessible to more people"
    ]
  ],
  "3.2": [
    "BCGAFED"
  ],
  "3.3": [
    [
      "crucial",
      "brink",
      "automating",
      "affordable",
      "facilitator",
      "retention",
      "adaptive",
      "momentum",
      "uniform",
      "poised"
    ],
    [
      "manner",
      "to",
      "ground",
      "own pace",
      "rate of"
    ],
    [
      "at the rate of",
      "gain access to",
      "at one's own pace",
      "gain ground",
      "in a manner"
    ],
    "AGHKNDCIFL"
  ],
  "3.4": [
    "ABB",
    "ABC",
    "BCB",
    "BBC"
  ],
  "3.5": [
    "DB"
  ],
  "3.6": [
    "BCC"
  ],
  "4.1": [
    "CBDFAE",
    [
      "dependable transportation solutions",
      "operational efficiency",
      "intelligent mobility services",
      "track and vehicle status detection",
      "onboard infotainment systems",
      "enhancing roadside vision, upgrading intersections intelligently, facilitating vehicle infrastructure cooperation and advancing autonomous driving",
      null
    ]
  ],
  "4.2": [
    "CBABDCDB"
  ],
  "4.3": [
    [
      "deployment",
      "analytics",
      "degradation",
      "congestion",
      "optimize",
      "equity",
      "pedestrian",
      "urbanization",
      "alleviate",
      "fatalities"
    ],
    [
      "with",
      "in",
      "up",
      "with",
      "for"
    ],
    [
      "free up",
      "align with",
      "With the emergence of",
      "stuck in",
      "account for"
    ],
    "G?BLDMEHAO"
  ],
  "4.4": [
    "BCB",
    "CBB",
    "BCB",
    "DBA"
  ],
  "4.5": [
    "GBBGBBGBGB"
  ],
  "4.6": [
    "BBD"
  ],
  "5.1": [
    "BCAEFD",
    [
      "Smart Healthcare",
      "health parameter",
      "wearable devices",
      "IoT Healthcare",
      "\"Telehealth\"",
      null,
      null
    ]
  ],
  "5.2": [
    "BDCACDBA"
  ],
  "5.3": [
    [
      "rehabilitation",
      "critical",
      "allocation",
      "complication",
      "prioritize",
      "predictive",
      "likelihood",
      "Minimally",
      "Telemedicine",
      "interconnected"
    ],
    [
      "for",
      "to",
      "on",
      "to",
      "out"
    ],
    [
      "focus on",
      "lead to",
      "stand out",
      "contribute to",
      "allow for"
    ],
    "BEGMJKILDN"
  ],
  "5.4": [
    "BBD",
    "CCB",
    "BCB",
    "BBB"
  ],
  "5.5": [
    [
      "weather",
      "For instance",
      "summer",
      "Additionally",
      "extreme heat",
      "On the other hand",
      "snowstorms",
      "also",
      "Furthermore",
      "Similarly",
      "At home",
      "When driving",
      "rainy weather",
      "hot",
      "rainy"
    ]
  ],
  "5.6": [
    "BDC"
  ],
  "6.1": [
    "EBDFAC",
    [
      "appliances",
      "home automation",
      "security, convenience",
      "networked device",
      "home access",
      "artificial intelligence",
      "Beyond the smart home is the smart building",
      "despite smart technology's convenience and efficiencies"
    ]
  ],
  "6.2": [
    "BBACBCDC"
  ],
  "6.3": [
    [
      "encompass",
      "compatibility",
      "monolithic",
      "intuitive",
      "integration",
      "ambient",
      "piecemeal",
      "connectivity"
    ],
    [
      "with",
      "to",
      "into",
      "with",
      "for"
    ],
    [
      "akin to",
      "Integrated with",
      "laying the groundwork for",
      null,
      "Categorize into"
    ],
    "GBLFCNIOAH"
  ],
  "6.4": [
    "BBD",
    "BAC",
    "ABC",
    "BAD"
  ],
  "6.5": [
    [
      "It may be appropriate to classify our friends into three groups such as acquaintances, social friends, and best friends.",
      "The second type of friends is social friends.",
      "Acquaintances are friends we just happen to know in life."
    ],
    "DB"
  ],
  "6.6": [
    "DBA"
  ],
  "7.1": [
    "EBDFAC",
    [
      "prying",
      "sensitive data",
      "quantum communication",
      "unique particles",
      "generated",
      "entangled photons",
      "could make the future of communication hackproof and eavesdropproof",
      "That's because eavesdropping on a typical data transmission doesn't affect the data itself"
    ]
  ],
  "7.2": [
    "DBCBBACC"
  ],
  "7.3": [
    [
      "delve",
      "diagnostic",
      "quantum",
      "eavesdrop",
      "cryptographic",
      "unprecedented",
      "counterfeit",
      "interception",
      "vulnerable",
      "fraudulent"
    ],
    [
      "with",
      "on",
      "into",
      "on",
      "to"
    ],
    [
      "poised to",
      "eavesdrop on",
      "tampered with",
      "on the cusp of",
      "delve into"
    ],
    "BCAMJHNDLF"
  ],
  "7.4": [
    "ACB",
    "BCC",
    "BCB",
    "BCA"
  ],
  "7.5": [
    "AAB"
  ],
  "7.6": [
    "CBA"
  ],
  "8.1": [
    "DEFCAB",
    [
      "genetic",
      "medicine",
      "industrial processes",
      "agricultural industry",
      "healthcare workers",
      "Marine",
      "Yellow biotech refers to food production processes",
      "the branch that deals with the legal side of the biotech field, ensuring that biotech practices abide by an ethical code"
    ]
  ],
  "8.2": [
    "BBCDACBB"
  ],
  "8.3": [
    [
      "transparent",
      "deficiency",
      "habitat",
      "malnutrition",
      "biodiversity",
      "Pesticides",
      "toxic",
      "depletion",
      "prone",
      "herbicide"
    ],
    "NEIFLCDAHK"
  ],
  "8.4": [
    "CBB",
    "BCA",
    "BAA",
    "BCB"
  ],
  "8.6": [
    "BAC"
  ],
  "9.1": [
    "ECDFAB",
    [
      "pay as you go basis",
      "local storage device",
      "cost efficient manner",
      "deployment model",
      "hybrid cloud",
      "the cloud infrastructure",
      "the cloud infrastructure is exclusively operated by a single organization",
      "A hybrid cloud is a combination of the functionalities of both public and private clouds."
    ]
  ],
  "9.2": [
    "CCBBBBCB"
  ],
  "9.3": [
    [
      "advancement",
      "revolutionary",
      "allocate",
      "conversely",
      "redundant",
      "breach",
      "diagnosis",
      "streamlined",
      "scalability",
      "indispensable"
    ],
    [
      "on",
      "up",
      "on",
      "to",
      "to"
    ],
    [
      "rely on",
      "scale up",
      "on a pay-as-you-go basis",
      "access to",
      "shift to"
    ],
    "HOJEKGFLNC"
  ],
  "9.4": [
    "BCB",
    "BCD",
    "BCC",
    "DBB"
  ],
  "9.5": [
    "BDBBBBCB"
  ],
  "9.6": [
    "CAA"
  ],
  "10.1": [
    "BCFEAD",
    [
      "accessed",
      "lawful",
      "excessive",
      "accurate",
      "consent",
      "unauthorized",
      "make personal data policies and practices known to the public",
      "seek compensation from the data user"
    ]
  ],
  "10.2": [
    "CBDBBBCA"
  ],
  "10.3": [
    [
      "vulnerability",
      "intent",
      "malicious",
      "sophisticated",
      "menacing",
      "notorious",
      "vigilant",
      "encrypt",
      "breach",
      "hefty"
    ],
    [
      "into",
      "on",
      "with",
      "on",
      "with"
    ],
    [
      "be converted into",
      "reliant on",
      "fortified with",
      "on the lookout for",
      "intertwined with"
    ],
    "COJHKMGAE?"
  ],
  "10.4": [
    "BCD",
    "ABB",
    "BCB",
    "BBA"
  ],
  "10.5": [
    "CAB"
  ],
  "10.6": [
    "BAB"
  ],
  "11.1": [
    "CDFBEA",
    [
      "Generative AI is a type of deep learning model and it's trained on extremely large sets of data.",
      "third party sites",
      "search engine",
      "manipulate",
      "social media algorithm",
      "It can now use the confidential data directly or indirectly in any future context.",
      "unintentionally"
    ]
  ],
  "11.2": [
    "BBBCACCC"
  ],
  "11.3": [
    [
      null,
      "stifle",
      "pitfalls",
      "mitigate",
      "displacement",
      "vigilant",
      "harness",
      "compass"
    ],
    [
      "within",
      "with",
      "by",
      "from"
    ],
    [
      "transitioning from",
      "accompanied by",
      "embedded within",
      "aligns with"
    ],
    "MCFJHKAEBO"
  ],
  "11.4": [
    "CBA",
    "BBC",
    "DBA",
    "DBA"
  ],
  "11.5": [
    "DACB"
  ],
  "11.6": [
    "BBB"
  ]
};
const all = (root, selector) => Array.from(root.querySelectorAll(selector));
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function check(ok, message) { if (!ok) throw Error(message); }
function visible(el) {
  return el.getClientRects().length && el.ownerDocument.defaultView.getComputedStyle(el).visibility !== 'hidden';
}
function tasks(doc = document) {
  const result = [];
  for (const frame of all(doc, 'iframe').filter(visible)) {
    const d = frame.contentDocument;
    if (!d?.body) continue;
    if ((d.querySelector('.TiMu') || /查看已批阅作业|查看作业详情|查看已完成作业/.test(d.title) || (/api\/work|\/work\//.test(d.URL) && /章节测验/.test(d.body.innerText) && done(d))) && !/exam-ans|mooc2\/work\/dowork/i.test(d.URL)) result.push(d);
    else result.push(...tasks(d));
  }
  return result;
}
const accepted=new WeakSet();
const mappings=new WeakMap();
function finished(d) {
  const f=d.defaultView?.frameElement;
  return accepted.has(d) || done(d) || (f && marked(f));
}
function measure(d){
  return all(d,'.TiMu').filter(q=>!q.querySelector('.TiMu')).map(q=>slotsFor(q).length);
}
function ranges(k,list){
  const g=bank[k];
  if(!g) return [];
  // Resolve full papers in DOM order. Each paper consumes one or more consecutive PDF groups.
  const lengths=list.map(d=>{try{return measure(d).reduce((a,b)=>a+b,0);}catch{return 0;}});
  const count=(a,b)=>g.slice(a,b).reduce((n,x)=>n+x.length,0);
  const observed=courseMap[k]?.papers;
  const regular=k.endsWith('.3') ? (g.length===4?[[0,1],[1,3],[3,4]]:g.map((_,i)=>[i,i+1])) :
    k.endsWith('.4') ? g.map((_,i)=>[i,i+1]) : null;
  let cursor=0;
  const spans=lengths.map(n=>{
    const start=cursor;
    while(cursor<g.length && count(start,cursor)<n)cursor++;
    return n && count(start,cursor)===n ? [start,cursor] : null;
  });
  if(cursor===g.length && spans.every(Boolean)){
    list.forEach((d,i)=>mappings.set(d,{k,span:spans[i]}));
    return spans;
  }
  return list.map((d,i)=>{
    const n=lengths[i];
    const valid=span=>span && count(...span)===n;
    const saved=mappings.get(d);
    if(saved?.k===k && valid(saved.span)) return saved.span;
    if(observed && regular && observed.length===regular.length){
      const body=d.body.innerText.toLowerCase().replace(/\s+/g,' ');
      const names=observed.map((p,j)=>({j,title:p.title.toLowerCase().replace(/\s+/g,' ')}))
        .filter(x=>x.title && body.includes(x.title)).sort((a,b)=>b.title.length-a.title.length);
      if(names.length && names[0].title!==names[1]?.title && valid(regular[names[0].j]))return regular[names[0].j];
    }
    if(regular){
      const m=d.body.innerText.match(/(?:^|\n)\s*(?:Exercise|Activity)\s*(\d+)\b(?:\s*Lecture\s*(\d+))?/i);
      const index=m ? Number(m[1])-1+Number(m[2]||1)-1 : -1;
      const span=regular[list.length===regular.length ? i : index];
      if(valid(span)) return span;
      const matches=regular.filter(valid);
      return matches.length===1 ? matches[0] : null;
    }
    const matches=[];
    for(let a=0;a<g.length;a++) for(let b=a+1;b<=g.length;b++) if(valid([a,b]))matches.push([a,b]);
    return matches.length===1 ? matches[0] : null;
  });
}
function rangeName([a,b]){return '第 '+(a+1)+(b===a+1?'':'–'+b)+' 组';}
function selectedJobs(list){
  const k=key.value;
  const spans=ranges(k,list);
  const selected=list.length>1 && task.value ? Number(task.value)-1 : -1;
  const jobs=[];
  for(const [i,d] of list.entries()){
    if(selected!==-1 && i!==selected || finished(d))continue;
    const span=part.value ? part.value.split(',').map(Number) : spans[i];
    jobs.push({d,i,span,answers:span && bank[k].slice(...span)});
  }
  return jobs;
}
let lastTasks=[],lastShape='';
function refreshTasks(){
  if(key.disabled)return;
  const list=tasks();
  const sizes=list.map(d=>{try{return measure(d).join('+');}catch{return '…';}});
  const shape=key.value+'|'+sizes.map((n,i)=>n+(finished(list[i])?'✓':'')).join('/');
  if(shape===lastShape && list.length===lastTasks.length && list.every((d,i)=>d===lastTasks[i])) return;
  const old=lastTasks[Number(task.value)-1];
  lastTasks=list;
  lastShape=shape;
  task.hidden=list.length<2;
  task.replaceChildren(new Option('全部待做测验 · 按页面顺序',''));
  const spans=ranges(key.value,list);
  list.forEach((d,i)=>{
    const title=(courseMap[key.value]?.papers.length===list.length && courseMap[key.value].papers[i].title) || d.body.innerText.match(/(?:^|\n)\s*(Exercise\s*\d+|Activity\s*\d+(?:\s*Lecture\s*\d+)?|Part\s+[A-D1-9])\b/i)?.[1] || '测验 '+(i+1);
    task.add(new Option(title+' · '+(finished(d)?'已完成':sizes[i]+' 项 · '+(spans[i]?rangeName(spans[i]):'待核对')),String(i+1)));
  });
  if(old && list.length>1 && list.includes(old))task.value=String(list.indexOf(old)+1);
  if(!old || !list.includes(old))part.value='';
  preview(false);
}
function detectChapter(){
  const params=new URLSearchParams(location.search.toLowerCase());
  const id=params.get('chapterid') || params.get('knowledgeid') || '';
  const read = el => (el?.textContent||'').trim().match(/^(\d{1,2}\.\d)(?![\d.])/)?.[1];
  const selectors=['.posCatalog_active,.posCatalog_select,.posCatalog_li.active,.posCatalog_li.current,.current .catalog_name,.active .catalog_name,[aria-current=page],[aria-current=true],.chapterTitle,#chapterName'];
  if(/^\d+$/.test(id)) selectors.push('#cur'+id+',#chapter'+id+',[data-chapterid="'+id+'"],[data-id="'+id+'"],[chapterid="'+id+'"]');
  selectors.push('.chapterName');
  for(const selector of selectors){
    const keys=new Set(all(document,selector).flatMap(el=>[read(el),read(el.querySelector('.catalog_name,.posCatalog_name,.chapterName'))]).filter(Boolean));
    if(keys.size===1) return [...keys][0];
  }
  return '';
}
function detected(){return detectChapter() || chapterFromUrl();}
function selected(el) {
  return el.checked || el.matches('[aria-checked=true],.checked,.selected,.active') ||
    !!el.querySelector('input:checked,[aria-checked=true],.checked,.selected,.check_answer,.check_answer_dx');
}
function field(el, answer, w) {
  let editor = w.UE?.instants?.[el.name] || w.UE?.instants?.[el.id] || Object.values(w.UE?.instants || {}).find(e =>
    e && (e.textarea === el || (el.id && e.key === el.id) || (el.name && e.key === el.name)));
  const clean = s => String(s).replace(/[\u200b\ufeff]/g,'').replace(/\s+/g,' ').trim();
  if (!editor && el.tagName==='TEXTAREA' && !visible(el) && w.UE?.getEditor && el.name) {
    const existing = w.UE.getEditor(el.name);
    check(existing?.isReady && existing.body,'编辑器尚未就绪。');
    editor = existing;
  }
  if (editor) {
    check(editor.isReady !== false,'编辑器正在加载，请稍后再试。');
    return {
      write() {
        const span = el.ownerDocument.createElement('span');
        span.textContent = answer;
        editor.setContent(span.innerHTML);
        editor.sync?.();
      },
      verify: () => clean(editor.getContentTxt()) === clean(answer)
    };
  }
  check(visible(el) && !el.disabled && !el.readOnly,'输入框不可用或编辑器未识别。');
  const select = el.tagName === 'SELECT';
  const option = select && Array.from(el.options).find(o => !o.disabled && (o.value === answer || o.text.trim() === answer));
  check(!select || option,'下拉框缺少对应选项。');
  const value = select ? option.value : answer;
  return {
    write() {
      el.value = value;
      for (const type of ['input','change','blur']) el.dispatchEvent(new w.Event(type,{bubbles:true}));
    },
    verify: () => el.value === value
  };
}
function choice(opts,a,tf,n) {
  const label = el => (el.getAttribute('aria-label') || el.getAttribute('data-value') || el.value || el.innerText || '').trim();
  let target;
  if (tf) {
    const pattern = a === 'T' ? /^(对|正确|true|√|T\b)/i : /^(错|错误|false|×|F\b)/i;
    target = opts.find(o => pattern.test(label(o)));
  } else {
    const codes = opts.map(o => (o.querySelector('.before,.optionLetter')?.textContent?.trim() || label(o)).match(/^([A-O1-9])(?=[.、:：\s]|选择|$)/)?.[1]);
    target = codes.every(Boolean) && new Set(codes).size===codes.length ? opts[codes.indexOf(a)] : opts[/\d/.test(a) ? Number(a)-1 : a.charCodeAt(0)-65];
  }
  check(target && !target.disabled,'第 '+n+' 项找不到选项 '+a);
  return {write(){if (!selected(target)) target.click();}, verify:()=>selected(target)};
}
function slotsFor(root) {
  const slots = [];
  const qs = root.matches?.('.TiMu') ? [root] : all(root,'.TiMu').filter(q => !q.querySelector('.TiMu'));
  for (const [i,q] of qs.entries()) {
    let opts = all(q,'[class*="before-after"]');
    if (!opts.length) opts=all(q,'[role=radio]');
    if (!opts.length) opts=all(q,'input[type=radio]');
    if (!opts.length && /单选题|判断题/.test(q.querySelector('.fontLabel')?.textContent || '')) {
      opts=all(q,'.Zy_ulTop > li,.Zy_ulBottom > li,.optionList > li').filter(el=>!el.querySelector('textarea'));
    }
    const inputs = all(q,'textarea,select,input[type=text]').filter(e => !e.closest('.edui-editor'));
    check(!q.querySelector('input[type=checkbox],[role=checkbox]') && !/多选题/.test(q.querySelector('.fontLabel')?.innerText || ''),'第 '+(i+1)+' 题为多选题，无法按单选处理。');
    if (opts.length) {
      const byGroup = new Map();
      for (const o of opts) {
        const key = o.name || o.querySelector('input[type=radio]')?.name || o.closest('[role=radiogroup],ul,ol') || q;
        if (!byGroup.has(key)) byGroup.set(key,[]);
        byGroup.get(key).push(o);
      }
      for (const set of byGroup.values()) slots.push({opts:set});
    } else {
      check(inputs.length,'第 '+(i+1)+' 题没有识别到可填写控件。');
      for (const el of inputs) slots.push({el});
    }
  }
  return slots;
}
function plan(d,groups){
  const slots=slotsFor(d);
  const answers = groups.flatMap(g => Array.from(g,a=>({a,tf:typeof g==='string' && /^[TF]+$/.test(g),word:Array.isArray(g)})));
  check(slots.length === answers.length,'页面识别到 '+slots.length+' 项，答案有 '+answers.length+' 项。请核对章节或分组。');
  const missing = [];
  const actions = answers.map(({a,tf,word},i)=>{
    const {opts,el} = slots[i];
    if (!a || a==='?') {missing.push(i+1); return null;}
    if (opts) {
      check(!word,'第 '+(i+1)+' 项应为填空，请检查题序。');
      return choice(opts,a,tf,i+1);
    }
    return field(el,a,d.defaultView);
  });
  return {actions,missing};
}
const host = document.createElement('div');
host.id = 'english3-panel';
const rootStyle='all:initial!important;position:fixed!important;display:block!important;visibility:visible!important;opacity:1!important;right:14px!important;top:70px!important;z-index:2147483647!important;pointer-events:auto!important;';
function mount(){
  if(!document.documentElement) return;
  if(!host.isConnected || host.parentNode!==document.documentElement) document.documentElement.append(host);
  if(host.hidden) host.hidden=false;
  if(!host.getClientRects().length || getComputedStyle(host).visibility==='hidden') host.style.cssText=rootStyle;
}
host.style.cssText=rootStyle;
mount();
const ui = host.attachShadow({mode:'open'});
ui.innerHTML = `<style>
details{font:14px/1.55 system-ui;color:#153340;background:white;border:1px solid #bdd7d8;border-radius:14px;padding:12px 16px;box-shadow:0 6px 28px #163d4822}
details[open]{width:min(282px,calc(100vw - 65px));max-height:calc(100vh - 125px);overflow:auto}
summary{cursor:pointer;font-weight:bold;color:#08665f}
select,button{font:inherit;padding:7px;border:1px solid #adcac8;border-radius:7px;background:white;margin:8px 0}
select{width:48%}button{width:100%;background:#07685e;color:white;cursor:pointer}button:disabled{opacity:.5}
small{color:#59717c}pre{font:13px/1.55 system-ui;white-space:pre-wrap;overflow-wrap:anywhere;max-height:145px;overflow:auto;background:#f2f7f7;padding:8px;margin:4px 0}
</style><details open><summary>大学英语 3 · v1.4.1</summary><div id="health" style="color:#07685e">正在加载…</div>
<small>课序号 1000310510160 · 请核对题序</small><br>
<select id="task" style="width:100%" hidden aria-label="页面测验"></select><select id="key" aria-label="小节"><option value="">选择小节</option></select>
<select id="part" aria-label="分组"></select><div id="unit"></div><pre></pre>
<label><input type="checkbox" checked> 填写并核验后自动提交</label>
<br><label><input id="next" type="checkbox" checked> 提交成功后自动切换下一节</label>
<button>运行当前任务</button>
<button id="sequence" style="margin-top:0;background:#204e76">从本节连续运行至 11.6</button>
<button id="stop" hidden style="background:#a43c36">停止连续运行</button>
<div id="trail" style="color:#855019"></div><div role="status"></div></details>`;
const $ = s => ui.querySelector(s);
const task = $('#task'), key = $('#key'), part = $('#part'), run = $('button'), auto = $('input'), info = $('[role=status]');
for (let u=1;u<=11;u++) for(let j=1;j<=6;j++) key.add(new Option(u+'.'+j));
function preview(clear=true){
  if(clear)info.textContent='';
  const bankEntry=bank[key.value];
  const batch=lastTasks.length>1 && !task.value;
  part.disabled=batch || key.disabled;
  if(batch)part.value='';
  run.textContent=batch?'运行本节全部待做测验':'运行当前任务';
  const jobs=bankEntry ? selectedJobs(lastTasks) : [];
  const show=g=>Array.from(g,a=>!a || a==='?'?'【待核对】':a).join(' · ');
  $('pre').textContent=!bankEntry?(key.value?'该节没有可用参考答案。':'选择小节。'):
    !lastTasks.length?'等待题目加载…':!jobs.length?'当前测验已完成。':
    jobs.map(j=>j.span?'测验 '+(j.i+1)+' · '+rangeName(j.span)+'\n'+j.answers.map(show).join('\n'):'测验 '+(j.i+1)+' · 分组不明确，请单独选择').join('\n\n');
  $('#unit').textContent=key.value ? titles[key.value.split('.')[0]] : '';
  run.disabled=!!activeJob || !bankEntry || !inCourse() || key.disabled;
}
task.onchange=()=>{part.value='';preview();};
key.onchange=()=>{
  part.replaceChildren(new Option('自动分组',''));
  const n=bank[key.value]?.length || 0;
  for(let size=1;size<=n;size++) for(let i=0;i+size<=n;i++)
    part.add(new Option(size===n?'整个小节':rangeName([i,i+size]),i+','+(i+size)));
  refreshTasks();
  preview();
};
part.onchange=()=>preview();
const next = $('#next');
auto.onchange = ()=>{ next.disabled=!auto.checked; };
const doneText = /已完成|待批阅|已提交|提交成功|已批阅|已交卷|批阅中/;
const blockedText = /提交失败|提交出错|请勿重复提交|未作答|尚未答完|还有[^。\n]*未答|验证码|网络异常|登录已过期/;
const label = el => (el.innerText || el.value || el.title || el.getAttribute('aria-label') || '').replace(/\s/g,'');
const usable = el => visible(el) && !el.matches(':disabled,.disabled,[aria-disabled=true]');
const buttons = 'button,a,input[type=button],input[type=submit],[role=button],[onclick],.btnblue,.btnBlue,.layui-layer-btn0';
function button(root, pattern) {
  return all(root,buttons).find(el=>pattern.test(label(el)) && usable(el));
}
function done(doc) {
  const text = doc?.body?.innerText || '';
  return !/提交失败|提交出错/.test(text) && (doneText.test(text) || /查看已批阅作业|查看已完成作业/.test(doc?.title || ''));
}
function taskBox(frame){
  return frame.closest('.ans-attach-ct,.ans-job,.ans-job-finished,.ans-cc,.ans-work') || frame.parentElement;
}
function marked(frame){
  const box = taskBox(frame);
  if(!box || box.tagName==='BODY' || all(box,'iframe').length>1) return false;
  return box.matches('.ans-job-finished') || !!box.querySelector('.ans-job-finished') ||
    all(box,'span,em,i,b,div').some(el=>visible(el) && /^(已完成|已提交|待批阅)$/.test(label(el)));
}
function confirmation(docs, before) {
  for(const doc of docs){
    const candidates=all(doc,buttons).filter(el=>!before.has(el) && usable(el));
    for(const el of candidates){
      if(!/^(确定|确认|确认提交|确定提交|提交|继续提交|是)$/.test(label(el))) continue;
      const dialog=el.closest('[role=dialog],dialog,.layui-layer,.popDiv,.popbox,.popBox,.confirmBox,.modal,.artDialog,.alertBox,.pop_main,.popWin');
      const context=dialog || el.parentElement?.parentElement;
      const msg=context?.innerText || '';
      if(blockedText.test(msg)) throw Error('平台提示需处理，请查看提交窗口。');
      if(el.matches('[onclick*="submitCheckTimes"]') ||
         (/提交|交卷/.test(msg) && (dialog || doc===docs[0] || /确认提交|确定提交/.test(msg)))) return el;
    }
  }
}
function nextKey(k){
  const [u,j]=k.split('.').map(Number);
  return j<6 ? u+'.'+(j+1) : u<11 ? (u+1)+'.1' : '';
}
async function advance(k,url,other,oldFrame){
  if(!next.checked){info.textContent='提交成功，已关闭自动切换。';return;}
  const target=nextKey(k);
  if(!target){info.textContent='已完成最后一节。';return;}
  if(other.some(f=>f.isConnected && visible(f) && !accepted.has(f.contentDocument) && !done(f.contentDocument) && !marked(f))){
    info.textContent='已提交。本节还有其他测验，请选择下一份测验。';return;
  }
  info.textContent='已提交，准备切换至 '+target+'…';
  await sleep(650);
  if(location.href!==url || !inCourse() || (detected() && detected()!==k)) return;
  const pending = tasks().some(t=>t.defaultView?.frameElement!==oldFrame && !finished(t));
  check(!pending,'已提交。本节还有其他测验，请先完成。');
  let link = courseLink(target) || all(document,'.jb_btn.nextChapter,.nextChapter,#prevNextFocusNext').find(usable);
  if(!link) link = button(document,/^(下一节|下一章节|下一章|下一小节)[>›»]?$/);
  if(!link) link=all(document,'.posCatalog_name,.catalog_name,.posCatalog_li,[id^="cur"] a,[onclick*="getTeacherAjax"],[onclick*="loadChapter"]').find(el=>
    usable(el) && (el.innerText || '').trim().match(/^(\d+\.\d)(?![\d.])/)?.[1]===target);
  check(link,'提交成功，未找到下一节入口。请展开右侧目录。');
  const oldSrc=oldFrame.src, oldDoc=oldFrame.contentDocument;
  link.click();
  for(let i=0;i<50;i++){
    await sleep(200);
    const active=detected();
    if(active===target || location.href!==url || !oldFrame.isConnected || oldFrame.src!==oldSrc || oldFrame.contentDocument!==oldDoc){
      if(!inCourse()) return;
      key.value=active && active!==k ? active : target;
      key.onchange();
      lastTasks=[];
      task.replaceChildren();
      info.textContent='已切换，请核对当前小节和分组。';
      return;
    }
  }
  info.textContent='已提交并点击下一节，尚未检测到切换，请查看目录。';
}
async function submitAndAdvance(d,w,url,allowNext){
  const frame=w.frameElement, k=key.value;
  const other=tasks().filter(t=>t!==d).map(t=>t.defaultView.frameElement);
  const docs=[...new Set([d,frame.ownerDocument,document])];
  const before=new Set(docs.flatMap(doc=>all(doc,buttons).filter(usable)));
  const initialMark=marked(frame);
  const box=taskBox(frame);
  const notifications=()=>docs.slice(1).flatMap(doc=>all(doc,'[role=status],[role=alert],.layui-layer-msg,.layui-layer-content,.toast,.tips,.alert-success').filter(visible));
  const previous=new Map(notifications().map(el=>[el,label(el)]));
  const go=button(d,/^(提交|提交作业|提交答案|提交测验|交卷)$/);
  check(typeof w.btnBlueSubmit==='function' || go,'已填写，未找到提交按钮。');
  submitted.add(d);
  info.textContent='正在提交，等待平台确认…';
  let confirmed=false;
  try{
    if(typeof w.btnBlueSubmit==='function') await w.btnBlueSubmit();
    else go.click();
    for(let i=0;i<100;i++){
      await sleep(200);
      if(!inCourse() || location.href!==url || (detected() && detected()!==k)){
        if(inCourse() && detected()===nextKey(k)){key.value=detected(); key.onchange();}
        info.textContent='页面已切换，未再次跳转。';return;
      }
      const replacement=box?.isConnected && box.tagName!=='BODY' && box.querySelectorAll('iframe').length===1 ? box.querySelector('iframe') : null;
      const activeFrame=frame.isConnected ? frame : replacement;
      const live=activeFrame?.contentDocument;
      const notice=notifications().filter(el=>previous.get(el)!==label(el)).map(label).join(' ');
      check(!blockedText.test(notice),'平台提示提交失败或需要检查，已停止跳转。');
      const text=live?.body?.innerText || '';
      check(!blockedText.test(text),'提交未完成，请检查答题页或平台提示。');
      if(done(live) || /提交成功|成功提交/.test(notice) || (!initialMark && activeFrame && marked(activeFrame))){
        accepted.add(d);
        if(live)accepted.add(live);
        info.textContent='已收到提交成功提示。';
        if(allowNext)await advance(k,url,other,activeFrame || frame);
        return true;
      }
      if(confirmed || live!==d || !frame.isConnected) continue;
      if(cancelled)return false;
      const ok=confirmation(docs,before);
      if(ok){
        ok.click();
        confirmed=true;
      } else if(i>=6 && typeof w.submitCheckTimes==='function' && d.querySelector('.TiMu')){
        await w.submitCheckTimes();
        confirmed=true;
      }
      if(confirmed) info.textContent='已确认提交，等待平台返回完成状态…';
    }
    info.textContent='20 秒内未检测到提交成功，已留在本节。请检查平台状态后再操作。';
  } catch(e){
    if(!confirmed && !done(frame.contentDocument)) submitted.delete(d);
    throw e;
  }
}

const submitted = new WeakSet();
run.onclick=()=>{if(!activeJob){cancelled=false;return runSection(false);}};
async function runSection(continuous){
  const controls=[key,part,task,run,auto,next];
  try{
    check(!key.disabled && inCourse(),'未核实目标课程。');
    const list=tasks(),url=location.href,k=key.value;
    check(list.length,'等待习题加载后再试。');
    check(list.length===lastTasks.length && list.every((d,i)=>d===lastTasks[i]),'测验刚刚发生变化，请核对后重试。');
    check(!part.value || task.value || list.length===1,'手动分组时请先选定一份测验。');
    const jobs=selectedJobs(list);
    check(jobs.length,'选中的测验已完成，请查看其他测验。');
    for(const el of controls) el.disabled=true;
    function guard(d){
      check(!cancelled,"已停止。");
      check(inCourse() && location.href===url && tasks().includes(d) && key.value===k,'页面已改变，停止操作。');
      const active=detected();
      check(!active || active===k,'当前目录为 '+active+'，与所选小节不符。');
      check(!finished(d) && !submitted.has(d),'测验已提交或正在等待回执。');
    }
    // Verify the complete mapping before writing the first paper.
    for(const job of jobs){
      const {d,i,span,answers}=job;
      guard(d);
      check(span,'第 '+(i+1)+' 份无法唯一匹配。请等整页加载或单独选择该份和答案组。');
      if(k==='1.1' && answers.length===2)check(measure(d).join(',')==='6,6','1.1 应有两题，每题 6 空。');
      if(!part.value && k.endsWith('.3') && answers.length>1 && list.length>1){
        const sizes=measure(d);
        check(sizes.length===1 || sizes.join(',')===answers.map(g=>g.length).join(','),'第 '+(i+1)+' 份题目与分组不符。');
      }
      plan(d,answers);
    }
    const pending=[];
    for(const [idx,{d,i,span,answers}] of jobs.entries()){
      guard(d);
      const {actions,missing}=plan(d,answers);
      info.textContent='测验 '+(i+1)+' · '+rangeName(span)+' · 正在填写 '+actions.length+' 项…';
      for(const action of actions){
        if(!action)continue;
        guard(d);
        action.write();
        await sleep(70);
      }
      await sleep(450);
      guard(d);
      const bad=plan(d,answers).actions.flatMap((a,j)=>a&&!a.verify()?[j+1]:[]);
      check(!bad.length,'测验 '+(i+1)+' 第 '+bad.join('、')+' 项未通过回读检查，已停止。');
      if(missing.length){pending.push('测验 '+(i+1)+' 已留出第 '+missing.join('、')+' 项');continue;}
      if(auto.checked){
        const last=!continuous && idx===jobs.length-1 && !pending.length;
        const ok=await submitAndAdvance(d,d.defaultView,url,last);
        if(!ok)return;
      }
    }
    if(pending.length)info.textContent=pending.join('。')+'。这些测验需人工核对，未自动提交。';
    else if(!auto.checked)info.textContent='已填写并核验 '+jobs.length+' 份测验，未提交。';
    return pending.length?'review':'ok';
  }catch(e){info.textContent=e.message || String(e);return false;}
  finally{
    for(const el of controls)el.disabled=false;
    next.disabled=!auto.checked;
    refreshTasks();
    preview(false);
  }
};
let lastChapter='',lastUrl='',lastReady=null;
const health=$('#health');
function syncPanel(force=false){
  mount();
  if(key.disabled) return;
  try{
    const ready=inCourse();
    const chapter=detected();
    seq.hidden=!!activeJob || !chapterFromUrl() || chapter.startsWith('12.');
    const changed=lastUrl!==location.href || (chapter && chapter!==lastChapter);
    if(changed){
      lastUrl=location.href;
      lastChapter=chapter;
      key.value=chapter;
      key.onchange();
    }
    const old=lastTasks;
    refreshTasks();
    if(ready!==lastReady || force || changed || old!==lastTasks){
      lastReady=ready;
      health.textContent=!ready?'未核实目标课程，暂不执行。':
        chapter.startsWith('12.')?'写作视频 · 无测验':chapter==='8.5' && !lastTasks.length?'本节暂无内容':!lastTasks.length?'已启动 · 等待习题加载':('已启动 · 识别到 '+lastTasks.length+' 份测验');
      run.disabled=!!activeJob || !ready || !bank[key.value];
    }
  }catch(e){health.textContent='加载中 · '+e.message;}
}
function recover(){
  mount();
  $('details').open=true;
  syncPanel(true);
}
window.addEventListener('keydown',e=>{
  if(e.altKey && e.shiftKey && e.code==='KeyE') recover();
},true);
window.addEventListener('pageshow',recover);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPanel(true);});
const seq=$('#sequence'), stop=$('#stop'), trail=$('#trail');
// 班级参数仅用于隔离同一标签页的续跑记录，不参与课程校验。
const sessionKey='eng3:266073559:v141:'+(pageIds.get('clazzid') || pageIds.get('classid') || 'default');
let activeJob=null, cancelled=false;
function chapterFromUrl(){
  const id=new URLSearchParams(location.search.toLowerCase()).get('chapterid');
  return Object.keys(courseMap).find(k=>courseMap[k].id===id) || '';
}
function courseLink(target){
  const code=courseMap[target]?.id;
  if(code){
    const item=document.getElementById('cur'+code);
    const hit=item?.querySelector('.posCatalog_name') || item;
    if(hit && hit.textContent.trim().startsWith(target+' '))return hit;
  }
  return all(document,'.posCatalog_name,.catalog_name,[data-chapterid],[onclick*="getTeacherAjax"]').find(el=>{
    const s=(el.innerText || el.textContent || '').trim();
    return s.match(/^(\d+\.\d)(?![\d.])/)?.[1]===target;
  });
}
function saveQueue(job){
  sessionStorage.setItem(sessionKey,JSON.stringify({k:job.k,todo:job.todo,expiry:Date.now()+90000}));
}
function statusLine(job,text){
  trail.textContent=text+(job.todo.length?' · 待核对 '+job.todo.join('、'):'');
}
function stopQueue(msg){
  if(msg.startsWith("已检查到"))info.textContent="";
  const job=activeJob;
  if(!job)trail.textContent=msg;
  activeJob=null;
  sessionStorage.removeItem(sessionKey);
  stop.hidden=true;seq.hidden=false;seq.disabled=false;
  if(job)statusLine(job,msg);
  if(!key.disabled)preview(false);
}
stop.onclick=()=>{
  cancelled=true;
  stopQueue('已停止，已发出的提交无法撤销');

};
function validatePage(code,docs){
  const spec=courseMap[code].papers;
  if(!spec.length)return code==='8.5' && !docs.length;
  if(!docs.length || docs.length!==spec.length)return false;
  return docs.every((d,i)=>{
    if(finished(d))return true;
    const actual=slotsFor(d), p=spec[i];
    if(!p || actual.length!==p.n || actual.filter(s=>s.opts).length!==p.c)return false;
    if(p.blanks.length && measure(d).filter((n,j)=>j<p.blanks.length).join()!==p.blanks.join())return false;
    return true;
  });
}
function directoryGuard(k){
  const byId=chapterFromUrl(), visibleKey=detectChapter();
  return inCourse() && byId===k && (!visibleKey || visibleKey===k);
}
async function follow(job,previous=[]){
  if(activeJob!==job)return;
  check(directoryGuard(job.k),'目录与章节链接不符，停止运行。');
  const k=job.k;
  statusLine(job,'正在核对 '+k);
  let stable=0, last=[], docs=[];
  for(let i=0;i<60;i++){
    await sleep(400);
    if(activeJob!==job)return;
    if(!directoryGuard(k))throw Error('当前章节已改变');
    docs=tasks();
    let ready=false;
    try{ready=validatePage(k,docs) && !docs.some(d=>previous.includes(d));}catch{}
    stable=ready ? (docs.every((d,j)=>d===last[j])?stable+1:1) : 0;
    last=docs;
    if(stable>=3)break;
  }
  check(stable>=3,k+' 测验未加载完整或题型变化，请检查');
  const pending=docs.filter(d=>!finished(d));
  if(pending.length && bank[k]){
    syncPanel(true);
    key.value=k;
    key.onchange();
    task.value='';task.onchange();
    check(auto.checked && next.checked,'已关闭提交或自动切换');
    statusLine(job,'连续运行 '+k);
    const result=await runSection(true);
    if(activeJob!==job)return;
    check(result,info.textContent || k+' 未确认提交');
    if(result==='review')job.todo.push(k);
  }else if(pending.length)job.todo.push(k);
  check(directoryGuard(k),'目录已改变，停止运行。');
  if(activeJob!==job)return;
  check(auto.checked && next.checked,'已关闭提交或自动切换');
  const target=nextKey(k);
  if(!target){stopQueue('已检查到 '+k);return;}
  const link=courseLink(target) || all(document,'.jb_btn.nextChapter,.nextChapter,#prevNextFocusNext').find(usable);
  check(link,'未找到 '+target+' 入口');
  statusLine(job,k+' → '+target);
  job.k=target;
  saveQueue(job);
  link.click();
  for(let i=0;i<50;i++){
    await sleep(300);
    if(activeJob!==job)return;
    if(directoryGuard(target))return follow(job,docs);
    const current=chapterFromUrl();
    if(current && current!==k && current!==target)break;
  }
  throw Error('未切换到 '+target);
}
function begin(job){
  if(activeJob || key.disabled)return;
  if(!courseMap[job.k] || job.k.startsWith('12.') || !directoryGuard(job.k)){
    trail.textContent='请先打开目标课程的章节页，等待目录加载。';return;
  }
  if(!auto.checked || !next.checked){
    trail.textContent='连续运行需要勾选自动提交和自动切换。';return;
  }
  cancelled=false;activeJob=job;stop.hidden=false;seq.hidden=true;
  run.disabled=true;seq.disabled=true;
  follow(job).catch(e=>{if(activeJob===job)stopQueue('已暂停 · '+e.message);});
}
seq.onclick=()=>begin({k:chapterFromUrl(),todo:[]});
try{
  const saved=JSON.parse(sessionStorage.getItem(sessionKey)||'null');
  if(saved){
    sessionStorage.removeItem(sessionKey);
    if(saved.expiry>Date.now() && saved.k===chapterFromUrl() && Array.isArray(saved.todo)){
      trail.textContent='即将继续 '+saved.k;
      stop.hidden=false;seq.hidden=true;
      setTimeout(()=>{if(!cancelled && !activeJob){stop.hidden=true;seq.hidden=false;begin(saved);}},1500);
    }
  }
}catch{}

setInterval(syncPanel,900);
syncPanel(true);
window.__english3Restore141=recover;
})();
