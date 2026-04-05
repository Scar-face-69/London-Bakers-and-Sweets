import { headerTemplate, footerTemplate } from './templates.js';

// Direct Injection (Simple & Fast)
const headerEl = document.getElementById('header-placeholder');
const footerEl = document.getElementById('footer-placeholder');

if (headerEl) {
    headerEl.innerHTML = headerTemplate;
}

if (footerEl) {
    footerEl.innerHTML = footerTemplate;
}

// Auto-Highlight Active Page & Mobile Nav Logic
function initNavigation() {
    let currentPage = window.location.pathname.split('/').pop();
    if (!currentPage || currentPage === '') {
        currentPage = 'index.html';
    }

    const navLinks = document.querySelectorAll('nav a, .nav-overlay a');
    const overlay = document.getElementById('navOverlay');
    const burgerBtn = document.getElementById('burgerBtn');
    const overlayClose = document.getElementById('overlayClose');

    // Highlight Active
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.toLowerCase() === currentPage.toLowerCase()) {
            link.classList.add('active');
            link.style.color = 'var(--gold-lt)';
            link.style.opacity = '1';
        }
    });

    // Mobile Menu
    if (overlay && burgerBtn && overlayClose) {
        burgerBtn.addEventListener('click', () => overlay.classList.add('open'));
        overlayClose.addEventListener('click', () => overlay.classList.remove('open'));
    }

    // Expose closeOverlay to global window for inline onclick logic
    window.closeOverlay = function () {
        if (overlay) overlay.classList.remove('open');
    };

    // Nav Scroll
    const nav = document.getElementById('mainNav');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        }, { passive: true });
    }
}

initNavigation();

// ── PAGE TRANSITIONS ──
document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('javascript:')) return;
    link.addEventListener('click', e => {
        e.preventDefault();
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '0';
        setTimeout(() => { window.location.href = href; }, 320);
    });
});

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = entry.target.style.getPropertyValue('--delay') || '0s';
                entry.target.style.transitionDelay = delay;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    revealEls.forEach(el => observer.observe(el));
}

// ── PRODUCT DETAILS TOGGLE (Sweets & Bakery) ──
window.toggleDetails = function (btn) {
    const drawer = btn.nextElementSibling;
    const isOpen = drawer.classList.contains('open');

    // Close all open drawers first
    document.querySelectorAll('.details-drawer.open').forEach(d => {
        d.classList.remove('open', 'flip-down');
        const b = d.previousElementSibling;
        if (b && b.querySelector('.chevron')) {
            b.querySelector('.chevron').style.transform = 'rotate(0deg)';
        }
    });

    if (!isOpen) {
        // Check space above the button inside the card
        // If button is in upper half of the card, open downward (flip-down), otherwise open upward
        const card = btn.closest('.product-card');
        const btnRect = btn.getBoundingClientRect();
        const cardRect = card ? card.getBoundingClientRect() : btnRect;
        const spaceAboveInCard = btnRect.top - cardRect.top;

        if (spaceAboveInCard < 180) {
            drawer.classList.add('flip-down');
        }

        drawer.classList.add('open');
        btn.querySelector('.chevron').style.transform = 'rotate(180deg)';

        // Click-outside to close
        setTimeout(() => {
            document.addEventListener('click', function outsideClick(e) {
                if (!drawer.contains(e.target) && e.target !== btn) {
                    drawer.classList.remove('open', 'flip-down');
                    btn.querySelector('.chevron').style.transform = 'rotate(0deg)';
                    document.removeEventListener('click', outsideClick);
                }
            });
        }, 0);
    }
};