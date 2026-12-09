function replace(word) {
  const replacements = document.querySelectorAll(".content");
  replacements.forEach((replacement) => {
    replacement.innerHTML = replacement.innerHTML.replace(
      new RegExp(`\\b${word}\\b`, "gi"),
      `<span class="underLine">${word}</span>`,
    );
  });
  //word meaning
  const wordMeanings = {
    lonely: "孤独",
    happy: "快乐",
    sad: "悲伤",
    a: "一个",
    all: "所有",
    along: "沿着",
    and: "和",
    as: "像；如同",
    at: "在",
    be: "是",
    beneath: "在……下面",
    beside: "在……旁边",
    bliss: "极乐；幸福",
    breeze: "微风",
    brought: "带来",
    but: "但是",
    cloud: "云",
    company: "陪伴；同伴",
    continuous: "连续的；绵延的",
    could: "能够",
    couch: "沙发；卧榻",
    crowd: "人群",
    dance: "舞蹈",
    danced: "舞动了",
    dances: "舞动",
    dancing: "舞动着",
    daffodils: "水仙花",
    eye: "眼睛",
    flash: "闪现",
    fills: "充满",
    floats: "飘浮",
    for: "因为；对于",
    fluttering: "飘动着",
    gay: "快乐的",
    gazed: "凝视了",
    glee: "欢喜",
    glance: "一瞥",
    golden: "金黄色的",
    had: "曾经；有",
    heads: "头",
    heart: "心",
    high: "高处",
    hills: "山丘",
    host: "一群",
    i: "我",
    in: "在……里面",
    inward: "内心的",
    is: "是",
    jocund: "快乐的",
    lake: "湖",
    lie: "躺",
    line: "队列；一行",
    little: "很少的",
    lonely: "孤独的",
    margin: "边缘；岸边",
    me: "我",
    milky: "乳白色的",
    mood: "心情",
    my: "我的",
    "never-ending": "无尽的",
    not: "不",
    of: "……的",
    oft: "常常",
    on: "在……上",
    once: "一次",
    or: "或者",
    "o'er": "越过；在……上方",
    "out-did": "胜过",
    pensive: "沉思的",
    poet: "诗人",
    pleasure: "快乐",
    saw: "看见了",
    shine: "闪耀",
    show: "景象",
    solitude: "独处",
    sparkling: "闪闪发光的",
    sprightly: "活泼欢快的",
    stars: "星星",
    stretched: "延伸了",
    such: "如此的",
    ten: "十",
    that: "那；那个",
    the: "这；那",
    their: "他们的",
    them: "他们",
    then: "然后",
    they: "他们",
    thousand: "千",
    thought: "想到；认为",
    to: "到；向",
    tossing: "摇摆着",
    trees: "树",
    twinkle: "闪烁",
    upon: "在……之上",
    vacant: "空虚的；茫然的",
    vales: "山谷",
    wandered: "漫游了",
    waves: "波浪",
    way: "道路,(Milky Way 中指)银河",
    wealth: "财富；宝贵的东西",
    when: "当……时",
    which: "……的那个；哪一个",
    with: "和；带着",
  };
  document.querySelectorAll(".underLine").forEach((element) => {
    element.addEventListener("click", () => {
      const wordItself = document.getElementById("word-itself");
      const wordMeaning = document.getElementById("word-meaning");
      wordItself.textContent = word;
      wordMeaning.textContent = wordMeanings[word.toLowerCase()] ?? "暂无释义";
      const bottomSheet = document.querySelector(".bottom-sheet");
      bottomSheet.classList.add("show");
    });
  });
}
const submitButton = document.getElementById("submit");
const inputword = document.getElementById("input");
submitButton.addEventListener("click", () => {
  const word = inputword.value.trim();
  replace(word);
});

const body = document.body;
body.addEventListener("click", (event) => {
  const bottomSheet = document.querySelector(".bottom-sheet");
  if (
    !event.target.closest(".bottom-sheet") &&
    !event.target.closest(".underLine")
  ) {
    bottomSheet.classList.remove("show");
  }
});

// Show input field when the "set" button is clicked
const set = document.querySelector(".set");
set.addEventListener("click", () => {
  const input = document.querySelector(".input");
  input.classList.add("show");
});
body.addEventListener("click", (event) => {
  const input = document.querySelector(".input");
  if (!event.target.closest(".input") && !event.target.closest(".set")) {
    input.classList.remove("show");
  }
});
