class RiverPollutionSite {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
        this.observeNavbar();
        this.observeAnimations();
        this.setupInteractions();
    }

    bindEvents() {
        // Smooth scrolling for nav links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });

        // Mobile menu
        document.querySelector('.mobile-menu').addEventListener('click', () => {
            document.querySelector('.nav-menu').classList.toggle('active');
        });

        // CTA buttons
        document.querySelectorAll('.cta-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const primaryBtn = e.currentTarget.classList.contains('primary');
                if (primaryBtn) {
                    window.open('https://www.google.com/search?q=cara+mengurangi+pencemaran+sungai', '_blank');
                } else {
                    // Share button
                    if (navigator.share) {
                        navigator.share({
                            title: 'Pencemaran Sungai - Dampak & Solusi',
                            url: window.location.href
                        });
                    } else {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link disalin! Bagikan ke temanmu 👆');
                    }
                }
            });
        });
    }

    observeNavbar() {
        const navbar = document.querySelector('.navbar');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Active nav link
            const sections = document.querySelectorAll('section[id]');
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollY >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            document.querySelectorAll('.nav-menu a').forEach(a => {
                a.classList.remove('active');
                if (a.getAttribute('href') === `#${current}`) {
                    a.classList.add('active');
                }
            });

            lastScroll = currentScroll;
        });
    }

    observeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all animate elements
        document.querySelectorAll('.source-item, .impact-item, .solution-card, .step, .economy-chart-container, .breakdown-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = 'all 0.8s ease';
            observer.observe(el);
        });
    }

    setupInteractions() {
        // Source items interaction
        document.querySelectorAll('.source-item').forEach((item, index) => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.source-item').forEach(i => i.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Breakdown items hover
        document.querySelectorAll('.breakdown-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateX(15px) scale(1.02)';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateX(0) scale(1)';
            });
        });

        // Impact items hover
        document.querySelectorAll('.impact-item').forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-10px) scale(1.02)';
            });
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new RiverPollutionSite();
});

// Parallax effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(-50%) translateY(${scrolled * 0.3}px)`;
    }
});