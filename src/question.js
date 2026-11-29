// ==================================================== //
// ==== ملف الأسئلة الـ 10 وسلم الجوائز (عربي) ====== //
// ==================================================== //

import { letsPlayAudio, isAudioEnabled } from "./audio.js";
import { resetState } from "./gameState.js";
import { handleAnswer } from "./answer.js";

// سلم الجوائز الـ 10
const PRIZE_LADDER = [
  "1 قرش",
  "3 قروش",
  "5 قروش",
  "10 قروش",
  "20 قرش",
  "ربع دينار",
  "نص دينار",
  "دينار واحد",
  "دينار ونص",
  "1.99 دينار"
];

// قائمة الأسئلة الـ 10 (عدّل النصوص هنا بحريتك)
const QUESTIONS = [
  {
    question: "في أي عام استقلت المملكة الأردنية الهاشمية؟",
    content: ["1945", "1946", "1948", "1952"],
    correct: 1
  },
  {
    question: "ما الكوكب المعروف بالكوكب الأحمر؟",
    content: ["الزهرة", "المريخ", "زحل", "عطارد"],
    correct: 1
  },
  {
    question: "ما المنتخب الذي فاز ببطولة كأس العالم عام 1998؟",
    content: ["البرازيل", "فرنسا", "ألمانيا", "إيطاليا"],
    correct: 1
  },
  {
    question: "من هو أول لاعب عربي يفوز بدوري أبطال أوروبا؟",
    content: ["محمد صلاح", "رياض محرز", "رابح ماجر", "أشرف حكيمي"],
    correct: 2
  },
  {
    question: "كم عدد الكروموسومات في الخلية البشرية الطبيعية؟",
    content: ["23", "44", "46", "48"],
    correct: 2
  },
  {
    question: "ما اللغة المستخدمة في بناء هيكل صفحات الويب؟",
    content: ["HTML", "Python", "C++", "Java"],
    correct: 0
  },
  {
    question: "كم سنة لبث أهل الكهف في كهفهم؟",
    content: ["200 سنة", "300 سنة", "309 سنوات", "350 سنة"],
    correct: 2
  },
  {
    question: "ما اسم الجبل الذي استقرت عليه سفينة نوح؟",
    content: ["جبل أحد", "جبل الطور", "جبل الجودي", "جبل عرفات"],
    correct: 2
  },
  {
    question: "من مؤلف رواية «الجريمة والعقاب»؟",
    content: ["ليو تولستوي", "فيودور دوستويفسكي", "أنطون تشيخوف", "فيكتور هوغو"],
    correct: 1
  },
  {
    question: "كم استمرت حرب المئة عام بين إنجلترا وفرنسا فعليًا؟",
    content: ["100 عام", "106 أعوام", "116 عامًا", "120 عامًا"],
    correct: 2
  }
];

let currentQuestionIndex = 0;

function getCurrentQuestionIndex() {
  return currentQuestionIndex;
}

function setCurrentQuestionIndex(index) {
  currentQuestionIndex = index;
}

// تحديث تمييز سلم الجوائز
function updateMoneyLadder(levelIndex) {
  const items = document.querySelectorAll("#money-ladder li");
  items.forEach((item) => {
    item.classList.remove("money-active");
    if (Number(item.dataset.level) === levelIndex) {
      item.classList.add("money-active");
    }
  });

  const badge = document.getElementById("current-prize-badge");
  if (badge) {
    badge.textContent = `السؤال ${levelIndex + 1} من 10 • قيمة الجائزة: ${PRIZE_LADDER[levelIndex]}`;
  }
}

// عرض السؤال الحالي
function displayNextQuestion() {
  resetState();
  if (isAudioEnabled()) {
    letsPlayAudio.play().catch(() => {});
  }

  const questionObj = QUESTIONS[currentQuestionIndex];
  localStorage.setItem("currentQuestion", JSON.stringify(questionObj));
  updateMoneyLadder(currentQuestionIndex);
  displayQuestion(questionObj);
}

function displayQuestion(questionObject) {
  const questionCard = document.getElementById("question-card");
  questionCard.innerHTML = `<h2>${questionObject.question}</h2>`;

  const letters = ["أ:", "ب:", "ج:", "د:"];
  const optionIds = ["option-one", "option-two", "option-three", "option-four"];

  optionIds.forEach((id, idx) => {
    const el = document.getElementById(id);
    el.innerHTML = `
      <span class="text-orange font-black ml-2">${letters[idx]}</span>
      <span>${questionObject.content[idx]}</span>
    `;
    el.onclick = handleAnswer;
  });
}

export {
  QUESTIONS,
  PRIZE_LADDER,
  getCurrentQuestionIndex,
  setCurrentQuestionIndex,
  displayNextQuestion,
  updateMoneyLadder
};
```[cite: 1]

يمكنك نسخ الكود واستبداله بالكامل في ملف `question.js`.
