/*kullanıcı kaydı al */

let users = JSON.parse(localStorage.getItem("quizUsers") || "[]");
let filteredUsers = [...users];
/*soru tanımla şıkları ve doğru cevabı da oloacalk */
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
/*bir fonksiyon oluştur tbody al buna göre tablo oluştur tabloda sıra  no kullanıcı puanı ve süresi ollcak ekstadan sonuçlarını görebileceği + butonu olsun */
function renderTable(data) {
  const tbody = document.querySelector("#resultsTable tbody");
  tbody.innerHTML = "";
  data.forEach((u, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${u.username}</td>
      <td>${u.score}</td>
      <td>${u.time}</td>
      <td>
        <button class="expand-btn" data-idx="${idx}">+</button>
        <div class="details" id="details-${idx}" style="display:none;"></div>
      </td>
    `;
    tbody.appendChild(tr);
  });
  /* + butonu için cevapları kullanıcının alır ve listelenir her cevaba link koy soru detayı gözükür */
  document.querySelectorAll(".expand-btn").forEach((btn) => {
    btn.onclick = function () {
      const idx = this.getAttribute("data-idx");
      const detailsDiv = document.getElementById(`details-${idx}`);
      if (
        detailsDiv.style.display === "none" ||
        detailsDiv.style.display === ""
      ) {
        const user = filteredUsers[idx];
        let html = "<ul>";
        if (user.answers && Array.isArray(user.answers)) {
          user.answers.forEach((ans, i) => {
            const dogru = ans === questions[i].answer;
            html += `<li>
              <span class="question-link" data-user="${idx}" data-q="${i}" style="cursor:pointer;text-decoration:underline;">
                ${i + 1} - ${dogru ? "Doğru" : "Yanlış"}
              </span>
            </li>`;
          });
        } else {
          html += "<li>Detaylı cevap kaydı yok (eski sınav)</li>";
        }
        html += "</ul>";
        detailsDiv.innerHTML = html;
        detailsDiv.style.display = "block";

        detailsDiv.querySelectorAll(".question-link").forEach((link) => {
          link.onclick = function () {
            const userIdx = this.getAttribute("data-user");
            const qIdx = this.getAttribute("data-q");
            showQuestionModal(filteredUsers[userIdx], parseInt(qIdx));
          };
        });
      } else {
        detailsDiv.style.display = "none";
      }
    };
  });
}
/* linktne girilen soru içeriğini düzenlçe */
function showQuestionModal(user, qIdx) {
  let modal = document.getElementById("questionModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "questionModal";
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100vw";
    modal.style.height = "100vh";
    modal.style.background = "rgba(0,0,0,0.5)";
    modal.style.display = "flex";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.style.zIndex = "9999";
    document.body.appendChild(modal);
  }
  const q = questions[qIdx];
  let html = `<div style="background:#fff;padding:32px;min-width:320px;position:relative;border-radius:8px;">
    <span id="closeModal" style="position:absolute;top:8px;right:16px;cursor:pointer;font-size:24px;">&times;</span>
    <div style="font-weight:bold;margin-bottom:16px;">${q.q}</div>
    <div>`;
  q.options.forEach((opt, i) => {
    let style =
      "padding:8px 16px;margin:4px;display:inline-block;border-radius:6px;border:1px solid #ccc;";

    if (
      (user.answers[qIdx] === undefined || user.answers[qIdx] === null) &&
      i === q.answer
    ) {
      style += "background:#b3d8fd;";
    } else {
      if (i === q.answer) style += "background:#c8f7c5;";
      if (user.answers[qIdx] === i && i !== q.answer)
        style += "background:#f7c5c5;";
      if (user.answers[qIdx] === i && i === q.answer)
        style += "border:2px solid #2ecc40;";
    }
    html += `<span style="${style}">${opt}</span>`;
  });
  html += "</div></div>";
  modal.innerHTML = html;
  modal.style.display = "flex";
  document.getElementById("closeModal").onclick = function () {
    modal.style.display = "none";
  };
}
/*sonuçlar arasında sıralama yap puana göre puan eşitse süreye göre yap hepsi eşitse alfabeye göre sırala*/
function sortAndRender() {
  const sort = document.getElementById("sortSelect").value;
  filteredUsers.sort((a, b) => {
    let cmp = sort === "desc" ? b.score - a.score : a.score - b.score;
    if (cmp !== 0) return cmp;

    if (sort === "asc") {
      cmp = b.time - a.time;
      if (cmp !== 0) return cmp;
    } else {
      cmp = a.time - b.time;
      if (cmp !== 0) return cmp;
    }
    return a.username.localeCompare(b.username, "tr");
  });
  renderTable(filteredUsers);
}
/*kuşşanıkcı aratma kısmı ekle */
document.getElementById("filterInput").addEventListener("input", function () {
  const val = this.value.toLowerCase();
  filteredUsers = users.filter((u) => u.username.toLowerCase().startsWith(val));
  document.getElementById("clearFilter").style.display = val ? "" : "none";
  sortAndRender();
});

document.getElementById("sortSelect").addEventListener("change", sortAndRender);

document.getElementById("clearFilter").onclick = function () {
  document.getElementById("filterInput").value = "";
  filteredUsers = [...users];
  this.style.display = "none";
  sortAndRender();
};

window.onload = function () {
  sortAndRender();
};
/* tüm tabloyub silebilrsin*/
document.getElementById("clearResults").onclick = function () {
  if (confirm("Tüm sonuçlar silinecek. Emin misiniz?")) {
    localStorage.removeItem("quizUsers");
    location.reload();
  }
};
