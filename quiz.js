
const questions = [
  {
    question: "کدام سیاره به سیاره سرخ معروف است؟",
    answers: ["زمین", "مریخ", "زحل", "مشتری"],
    correct: 1
  },
  {
    question: "بزرگ‌ترین اقیانوس جهان کدام است؟",
    answers: ["اطلس", "هند", "آرام", "منجمد شمالی"],
    correct: 2
  },
  {
    question: "HTML مخفف چیست؟",
    answers: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "Home Tool Markup Language",
      "Hyper Transfer Main Link"
    ],
    correct: 0
  },
  {
    question: "کدام حیوان سریع‌تر است؟",
    answers: ["شیر", "یوزپلنگ", "اسب", "گرگ"],
    correct: 1
  },
  {
    question: "عدد بعدی چیست؟ 2, 4, 8, 16, ?",
    answers: ["20", "24", "32", "30"],
    correct: 2
  }
];

let score = 0;

console.log("🎯 WELCOME TO QUIZ CHALLENGE!");

function playQuiz() {
  questions.forEach((q, index) => {
    console.log(`\nQuestion ${index + 1}: ${q.question}`);

    q.answers.forEach((answer, i) => {
      console.log(`${i + 1}. ${answer}`);
    });

    const answer = prompt("جواب را با عدد 1 تا 4 وارد کن:");

    if (Number(answer) - 1 === q.correct) {
      console.log("✅ جواب درست!");
      score++;
    } else {
      console.log("❌ جواب اشتباه!");
      console.log("جواب درست: " + q.answers[q.correct]);
    }
  });

  console.log("\n🏆 QUIZ FINISHED!");
  console.log(`امتیاز تو: ${score} از ${questions.length}`);

  if (score === questions.length) {
    console.log("🔥 فوق‌العاده!");
  } else if (score >= 3) {
    console.log("👏 عالی بود!");
  } else {
    console.log("💪 دوباره تلاش کن!");
  }
}

playQuiz();
