/*soru tablosunu yaz */
const questions = [
  { q: "1. 12 + 7 = ?", options: ["18", "19", "20", "21"], answer: 1 },
  { q: "2. 25 - 9 = ?", options: ["16", "15", "17", "14"], answer: 0 },
  { q: "3. 8 + 14 = ?", options: ["23", "21", "22", "24"], answer: 2 },
  { q: "4. 30 - 17 = ?", options: ["13", "12", "14", "15"], answer: 0 },
  { q: "5. 9 + 6 = ?", options: ["14", "15", "16", "13"], answer: 1 },
  { q: "6. 40 - 25 = ?", options: ["15", "14", "16", "13"], answer: 0 },
  { q: "7. 5 + 19 = ?", options: ["23", "24", "25", "26"], answer: 1 },
  { q: "8. 60 - 42 = ?", options: ["17", "18", "19", "20"], answer: 1 },
  { q: "9. 10 + 10 = ?", options: ["19", "20", "21", "22"], answer: 1 },
  { q: "10. 18 - 9 = ?", options: ["8", "9", "10", "11"], answer: 1 },
];
/* verileri tanımla*/
let current = 0;
let answers = Array(questions.length).fill(null);
let timer = 5 * 60;
let interval;
let started = false;
/* soru alanı açılınca içini düzenle cevaplar radio  önceki sonraki soru yapabilisn*/
function renderQuestion() {
  document.getElementById("question").textContent = questions[current].q;
  const opts = questions[current].options
    .map(
      (opt, i) => `
    <label>
      <input type="radio" name="option" value="${i}" ${
        answers[current] == i ? "checked" : ""
      }>
      ${opt}
    </label>
  `
    )
    .join("");
  document.getElementById("options").innerHTML = opts;
  document.getElementById("progress").textContent = `${current + 1} / ${
    questions.length
  }`;
  document.getElementById("prevBtn").disabled = current === 0;
  document.getElementById("nextBtn").style.display =
    current === questions.length - 1 ? "none" : "";
  document.getElementById("finishBtn").style.display =
    current === questions.length - 1 ? "" : "none";
}
/*süre koy dakika saniye geri saysın*/
function startTimer() {
  interval = setInterval(() => {
    timer--;
    const min = String(Math.floor(timer / 60)).padStart(2, "0");
    const sec = String(timer % 60).padStart(2, "0");
    document.getElementById("timer").textContent = `${min}:${sec}`;
    if (timer <= 0) {
      clearInterval(interval);
      finishQuiz();
    }
  }, 1000);
}
/*şık seçince onu tut cevap index şeklinde */
document.getElementById("options").addEventListener("change", function (e) {
  if (e.target.name === "option") {
    answers[current] = Number(e.target.value);
  }
});
/*önceki buton olcak */
document.getElementById("prevBtn").onclick = function () {
  if (current > 0) {
    current--;
    renderQuestion();
  }
};
/*sonraki buton olcak */
document.getElementById("nextBtn").onclick = function () {
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  }
};
/*son soruda bitir butonu olcak */
document.getElementById("finishBtn").onclick = finishQuiz;
/*sınvı bitirdiğin an süre durur her soru 10 puan sayılrı doğrular kullanıcı ev sonuç eşleşrir */
function finishQuiz() {
  clearInterval(interval);
  let correctCount = 0;
  for (let i = 0; i < questions.length; i++) {
    if (answers[i] === questions[i].answer) correctCount++;
  }
  let score = correctCount * 10;
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const usedUsers = JSON.parse(localStorage.getItem("quizUsers") || "[]");
  const timeUsed = 5 * 60 - timer;
  usedUsers.push({
    username: user.username,
    score,
    time: timeUsed,
    answers: answers,
  });
  localStorage.setItem("quizUsers", JSON.stringify(usedUsers));
  localStorage.removeItem("currentUser");
  window.location.href = "results.html";
}
/*sadece bir kez giirş yapılabilir soru gösterilir girmediyse */
window.onload = function () {
  if (!localStorage.getItem("currentUser")) {
    window.location.href = "index.html";
    return;
  }
  renderQuestion();
  if (!started) {
    startTimer();
    started = true;
  }
};
