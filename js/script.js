// === Halric Joyería - Script principal ===

document.addEventListener('DOMContentLoaded', () => {
    console.log('✦ Halric · Joyería');

    // ========== Cambio de tema ==========
    const root = document.documentElement;
    const themeToggle = document.querySelector('.theme-toggle');

    themeToggle?.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('halric-theme', next);

        // Pequeño feedback visual
        themeToggle.style.transform = 'rotate(360deg)';
        setTimeout(() => { themeToggle.style.transform = ''; }, 600);
    });

    // ========== Scroll suave ==========
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== Header con énfasis al hacer scroll ==========
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            header.style.borderBottomColor = 'var(--line)';
        } else {
            header.style.borderBottomColor = 'var(--line-soft)';
        }
    });

    // ========== Fade-in al aparecer en pantalla ==========
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.producto-card, .contacto-card, .stat, .nosotros-text > *').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = `opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.05}s, transform 0.9s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.05}s`;
        observer.observe(el);
    });
});
