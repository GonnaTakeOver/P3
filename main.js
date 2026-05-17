// Initialize Lucide Icons
lucide.createIcons();

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        if (typeof gsap !== 'undefined') {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.8,
                delay: 0.5,
                ease: 'power2.inOut',
                onComplete: () => {
                    loader.style.display = 'none';
                    initHeroAnimations();
                }
            });
        } else {
            loader.style.display = 'none';
        }
    } else {
        initHeroAnimations();
    }
});

// ===== LENIS SMOOTH SCROLL =====
if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Connect Lenis to GSAP ScrollTrigger
    if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }
}


// ===== MOBILE MENU =====
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = document.querySelectorAll('.mobile-link');

if (openMenu && closeMenu && mobileMenu) {
    openMenu.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

// ===== NAVIGATION BAR =====
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-glass');
            navbar.classList.remove('nav-transparent');
        } else {
            // Only make it transparent if we are on the homepage at the top
            // For other pages without a hero image, we might want it always glass
            const hero = document.getElementById('hero');
            if (hero) {
                navbar.classList.add('nav-transparent');
                navbar.classList.remove('nav-glass');
            } else {
                navbar.classList.add('nav-glass');
                navbar.classList.remove('nav-transparent');
            }
        }
    });

    // Initial check for non-hero pages
    const hero = document.getElementById('hero');
    if (!hero) {
        navbar.classList.add('nav-glass');
        navbar.classList.remove('nav-transparent');
    }
}

// ===== MENU FILTERING =====
const filters = document.querySelectorAll('.menu-filter');
const dishes = document.querySelectorAll('.dish-card');

if (filters.length > 0 && dishes.length > 0) {
    filters.forEach(filter => {
        filter.addEventListener('click', () => {
            // Update active state
            filters.forEach(f => {
                f.classList.remove('bg-navy', 'text-white');
                f.classList.add('bg-white', 'text-navy');
            });
            filter.classList.remove('bg-white', 'text-navy');
            filter.classList.add('bg-navy', 'text-white');

            const category = filter.dataset.filter;

            dishes.forEach(dish => {
                if (category === 'all' || dish.dataset.category.includes(category)) {
                    dish.style.display = 'block';
                    setTimeout(() => {
                        dish.style.opacity = '1';
                        dish.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    dish.style.opacity = '0';
                    dish.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        dish.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ===== ACCORDION =====
const accordions = document.querySelectorAll('.accordion-item');
if (accordions.length > 0) {
    accordions.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // Close all
            accordions.forEach(acc => acc.classList.remove('open'));
            
            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });
}

// ===== TESTIMONIAL CAROUSEL =====
const track = document.getElementById('testimonialTrack');
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.testimonial-dot');
const prevBtn = document.getElementById('prevTestimonial');
const nextBtn = document.getElementById('nextTestimonial');

if (track && slides.length > 0 && dots.length > 0) {
    let currentIndex = 0;

    function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('bg-terracotta');
                dot.classList.remove('bg-navy/20');
            } else {
                dot.classList.remove('bg-terracotta');
                dot.classList.add('bg-navy/20');
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
        });
    });
}

// ===== FORMS =====
const resForm = document.getElementById('reservationForm');
const resSuccess = document.getElementById('reservationSuccess');

if (resForm && resSuccess) {
    resForm.addEventListener('submit', (e) => {
        e.preventDefault();
        resForm.style.display = 'none';
        resSuccess.classList.remove('hidden');
    });
}

const nlForm = document.getElementById('newsletterForm');
const nlSuccess = document.getElementById('newsletterSuccess');

if (nlForm && nlSuccess) {
    nlForm.addEventListener('submit', (e) => {
        e.preventDefault();
        nlForm.style.display = 'none';
        nlSuccess.classList.remove('hidden');
    });
}

// ===== GSAP ANIMATIONS =====
function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline();

    tl.to('.hero-subtitle', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    })
    .fromTo('.hero-title span', {
        y: 100,
        opacity: 0
    }, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out'
    }, '-=0.4')
    .to('.hero-desc', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6')
    .to('.hero-cta', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6');

    // Scroll Animations
    if (typeof ScrollTrigger !== 'undefined') {
        // Reveal Elements
        gsap.utils.toArray('.reveal-element').forEach(element => {
            gsap.fromTo(element, {
                y: 40,
                opacity: 0
            }, {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });
        });

        // Parallax Images
        gsap.utils.toArray('.parallax-img').forEach(img => {
            gsap.fromTo(img, {
                y: '-10%'
            }, {
                y: '10%',
                ease: 'none',
                scrollTrigger: {
                    trigger: img.parentElement,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });

        // Sticky CTA (Mobile)
        const stickyCta = document.getElementById('stickyCta');
        const heroSection = document.getElementById('hero');
        
        if (stickyCta) {
            ScrollTrigger.create({
                trigger: heroSection || document.body,
                start: heroSection ? 'bottom top' : 'top -500px',
                onEnter: () => stickyCta.classList.add('visible'),
                onLeaveBack: () => stickyCta.classList.remove('visible')
            });
        }
    }
}
