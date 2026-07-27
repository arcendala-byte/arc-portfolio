/* ==========================================================================
   REUSABLE PORTFOLIO COMPONENTS (NAVBAR & FOOTER)
   Single source of truth for navigation & footer across all portfolio pages.
   ========================================================================== */

(function () {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navbarHTML = `
    <!-- Scroll Progress Bar -->
    <div class="scroll-progress-container">
        <div class="scroll-progress-bar" id="scrollProgressBar"></div>
    </div>
    
    <nav class="navbar" id="navbar">
        <div class="nav-container">
            <div class="nav-brand">
                <a href="index.html" class="logo">
                    <span class="logo-mark">&lt;/&gt;</span>
                    <span class="logo-text">Arcel<span class="accent-dot">.</span></span>
                </a>
                <span class="availability-badge" title="Available for freelance & full-time roles">
                    <span class="pulse-dot"></span> Available for Hire
                </span>
            </div>

            <div class="nav-menu" id="navMenu">
                <a href="index.html" class="nav-link ${currentPage === 'index.html' || currentPage === '' ? 'active' : ''}" data-i18n="nav_home">Home</a>
                <a href="about.html" class="nav-link ${currentPage === 'about.html' ? 'active' : ''}" data-i18n="nav_about">About</a>
                <a href="projects.html" class="nav-link ${currentPage.startsWith('project') ? 'active' : ''}" data-i18n="nav_projects">Projects</a>
                <a href="skills.html" class="nav-link ${currentPage === 'skills.html' ? 'active' : ''}" data-i18n="nav_skills">Skills</a>
                <a href="services.html" class="nav-link ${currentPage === 'services.html' ? 'active' : ''}" data-i18n="nav_services">Services</a>
                <a href="contact.html" class="nav-link ${currentPage === 'contact.html' ? 'active' : ''}" data-i18n="nav_contact">Contact</a>
            </div>

            <div class="nav-controls">
                <div class="lang-select-wrapper">
                    <i class="fas fa-globe lang-icon"></i>
                    <select id="languageSelector" class="language-selector" aria-label="Select language">
                        <option value="en">EN</option>
                        <option value="es">ES</option>
                        <option value="fr">FR</option>
                    </select>
                </div>
                <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode" title="Toggle Light/Dark Theme">
                    <i class="fas fa-moon"></i>
                </button>
                <a href="contact.html" class="nav-cta-btn btn-sm">
                    <span>Hire Me</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
                <button class="hamburger" id="hamburger" aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
    </nav>
    `;

    const footerHTML = `
    <footer class="site-footer">
        <div class="footer-ambient-glow"></div>
        <div class="container">
            <div class="footer-top">
                <div class="footer-brand">
                    <a href="index.html" class="logo">
                        <span class="logo-mark">&lt;/&gt;</span>
                        <span class="logo-text">Arcel<span class="accent-dot">.</span></span>
                    </a>
                    <p class="footer-bio">
                        Senior Full-Stack Engineer &amp; UI/UX Architect crafting high-performance, scalable web applications for startups and global enterprises.
                    </p>
                    <div class="footer-status">
                        <span class="pulse-dot"></span> Currently accepting select high-impact projects.
                    </div>
                </div>

                <div class="footer-links-grid">
                    <div class="footer-col">
                        <h4>Navigation</h4>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="about.html">About Story</a></li>
                            <li><a href="projects.html">Featured Work</a></li>
                            <li><a href="skills.html">Skill Matrix</a></li>
                            <li><a href="services.html">Services & Pricing</a></li>
                            <li><a href="contact.html">Contact Me</a></li>
                        </ul>
                    </div>

                    <div class="footer-col">
                        <h4>Services</h4>
                        <ul>
                            <li><a href="services.html">Full-Stack Web Dev</a></li>
                            <li><a href="services.html">API & Cloud Architecture</a></li>
                            <li><a href="services.html">Mobile App Development</a></li>
                            <li><a href="services.html">UI/UX Systems & Design</a></li>
                            <li><a href="services.html">Performance Audit</a></li>
                        </ul>
                    </div>

                    <div class="footer-col">
                        <h4>Featured Projects</h4>
                        <ul>
                            <li><a href="project-1.html">AI SaaS Dashboard</a></li>
                            <li><a href="project-2.html">E-Commerce Ecosystem</a></li>
                            <li><a href="project-3.html">Fintech Mobile Wallet</a></li>
                            <li><a href="project-4.html">Real-Time Analytics</a></li>
                            <li><a href="project-5.html">Healthcare Portal</a></li>
                            <li><a href="project-6.html">Cloud DevOps Automation</a></li>
                        </ul>
                    </div>

                    <div class="footer-col">
                        <h4>Connect &amp; Social</h4>
                        <div class="footer-socials">
                            <a href="https://github.com/arcendala-byte" target="_blank" rel="noopener" class="social-btn" aria-label="GitHub"><i class="fab fa-github"></i> GitHub</a>
                            <a href="https://linkedin.com/in/arcel" target="_blank" rel="noopener" class="social-btn" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i> LinkedIn</a>
                            <a href="https://instagram.com/arc_ndala" target="_blank" rel="noopener" class="social-btn" aria-label="Instagram"><i class="fab fa-instagram"></i> Instagram</a>
                            <a href="https://wa.me/254780003817" target="_blank" rel="noopener" class="social-btn" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                            <a href="mailto:arcendala@gmail.com" class="social-btn" aria-label="Email"><i class="fas fa-envelope"></i> Email Me</a>
                        </div>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="copyright">
                    &copy; <span id="currentYear"></span> Arcel Ndala. All rights reserved. Built with precision, performance &amp; modern Web API standards.
                </p>
                <div class="footer-extra">
                    <button class="back-to-top" id="backToTop" aria-label="Back to top">
                        <span>Back to top</span>
                        <i class="fas fa-arrow-up"></i>
                    </button>
                </div>
            </div>
        </div>
    </footer>
    `;

    document.addEventListener('DOMContentLoaded', () => {
        // Mount Navbar
        const navMountPoint = document.getElementById('navbar-mount') || document.getElementById('navbar');
        if (navMountPoint) {
            navMountPoint.outerHTML = navbarHTML;
        } else {
            document.body.insertAdjacentHTML('afterbegin', navbarHTML);
        }

        // Mount Footer
        const footerMountPoint = document.getElementById('footer-mount') || document.querySelector('footer');
        if (footerMountPoint) {
            footerMountPoint.outerHTML = footerHTML;
        } else {
            document.body.insertAdjacentHTML('beforeend', footerHTML);
        }

        // Set dynamic current year in footer
        const yearEl = document.getElementById('currentYear');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        // Attach Back to Top handler
        const backToTopBtn = document.getElementById('backToTop');
        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Handle Scroll Progress Bar
        window.addEventListener('scroll', () => {
            const scrollProgressBar = document.getElementById('scrollProgressBar');
            if (scrollProgressBar) {
                const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                const scrolled = (winScroll / height) * 100;
                scrollProgressBar.style.width = scrolled + '%';
            }
        });
    });
})();
