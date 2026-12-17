const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.global-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
    nav.classList.toggle('open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'メニューを開く');
    });
  });
}

// Fictional demo schedule. This is a display sample, not a live clinic status.
function updateDemoClinicStatus() {
  const status = document.getElementById('today-status');
  const dateLabel = document.getElementById('today-date');
  const hours = document.getElementById('today-hours');
  const lastReception = document.getElementById('today-last-reception');
  if (!status || !dateLabel || !hours || !lastReception) return;

  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const dateText = new Intl.DateTimeFormat('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' }).format(now);
  dateLabel.textContent = `${dateText}の診療時間`;

  if (day === 0) {
    status.textContent = '本日は休診日';
    hours.textContent = '日曜・祝日 休診';
    lastReception.textContent = '受付は行っていません（架空の設定）';
    return;
  }

  if (day === 6) {
    hours.textContent = '9:00〜13:00';
    lastReception.textContent = '最終受付：12:30（架空の設定）';
    status.textContent = minutes < 540 ? '午前診療前' : minutes < 750 ? '診療中' : minutes < 780 ? '受付終了' : '本日の受付は終了しました';
    return;
  }

  hours.textContent = '9:00〜12:00 ／ 14:00〜18:00';
  lastReception.textContent = '最終受付：午前 11:30 ／ 午後 17:30（架空の設定）';
  if (minutes < 540) status.textContent = '午前診療前';
  else if (minutes < 690) status.textContent = '診療中';
  else if (minutes < 720) status.textContent = '午前の受付終了';
  else if (minutes < 840) status.textContent = '午後診療前';
  else if (minutes < 1050) status.textContent = '診療中';
  else if (minutes < 1080) status.textContent = '午後の受付終了';
  else status.textContent = '本日の受付は終了しました';
}
updateDemoClinicStatus();

const toast = document.getElementById('toast');
const reserveDemo = document.getElementById('reserve-demo');
if (reserveDemo && toast) {
  reserveDemo.addEventListener('click', () => {
    toast.textContent = 'ポートフォリオ用のデモです。実際の予約受付は行っていません。';
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3200);
  });
}
