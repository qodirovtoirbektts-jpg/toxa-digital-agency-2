// Nordic Agency Interactive Script
function showToast(msg) {
  const toast = document.getElementById('nordicToast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

document.addEventListener('DOMContentLoaded', () => {
  let score1 = 10;
  let score2 = 10;

  const q1Btns = document.querySelectorAll('#q1 .quiz-btn');
  const q2Btns = document.querySelectorAll('#q2 .quiz-btn');
  const scoreNum = document.getElementById('totalScore');
  const scoreStatus = document.getElementById('scoreStatus');
  const scoreAdvice = document.getElementById('scoreAdvice');

  function updateScore() {
    const total = Math.round(((score1 + score2) / 20) * 100);
    scoreNum.textContent = total + '%';

    if (total >= 80) {
      scoreStatus.textContent = 'A\'lo: Yetakchi Brend Darajasi';
      scoreAdvice.textContent = 'Sizning brendingiz mustahkam poydevorga ega. Keyingi qadam — xalqaro miqyosga chiqish va raqamli flagmanni kengaytirish.';
    } else if (total >= 50) {
      scoreStatus.textContent = 'O\'rta: Potensial Yetarli, Ammo Tizim Zaif';
      scoreAdvice.textContent = 'Sizda sifatli mahsulot bor, biroq yagona dizayn tili va noyob taklif (USP) ustida ishlash talab etiladi.';
    } else {
      scoreStatus.textContent = 'Past: Shoshilinch Rebrending Kerak';
      scoreAdvice.textContent = 'Brendingiz bozorda deyarli ko\'rinmayapti. Auditoriyaga yetib borish uchun noldan strategiya yaratish tavsiya etiladi.';
    }
  }

  q1Btns.forEach(btn => {
    btn.addEventListener('click', () => {
      q1Btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      score1 = parseInt(btn.getAttribute('data-score'));
      updateScore();
    });
  });

  q2Btns.forEach(btn => {
    btn.addEventListener('click', () => {
      q2Btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      score2 = parseInt(btn.getAttribute('data-score'));
      updateScore();
    });
  });

  const btnBook = document.getElementById('btnBookStrategy');
  if (btnBook) {
    btnBook.addEventListener('click', () => {
      showToast('Strategik sessiya uchun arizangiz qabul qilindi. 24 soat ichida bog\'lanamiz.');
    });
  }
});