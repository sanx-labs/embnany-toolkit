// 每日活动配置：改 keywords / hashtags 即可，页面约 2 秒内自动热更新。
const DEFAULT_EVENT = "EmiBonnie";

// DEFENSE 线索数据源：接入 Notion 前先读本地空列表。
const DEFENSE_DATA_URL = "/public/defense/clues.json";
const DEFENSE_FALLBACK_URL = "/public/defense/clues.json";

const EVENT_CONFIGS = {
  EmiBonnie: {
    name: "EmiBonnie",
    keywords: "NA",
    hashtags: "#EmiBonnie",
  },
  Emi: {
    name: "Emi",
    keywords: "NA",
    hashtags: "#emiamily",
  },
  Bonnie: {
    name: "Bonnie",
    keywords: "NA",
    hashtags: "#beonnnie",
  },
  Any: {
    name: "Any",
    keywords: "FOURTHANY MEDIHEAL POP UP",
    hashtags: "#MEDIHEALxFourthAny\n#MEDIHEALThailand",
  },
  EmiBonnieAny: {
    name: "EmiBonnieAny",
    keywords: "NA",
    hashtags: "#EmiBonnieAny",
  },
  EmiAny: {
    name: "EmiAny",
    keywords: "NA",
    hashtags: "#NA",
  },
  BonnieAny: {
    name: "BonnieAny",
    keywords: "NA",
    hashtags: "#NA",
  },
};
