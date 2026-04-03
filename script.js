document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
        if (window.scrollY > 20) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');

        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 100;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobLinks = document.querySelectorAll('.mob-link');

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });
    }

    mobLinks.forEach(link => {
        link.addEventListener('click', () => {
            burger?.classList.remove('open');
            mobileMenu?.classList.remove('open');
        });
    });

    const birthDate = new Date(2010, 6, 22);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    const ageDisplay = document.getElementById('ageDisplay');
    if (ageDisplay) ageDisplay.textContent = age + ' Tahun';

    const footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = today.getFullYear();

    const sendBtn = document.getElementById('sendBtn');
    const formFeedback = document.getElementById('formFeedback');
    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const msgInput = document.getElementById('senderMsg');

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFeedback(msg, type) {
        if (!formFeedback) return;
        formFeedback.textContent = msg;
        formFeedback.className = 'form-feedback ' + type;
        if (type === 'success') {
            setTimeout(() => {
                formFeedback.textContent = '';
                formFeedback.className = 'form-feedback';
            }, 4000);
        }
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const name = nameInput?.value.trim() || '';
            const email = emailInput?.value.trim() || '';
            const msg = msgInput?.value.trim() || '';

            if (!name) {
                showFeedback('⚠️ Nama tidak boleh kosong.', 'error');
                nameInput?.focus();
                return;
            }
            if (!email || !isValidEmail(email)) {
                showFeedback('⚠️ Masukkan alamat email yang valid.', 'error');
                emailInput?.focus();
                return;
            }
            if (!msg) {
                showFeedback('⚠️ Pesan tidak boleh kosong.', 'error');
                msgInput?.focus();
                return;
            }

            sendBtn.disabled = true;
            sendBtn.textContent = 'Mengirim...';

            setTimeout(() => {
                const mailtoLink =
                    `mailto:lirarahmadinaefendi@gmail.com` +
                    `?subject=Pesan dari ${encodeURIComponent(name)}` +
                    `&body=${encodeURIComponent(msg + '\n\nDari: ' + name + '\nEmail: ' + email)}`;
                window.location.href = mailtoLink;
                if (nameInput) nameInput.value = '';
                if (emailInput) emailInput.value = '';
                if (msgInput) msgInput.value = '';
                sendBtn.disabled = false;
                sendBtn.textContent = 'Kirim Pesan ✦';
                showFeedback('✅ Pesan berhasil dikirim! Terima kasih.', 'success');
            }, 800);
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar?.offsetHeight || 0;
                const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
});
