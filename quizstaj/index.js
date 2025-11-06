/*daha önce giren kulllanıcıları al kontrol et girenlrt giremez */
const usedUsers = JSON.parse(localStorage.getItem("quizUsers") || "[]");
/*boş olmayan!!! ve bir kere girilebilen !!! giriş isterleri doldur ve buton olsun sonra kaydet ve quize grisin  */
document.getElementById("loginBtn").onclick = function () {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (!username || !password) {
    errorMsg.textContent = "Lütfen kullanıcı adı ve şifre giriniz.";
    return;
  }

  if (usedUsers.find((u) => u.username === username)) {
    errorMsg.textContent = "Bu kullanıcı sınava bir kez girebilir!";
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify({ username }));
  window.location.href = "quiz.html";
};
