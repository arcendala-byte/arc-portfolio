/* ==========================================================================
   PREMIUM PORTFOLIO - ADVANCED ARCHITECTURE & INTERACTION JS
   GSAP Animations, Typing Effect, Tilt Cards, Filtering, FAQ, Modal, i18n
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Wait a brief tick for components.js to mount Navbar & Footer
    setTimeout(() => {
        initializeTheme();
        hidePreloader();
        setupMobileMenu();
        setupNavigation();
        setupSmoothScrolling();
        setupTypingAnimation();
        setupCounterAnimations();
        setupProjectFiltering();
        setupFaqAccordion();
        setupMeetingModal();
        setupFormValidation();
        setupTiltAndGlowEffects();
        setupHeroCanvas();
        setupGSAPAnimations();
        setupScrollAnimations();
    }, 50);
});

// ================= THEME MANAGEMENT =================
function initializeTheme() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark'; // Default to dark for premium SaaS feel
    html.setAttribute('data-theme', savedTheme);
    
    // Bind click dynamically to handle component mount
    document.addEventListener('click', (e) => {
        const themeBtn = e.target.closest('#themeToggle');
        if (themeBtn) {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeToggleIcon(newTheme);
        }
    });

    updateThemeToggleIcon(savedTheme);
}

function updateThemeToggleIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (!icon) return;
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// ================= PRELOADER =================
function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.pointerEvents = 'none';
            setTimeout(() => preloader.remove(), 400);
        }, 600);
    }
}

// ================= NAVIGATION =================
function setupNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Sticky glass navbar effect on scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });
}

// ================= MOBILE MENU =================
function setupMobileMenu() {
    document.addEventListener('click', (e) => {
        const hamburger = e.target.closest('#hamburger');
        const navMenu = document.getElementById('navMenu');
        
        if (hamburger && navMenu) {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        } else if (!e.target.closest('#navbar') && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const h = document.getElementById('hamburger');
            if (h) h.classList.remove('active');
        }
    });
}

// ================= SMOOTH SCROLLING =================
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ================= TYPING ANIMATION =================
function setupTypingAnimation() {
    const typingEl = document.getElementById('typingText');
    if (!typingEl) return;
    
    const words = [
        'Full-Stack Web Applications',
        'Scalable Microservices & APIs',
        'High-Performance Cloud Portals',
        'Intuitive UI/UX Systems',
        'AI & Real-Time SaaS Products'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2200; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 400;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// ================= ANIMATED COUNTERS =================
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.counter-val, .stat-number');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endVal = parseInt(target.getAttribute('data-target') || target.textContent, 10);
                if (isNaN(endVal)) return;

                let startVal = 0;
                const duration = 2000;
                const stepTime = Math.abs(Math.floor(duration / endVal)) || 30;

                const timer = setInterval(() => {
                    startVal += 1;
                    target.textContent = startVal + (target.getAttribute('data-suffix') || '');
                    if (startVal >= endVal) {
                        target.textContent = endVal + (target.getAttribute('data-suffix') || '');
                        clearInterval(timer);
                    }
                }, stepTime);

                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ================= PROJECT FILTERING =================
function setupProjectFiltering() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || (category && category.toLowerCase().includes(filterValue.toLowerCase()))) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ================= FAQ ACCORDION =================
function setupFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                faqItems.forEach(i => i.classList.remove('active'));
                if (!isOpen) {
                    item.classList.add('active');
                }
            });
        }
    });
}

// ================= CALENDLY / SCHEDULE MEETING MODAL =================
function setupMeetingModal() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('.open-meeting-modal')) {
            e.preventDefault();
            const modal = document.getElementById('meetingModal');
            if (modal) {
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        } else if (e.target.closest('.close-modal') || e.target.classList.contains('modal-overlay')) {
            const modal = document.getElementById('meetingModal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
}

// ================= FORM VALIDATION =================
function setupFormValidation() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const formStatus = document.getElementById('formStatus');
        
        const name = contactForm.querySelector('#name');
        const email = contactForm.querySelector('#email');
        const subject = contactForm.querySelector('#subject');
        const message = contactForm.querySelector('#message');

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            if (formStatus) {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all required fields.';
            }
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending Message...';
        }

        setTimeout(() => {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
            }
            if (formStatus) {
                formStatus.className = 'form-status success';
                formStatus.textContent = 'Thank you! Your message has been received. I will reply within 24 hours.';
            }
            contactForm.reset();
        }, 1500);
    });
}

// ================= 3D TILT & MOUSE GLOW EFFECTS =================
function setupTiltAndGlowEffects() {
    const cards = document.querySelectorAll('.glass-card, .project-card, .service-card, .skill-card, .tech-card, .cert-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6;
            const rotateY = ((x - centerX) / centerX) * 6;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// ================= HERO BACKGROUND CANVAS =================
function setupHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 20), 45);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 2 + 1,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`;
            ctx.fill();

            // Connect nearby particles
            for (let j = index + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(14, 165, 233, ${0.2 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animateCanvas);
    }

    animateCanvas();
}

// ================= GSAP ANIMATIONS =================
function setupGSAPAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.scroll-animate').forEach((el) => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            opacity: 0,
            y: 40,
            duration: 0.7,
            ease: 'power2.out'
        });
    });
}

// ================= INTERSECTION OBSERVER ANIMATIONS =================
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}
