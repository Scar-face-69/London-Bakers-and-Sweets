export const headerTemplate = `
    <div class="header-left">
        <a href="index.html" class="logo-wrapper">
            <img src="images/logo.png" alt="Paarees Logo" class="logo-img">
            <span class="logo-text">Paarees Perfumes</span>
        </a>
    </div>

    <!-- Mobile Toggle Button -->
    <button class="menu-toggle" aria-label="Toggle navigation">
        <label class="hamburger">
            <input type="checkbox" id="nav-checkbox" />
            <svg viewBox="0 0 32 32">
                <path d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22" class="line line-top-bottom"></path>
                <path d="M7 16 27 16" class="line"></path>
            </svg>
        </label>
    </button>

    <nav id="main-nav">
        <div class="nav-overlay"></div>
        <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="brands.html">Brands</a></li>
            <li><a href="ladies.html">Ladies</a></li>
            <li><a href="gents.html">Gents</a></li>
            <li><a href="common.html">Common</a></li>
            <li><a href="contact.html">Contact</a></li>
        </ul>
    </nav>
`;

export const footerTemplate = `
    <div class="footer-container">
        <div class="footer-column brand-column">
            <h3 class="footer-logo">PAAREES PERFUMES</h3>
            <p>Establishing a legacy of olfactory excellence since 2026. Handcrafted in Grasse, celebrated worldwide.</p>
            <div class="social-links">
                <a href="#">IG</a>
                <a href="#">FB</a>
                <a href="#">TW</a>
            </div>
        </div>
        <div class="footer-column">
            <h4>THE ATELIERS</h4>
            <ul>
                <li><a href="ladies.html">Pour Femme</a></li>
                <li><a href="gents.html">Pour Homme</a></li>
                <li><a href="common.html">L'Essence Mixte</a></li>
                <li><a href="brands.html">Signature Collection</a></li>
            </ul>
        </div>
        <div class="footer-column">
            <h4>CONCIERGE</h4>
            <ul>
                <li><a href="contact.html">Boutique Locator</a></li>
                <li><a href="contact.html">Private Bespoke</a></li>
                <li><a href="contact.html">Support</a></li>
                <li><a href="documents/price-list.pdf" download>Compendium</a></li>
            </ul>
        </div>
    </div>
    <div class="footer-bottom">
        <p>&copy; 2026 Paarees Perfumes. All Rights Reserved. <span class="legal">Terms | Privacy</span></p>
    </div>
`;
