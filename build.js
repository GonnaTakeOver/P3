const fs = require('fs');

const fontLinks = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
`;

const tailwindScript = `
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        navy: '#3A2F28',
                        terracotta: '#B66A4D',
                        'terracotta-dark': '#9A553B',
                        sage: '#8B9873',
                        cream: '#F3EFE6',
                        charcoal: '#3A2F28',
                        marble: '#B9AA98',
                        gold: '#B9AA98',
                        black: '#171717',
                    },
                    fontFamily: {
                        display: ['Cormorant Garamond', 'serif'],
                        body: ['Inter', 'sans-serif'],
                    },
                    spacing: {
                        '18': '4.5rem',
                        '22': '5.5rem',
                        '30': '7.5rem',
                    }
                }
            }
        }
    </script>
`;

const commonHead = (title) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Demo — Calm Luxury Dining</title>
    <meta name="description" content="Demo — A place people romanticize. Slow mornings, natural light, and night-cafe energy.">
    ${fontLinks}
    ${tailwindScript}
    <link rel="stylesheet" href="styles.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>
`;

const commonNav = `
    <div class="loader" id="loader">
        <div class="loader-logo mb-6"></div>
        <p class="text-navy/60 font-body text-sm tracking-widest uppercase">Setting the table...</p>
    </div>

    <div class="cursor-dot hidden lg:block" id="cursor"></div>

    <div class="mobile-menu lg:hidden" id="mobileMenu">
        <div class="flex flex-col h-full p-8">
            <div class="flex justify-between items-center mb-16">
                <span class="font-display text-2xl text-navy font-semibold">Demo</span>
                <button id="closeMenu" class="text-navy p-2">
                    <i data-lucide="x" class="w-8 h-8"></i>
                </button>
            </div>
            <nav class="flex flex-col gap-8">
                <a href="index.html" class="font-display text-3xl text-navy/90 hover:text-terracotta transition-colors mobile-link">Home</a>
                <a href="menu.html" class="font-display text-3xl text-navy/90 hover:text-terracotta transition-colors mobile-link">Menu</a>
                <a href="story.html" class="font-display text-3xl text-navy/90 hover:text-terracotta transition-colors mobile-link">Our Story & Experience</a>
                <a href="gallery.html" class="font-display text-3xl text-navy/90 hover:text-terracotta transition-colors mobile-link">Gallery</a>
                <a href="reservations.html" class="font-display text-3xl text-navy/90 hover:text-terracotta transition-colors mobile-link">Reservations & FAQ</a>
            </nav>
            <div class="mt-auto">
                <a href="reservations.html" class="block w-full bg-terracotta text-white text-center py-4 rounded-full font-body font-semibold text-sm tracking-wide uppercase mobile-link">Reserve Table</a>
            </div>
        </div>
    </div>

    <header id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 nav-transparent">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="flex items-center justify-between h-20 lg:h-24">
                <a href="index.html" class="flex items-center gap-3 group">
                    <div class="logo-mark w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-terracotta flex items-center justify-center relative overflow-hidden transition-colors">
                        <span class="font-display text-white text-lg lg:text-xl font-bold">C</span>
                        <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    </div>
                    <span class="font-display text-xl lg:text-2xl font-semibold text-white nav-text transition-colors duration-500">Demo</span>
                </a>
                <nav class="hidden lg:flex items-center gap-10">
                    <a href="menu.html" class="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors hover-underline">Menu</a>
                    <a href="story.html" class="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors hover-underline">Our Story</a>
                    <a href="gallery.html" class="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors hover-underline">Gallery</a>
                    <a href="reservations.html" class="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide uppercase transition-colors hover-underline">Contact</a>
                </nav>
                <div class="flex items-center gap-4">
                    <a href="reservations.html" class="hidden lg:inline-flex magnetic-btn bg-terracotta hover:bg-terracotta-dark text-white px-6 py-3 rounded-full text-sm font-semibold tracking-wide uppercase transition-colors">
                        Reserve Table
                    </a>
                    <button id="openMenu" class="lg:hidden text-white p-2">
                        <i data-lucide="menu" class="w-7 h-7 nav-text"></i>
                    </button>
                </div>
            </div>
        </div>
    </header>
`;

