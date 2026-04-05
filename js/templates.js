export const headerTemplate = `
    <!-- ═══ NAV ═══ -->
    <nav id="mainNav">
        <div class="nav-inner">
            <a href="index.html" class="nav-logo">London Bakers &amp; Sweets</a>
            <ul class="nav-links">
                <li><a href="index.html" id="nav-home">Home</a></li>
                <li><a href="sweets.html" id="nav-sweets">Sweets</a></li>
                <li><a href="bakery.html" id="nav-bakery">Bakery</a></li>
                <li><a href="hampers.html" id="nav-hampers">Hampers</a></li>
                <li><a href="contact.html" id="nav-contact">Contact</a></li>
            </ul>
            <button class="burger" id="burgerBtn" aria-label="Open menu">
                <span></span><span></span><span></span>
            </button>
        </div>
    </nav>

    <!-- Mobile overlay -->
    <div class="nav-overlay" id="navOverlay">
        <button class="overlay-close" id="overlayClose">✕</button>
        <a href="index.html" onclick="closeOverlay()">Home</a>
        <a href="sweets.html" onclick="closeOverlay()">Sweets</a>
        <a href="bakery.html" onclick="closeOverlay()">Bakery</a>
        <a href="hampers.html" onclick="closeOverlay()">Hampers</a>
        <a href="contact.html" onclick="closeOverlay()">Contact</a>
    </div>
`;

export const footerTemplate = `
    <div class="footer-wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,30 Q180,0 360,30 Q540,60 720,30 Q900,0 1080,30 Q1260,60 1440,30 L1440,0 L0,0 Z" fill="#f5f0e8" />
        </svg>
    </div>
    <div class="footer-body">
        <div class="footer-logo-col">
            <span class="footer-logo">London Bakers<br>&amp; Sweets</span>
            <p class="footer-tagline">Handcrafted confections and artisan bakes from the heart of Covent Garden, since 2005.</p>
            <div class="footer-social">
                <a href="#" aria-label="Instagram">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                    </svg>
                </a>
                <a href="#" aria-label="Facebook">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                </a>
            </div>
        </div>
        <div class="footer-nav-col">
            <h4>Navigation</h4>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="sweets.html">Sweets</a></li>
                <li><a href="bakery.html">Bakery</a></li>
                <li><a href="hampers.html">Gift Hampers</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>
        <div class="footer-contact-col">
            <h4>Find Us</h4>
            <p>42 Floral Street<br>Covent Garden<br>London WC2E 9DA</p>
            <a href="mailto:hello@londonbakersandsweets.co.uk">hello@londonbakersandsweets.co.uk</a>
            <a href="tel:+442078364200">+44 (0)20 7836 4200</a>
            <p style="margin-top:0.8rem; font-size:0.78rem;">Mon–Fri: 7:30am–7:00pm<br>Sat: 8:00am–6:00pm · Sun: 9:00am–4:00pm</p>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; 2026 London Bakers &amp; Sweets. All rights reserved. Crafted with care in London.</p>
    </div>
`;
