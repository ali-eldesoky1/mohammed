// غيّر الرقم هنا إلى تاريخ الميلاد المطلوب، بدون أي فواصل.
const correctPassword = "2/5/2010";

function createPetals() {
    const container = document.querySelector('.petals');
    if (!container) return;
    for (let i = 0; i < 28; i++) {
        const petal = document.createElement('span');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.animationDuration = `${6 + Math.random() * 8}s`;
        petal.style.animationDelay = `${-Math.random() * 12}s`;
        petal.style.setProperty('--drift', `${-100 + Math.random() * 200}px`);
        container.appendChild(petal);
    }
}

const loginForm = document.querySelector('#loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const input = document.querySelector('#password');
        const error = document.querySelector('#errorMessage');
        if (input.value === correctPassword) {
            sessionStorage.setItem('loveSiteUnlocked', 'true');
            sessionStorage.setItem('loveMusicOn', 'true');
            const song = document.querySelector('#loveSong');
            // يبدأ التشغيل من ضغطة زر الدخول، لذلك تسمح به أغلب المتصفحات.
            song?.play().catch(() => { });
            window.location.href = 'home.html';
        } else {
            error.textContent = 'لأ لسه… جربي التاريخ الصح يا جميلة ♥';
            input.value = '';
            input.focus();
        }
    });
}

const protectedPage = document.body.classList.contains('site-page');
if (protectedPage && sessionStorage.getItem('loveSiteUnlocked') !== 'true') window.location.href = 'index.html';

// الوضع الغامق: يظل مفعلاً أثناء التنقل بين صفحات الموقع.
const themeToggle = document.querySelector('.theme-toggle');
const applyTheme = (isDark) => {
    document.body.classList.toggle('dark-mode', isDark);
    if (themeToggle) {
        themeToggle.querySelector('span').textContent = isDark ? '☀' : '☾';
        themeToggle.setAttribute('aria-label', isDark ? 'تفعيل الوضع الفاتح' : 'تفعيل الوضع الغامق');
        themeToggle.title = isDark ? 'الوضع الفاتح' : 'الوضع الغامق';
    }
};
applyTheme(localStorage.getItem('loveSiteTheme') === 'dark');
themeToggle?.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('dark-mode');
    localStorage.setItem('loveSiteTheme', isDark ? 'dark' : 'light');
    applyTheme(isDark);
});

document.querySelector('.menu-toggle')?.addEventListener('click', () => document.querySelector('.nav-links').classList.toggle('open'));

// الموسيقى تستأنف من نفس الثانية عند الانتقال بين صفحات الموقع.
const backgroundSong = document.querySelector('#loveSong');
if (backgroundSong) {
    const savedPosition = Number(sessionStorage.getItem('loveMusicPosition'));
    if (savedPosition > 0) {
        backgroundSong.addEventListener('loadedmetadata', () => {
            backgroundSong.currentTime = Math.min(savedPosition, Math.max(0, backgroundSong.duration - 1));
        }, { once: true });
    }
    if (sessionStorage.getItem('loveMusicOn') === 'true' && protectedPage) {
        backgroundSong.play().catch(() => { });
    }
    window.addEventListener('pagehide', () => {
        if (!backgroundSong.paused) sessionStorage.setItem('loveMusicPosition', String(backgroundSong.currentTime));
    });
}

const counter = document.querySelector('[data-start-date]');
if (counter) {
    const updateCounter = () => {
        const diff = Math.max(0, Date.now() - new Date(counter.dataset.startDate).getTime());
        document.querySelector('#daysCount').textContent = Math.floor(diff / 8640000000).toLocaleString('ar-EG');
        document.querySelector('#hoursCount').textContent = Math.floor(diff / 360000000).toLocaleString('ar-EG');
    };
    updateCounter(); setInterval(updateCounter, 60000);
}

document.querySelector('#musicToggle')?.addEventListener('click', (event) => {
    const song = document.querySelector('#loveSong');
    if (!song) return;
    if (song.paused) {
        song.play().then(() => {
            sessionStorage.setItem('loveMusicOn', 'true');
            event.currentTarget.textContent = 'Ⅱ';
        }).catch(() => alert('تأكدي إن اسم ملف الأغنية هو our-song.mp3 داخل مجلد assets.'));
    } else {
        song.pause();
        sessionStorage.setItem('loveMusicOn', 'false');
        event.currentTarget.textContent = '♫';
    }
});

document.querySelector('#heartButton')?.addEventListener('click', (event) => {
    document.querySelector('#heartMessage').classList.add('show');
    event.currentTarget.querySelector('span').textContent = '♥';
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('span'); heart.textContent = '♥'; heart.className = 'flying-heart';
        heart.style.cssText = `position:fixed;left:${45 + Math.random() * 10}%;top:${45 + Math.random() * 10}%;color:#c95c82;font-size:${15 + Math.random() * 20}px;z-index:5;pointer-events:none;transition:1s;`;
        document.body.appendChild(heart); requestAnimationFrame(() => { heart.style.transform = `translate(${(Math.random() - .5) * 260}px,${-80 - Math.random() * 180}px)`; heart.style.opacity = '0'; }); setTimeout(() => heart.remove(), 1100);
    }
});

createPetals();
