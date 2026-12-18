const $ = (s) => document.querySelector(s);

const results = [
  {
    max: 2,
    title: 'Brenddan boshlash kerak',
    text: 'Hozir xaridor sizni nomi va narxidan boshqa narsa bilan eslay olmaydi. Logotip, ranglar va qisqa tavsifdan iborat oddiy brend uslubi yetarli — qolganini keyin qoʻshasiz.'
  },
  {
    max: 5,
    title: 'Asos bor, tartibga keltirish kerak',
    text: 'Yangi logotip shart emas. Bor narsani bitta qoidaga yigʻish — ranglar, shrift, post va vizitka shablonlari — koʻp hollarda ikki-uch hafta ishi.'
  },
  {
    max: 8,
    title: 'Hozircha dizayner kerak emas',
    text: 'Brendingiz yaxshi holatda. Pulni reklamaga yoki mahsulot suratlariga sarflagan maʼqul. Yangi mahsulot chiqarganda qadoq haqida gaplashamiz.'
  }
];

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3400);
}

function checkQuiz() {
  const form = $('#quiz');
  const answers = ['q1', 'q2', 'q3', 'q4'].map((q) => form.querySelector(`input[name="${q}"]:checked`));
  const done = answers.filter(Boolean).length;
  if (done < 4) {
    $('#quizHint').textContent = `${done} / 4 savolga javob berildi.`;
    $('#quizResult').hidden = true;
    return;
  }
  const score = answers.reduce((s, a) => s + Number(a.value), 0);
  const r = results.find((x) => score <= x.max);
  $('#quizHint').textContent = '';
  $('#resultTitle').textContent = r.title;
  $('#resultText').textContent = r.text;
  $('#quizResult').hidden = false;
}

function nextSlot() {
  const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];
  const d = new Date();
  d.setDate(d.getDate() + 24);
  return `${d.getDate() <= 15 ? '1' : '16'}-${months[d.getMonth()]}dan`;
}

document.addEventListener('DOMContentLoaded', () => {
  $('#nextSlot').textContent = nextSlot();
  $('#quiz').addEventListener('change', checkQuiz);

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  document.querySelectorAll('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  $('#creditsOpen').addEventListener('click', (e) => { e.preventDefault(); $('#credits').hidden = !$('#credits').hidden; });

  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.elements.name.value.trim();
    const contact = f.elements.contact.value.trim();
    const digits = contact.replace(/\D/g, '');
    const err = $('#formError');
    if (name.length < 2) { err.textContent = 'Ismingizni yozing.'; f.elements.name.focus(); return; }
    const okPhone = digits.length === 9 || (digits.length === 12 && digits.startsWith('998'));
    const okTg = /^@[a-zA-Z0-9_]{4,}$/.test(contact);
    if (!okPhone && !okTg) {
      err.textContent = 'Telefon raqam (+998 90 123 45 67) yoki Telegram (@username) yozing.';
      f.elements.contact.focus();
      return;
    }
    err.textContent = '';
    f.reset();
    toast(`Rahmat, ${name}! Ikki ish kuni ichida javob beramiz.`);
  });
});