const commonFooter = `
    <footer class="bg-black border-t border-white/10 pt-16 pb-8">
        <div class="max-w-7xl mx-auto px-6 lg:px-8">
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div class="lg:col-span-1">
                    <div class="flex items-center gap-3 mb-6">
                        <div class="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center">
                            <span class="font-display text-white text-lg font-bold">C</span>
                        </div>
                        <span class="font-display text-xl font-semibold text-white">Demo</span>
                    </div>
                    <p class="text-white/50 text-sm leading-relaxed mb-6">
                        A place people romanticize. Slow, earthy, and cultured dining.
                    </p>
                    <div class="flex gap-4">
                        <a href="#" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-terracotta hover:text-white transition-all">
                            <i data-lucide="instagram" class="w-5 h-5"></i>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-terracotta hover:text-white transition-all">
                            <i data-lucide="facebook" class="w-5 h-5"></i>
                        </a>
                    </div>
                </div>
                <div>
                    <h4 class="font-display text-white font-semibold mb-6">Explore</h4>
                    <ul class="space-y-3">
                        <li><a href="menu.html" class="text-white/50 hover:text-terracotta text-sm transition-colors">Our Menu</a></li>
                        <li><a href="story.html" class="text-white/50 hover:text-terracotta text-sm transition-colors">Our Story</a></li>
                        <li><a href="gallery.html" class="text-white/50 hover:text-terracotta text-sm transition-colors">Gallery</a></li>
                        <li><a href="reservations.html" class="text-white/50 hover:text-terracotta text-sm transition-colors">Reservations</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-display text-white font-semibold mb-6">Contact</h4>
                    <ul class="space-y-3">
                        <li class="text-white/50 text-sm flex items-start gap-2">
                            <i data-lucide="map-pin" class="w-4 h-4 mt-0.5 flex-shrink-0"></i>
                            C11, Lal Bahadur Nagar, Jaipur
                        </li>
                        <li class="text-white/50 text-sm flex items-center gap-2">
                            <i data-lucide="phone" class="w-4 h-4 flex-shrink-0"></i>
                            +91 98XXX XXXXX
                        </li>
                        <li class="text-white/50 text-sm flex items-center gap-2">
                            <i data-lucide="clock" class="w-4 h-4 flex-shrink-0"></i>
                            Daily 11AM – 11PM
                        </li>
                    </ul>
                </div>
            </div>
            <div class="section-divider mb-8"></div>
            <div class="flex flex-col md:flex-row justify-between items-center gap-4">
                <p class="text-white/30 text-sm">&copy; 2026 Demo. All rights reserved.</p>
            </div>
        </div>
    </footer>
    <div class="sticky-cta lg:hidden bg-white border-t border-navy/10 p-4 shadow-lg" id="stickyCta">
        <div class="flex gap-3">
            <a href="tel:+9198XXXXXXXX" class="flex-1 flex items-center justify-center gap-2 bg-navy/5 text-navy py-3 rounded-full text-sm font-semibold">
                <i data-lucide="phone" class="w-4 h-4"></i> Call
            </a>
            <a href="reservations.html" class="flex-[2] flex items-center justify-center gap-2 bg-terracotta text-white py-3 rounded-full text-sm font-semibold">
                <i data-lucide="calendar" class="w-4 h-4"></i> Reserve Table
            </a>
        </div>
    </div>
    <script src="main.js"></script>
</body>
</html>
`;

const originalHtml = fs.readFileSync('d:/work/Demo/index.html', 'utf8');

function getSection(id) {
    const startTag = '<section ';
    const searchStr = 'id="' + id + '"';
    const idx = originalHtml.indexOf(searchStr);
    if (idx === -1) return '';
    let startIdx = originalHtml.lastIndexOf(startTag, idx);
    let endIdx = originalHtml.indexOf('</section>', startIdx) + 10;
    let section = originalHtml.substring(startIdx, endIdx);
    
    // Convert links
    section = section.replace(/href="#menu"/g, 'href="menu.html"');
    section = section.replace(/href="#story"/g, 'href="story.html"');
    section = section.replace(/href="#experience"/g, 'href="gallery.html"');
    section = section.replace(/href="#reservations"/g, 'href="reservations.html"');
    section = section.replace(/href="#faq"/g, 'href="reservations.html#faq"');
    
    return section;
}

function modifyFirstSectionPadding(html) {
    return html.replace(/py-24 lg:py-32/, 'pt-32 pb-24 lg:pt-40 lg:pb-32');
}

const hero = getSection('hero');
const socialProof = getSection('socialProof');
const story = getSection('story');
const menu = getSection('menu');
const signatures = getSection('signatures');
const experience = getSection('experience');
const testimonials = getSection('testimonials');
const events = getSection('events');
const reservations = getSection('reservations');
const contact = getSection('contact');
const faq = getSection('faq');
const newsletter = getSection('newsletter');

// Home page
fs.writeFileSync('d:/work/Demo/index.html', commonHead('Home') + commonNav + hero + socialProof + testimonials + newsletter + commonFooter);

// Menu page
fs.writeFileSync('d:/work/Demo/menu.html', commonHead('Menu') + commonNav + modifyFirstSectionPadding(signatures) + menu + commonFooter);

// Story & Experience page
fs.writeFileSync('d:/work/Demo/story.html', commonHead('Our Story') + commonNav + modifyFirstSectionPadding(story) + events + commonFooter);

// Gallery page
fs.writeFileSync('d:/work/Demo/gallery.html', commonHead('Gallery') + commonNav + modifyFirstSectionPadding(experience) + commonFooter);

// Reservations & FAQ page
fs.writeFileSync('d:/work/Demo/reservations.html', commonHead('Reservations') + commonNav + modifyFirstSectionPadding(reservations) + contact + faq + commonFooter);

console.log('Pages generated successfully with correct top padding for inner pages!');

