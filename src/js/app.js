
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navCloseBtn = document.getElementById('navCloseBtn');
const navGreeting = document.getElementById('navGreeting');
const clientAssetVersion = document.currentScript
    ? new URL(document.currentScript.src).searchParams.get('v')
    : null;

let navTypewriterTimeout;
let navTypewriterIndex = 0;

function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function loadDeferredIconStyles() {
    const stylesheets = ['/vendor/fontawesome/css/all.min.css'];
    if (document.querySelector('[class*="devicon-"]')) {
        stylesheets.push('/vendor/devicon/devicon-subset.css');
    }

    stylesheets.forEach(href => {
        if (document.querySelector(`link[href^="${href}"]`)) return;
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = clientAssetVersion ? `${href}?v=${encodeURIComponent(clientAssetVersion)}` : href;
        document.head.appendChild(link);
    });
}

window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(loadDeferredIconStyles, { timeout: 1500 });
    } else {
        setTimeout(loadDeferredIconStyles, 0);
    }
}, { once: true });

function scrollToTarget(target) {
    const offset = -80;
    const offsetTop = target.offsetTop + offset;
    window.scrollTo({
        top: offsetTop,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
}

function typeWriterNav(text, element) {
    element.textContent = '';
    element.classList.add('typing');
    navTypewriterIndex = 0;

    function type() {
        if (navTypewriterIndex < text.length) {
            element.textContent = text.substring(0, navTypewriterIndex + 1);
            navTypewriterIndex++;
            navTypewriterTimeout = setTimeout(type, 50);
        } else {
            element.classList.remove('typing');
        }
    }

    type();
}

function closeNavMenu() {
    if (navMenu) {
        navMenu.classList.remove('active');
        if (hamburger) hamburger.classList.remove('active');
        if (navGreeting) {
            clearTimeout(navTypewriterTimeout);
            navGreeting.textContent = '';
            navGreeting.classList.remove('typing');
        }
    }
}

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');


        if (navMenu.classList.contains('active') && navGreeting) {
            setTimeout(() => {
                typeWriterNav('hey there', navGreeting);
            }, 300);
        } else if (navGreeting) {
            clearTimeout(navTypewriterTimeout);
            navGreeting.textContent = '';
            navGreeting.classList.remove('typing');
        }
    });
}

if (navCloseBtn) {
    navCloseBtn.addEventListener('click', closeNavMenu);
}


if (navMenu) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            closeNavMenu();
        });
    });
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            scrollToTarget(target);
        }
    });
});


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);


function calculateAge(birthdate) {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }

    return age;
}


function updateAge() {
    const ageElement = document.getElementById('age');
    if (ageElement) {
        const birthdate = '2008-01-01';
        const age = calculateAge(birthdate);
        ageElement.textContent = age;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    updateAge();

    const fadeElements = document.querySelectorAll('.timeline-item, .project-card, .skill-item, .language-item');
    fadeElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });


    initSkillsSelection();
    initIconDocks();
    initHeroTitleAnimate();
    initHeroLinesAnimate();
    initTextAnimateTitles();
    calculateWorkDurations();

    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) scrollToTarget(target);
    }


    const resumeLink = document.getElementById('resumeLink');
    const toast = document.getElementById('toast');

    if (resumeLink && toast) {
        resumeLink.addEventListener('click', (e) => {

            setTimeout(() => {
                toast.classList.add('show');


                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }, 100);
        });
    }


    const logoLink = document.querySelector('.logo-link');
    const easterEgg = document.getElementById('easterEgg');
    const easterEggMessage = document.getElementById('easterEggMessage');

    const easterEggMessages = [

        "Hey, is life treating you well today?",
        "Money or passion?",
        "Do we work to live or live to work?",
        "If no one uses it, did you really build it?",
        "Is success measured or felt?",
        "Are you busy or just distracted?",


        "JS or PHP on the backend?",
        "ChatGPT or Gemini?",
        "Dark mode or light mode?",
        "Tabs or spaces?",
        "Ship fast or ship right?",
        "Frontend done, but backend ready?",


        "It worked yesterday, I swear.",
        "One last change, right?",
        "Deploy on Friday… what could go wrong?",
        "Did you try turning it off and on?",
        "Works on my machine.",
        "How did this even compile?"
    ];


    let easterEggTimeout;
    let typewriterTimeout;
    let currentTypewriterIndex = 0;

    function typeWriter(text, element, callback) {
        element.textContent = '';
        element.classList.add('typing');
        currentTypewriterIndex = 0;

        function type() {
            if (currentTypewriterIndex < text.length) {
                element.textContent = text.substring(0, currentTypewriterIndex + 1);
                currentTypewriterIndex++;
                typewriterTimeout = setTimeout(type, 50);
            } else {
                element.classList.remove('typing');
                if (callback) callback();
            }
        }

        type();
    }

    if (logoLink && easterEgg && easterEggMessage) {
        logoLink.addEventListener('mouseenter', () => {

            clearTimeout(easterEggTimeout);
            clearTimeout(typewriterTimeout);


            const randomMessage = easterEggMessages[Math.floor(Math.random() * easterEggMessages.length)];


            easterEggMessage.textContent = '';
            easterEggMessage.classList.remove('typing');


            easterEgg.classList.add('show');


            setTimeout(() => {
                typeWriter(randomMessage, easterEggMessage);
            }, 300);
        });

        logoLink.addEventListener('mouseleave', () => {

            clearTimeout(typewriterTimeout);
            clearTimeout(easterEggTimeout);
            easterEgg.classList.remove('show');
            easterEggMessage.textContent = '';
            easterEggMessage.classList.remove('typing');
        });


        easterEgg.addEventListener('mouseleave', () => {
            clearTimeout(typewriterTimeout);
            clearTimeout(easterEggTimeout);
            easterEgg.classList.remove('show');
            easterEggMessage.textContent = '';
            easterEggMessage.classList.remove('typing');
        });


        easterEgg.addEventListener('mouseenter', () => {
            clearTimeout(easterEggTimeout);
        });
    }
});


(function initScrollProgress() {
    const track = document.createElement('div');
    track.className = 'scroll-progress';
    track.setAttribute('aria-hidden', 'true');

    const bar = document.createElement('div');
    bar.className = 'scroll-progress__bar';
    track.appendChild(bar);
    document.body.prepend(track);

    let ticking = false;
    let layoutDirty = true;
    let sectionBounds = [];
    let pageHeight = 0;
    let viewportHeight = 0;
    let activeSection = null;
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateScrollProgress() {
        // Read geometry only when layout changes, before any style writes.
        if (layoutDirty) {
            viewportHeight = window.innerHeight;
            pageHeight = document.documentElement.scrollHeight;
            const scrollY = window.scrollY;
            sectionBounds = Array.from(sections, section => {
                const rect = section.getBoundingClientRect();
                return { id: section.id, top: rect.top + scrollY, bottom: rect.bottom + scrollY };
            });
            layoutDirty = false;
        }
        const scrollY = window.scrollY;
        const scrollable = pageHeight - viewportHeight;
        const progress = scrollable > 0
            ? Math.min(1, Math.max(0, scrollY / scrollable))
            : 0;
        let current = '';
        let maxVisible = 0;
        sectionBounds.forEach(section => {
            const visible = Math.max(0, Math.min(scrollY + viewportHeight, section.bottom) - Math.max(scrollY, section.top));
            if (visible > maxVisible && scrollY + 200 >= section.top - 100) {
                maxVisible = visible;
                current = section.id;
            }
        });
        if (scrollY + viewportHeight >= pageHeight - 100 && sectionBounds.some(section => section.id === 'contact')) {
            current = 'contact';
        }
        bar.style.transform = `scaleX(${progress})`;
        if (current !== activeSection) {
            navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
            activeSection = current;
        }
        ticking = false;
    }

    function requestScrollProgressUpdate() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(updateScrollProgress);
    }

    window.addEventListener('scroll', requestScrollProgressUpdate, { passive: true });
    function invalidateLayout() {
        layoutDirty = true;
        requestScrollProgressUpdate();
    }
    window.addEventListener('resize', invalidateLayout, { passive: true });
    window.addEventListener('load', invalidateLayout, { once: true });
    const layoutObserver = new ResizeObserver(invalidateLayout);
    layoutObserver.observe(document.body);
    sections.forEach(section => layoutObserver.observe(section));
    document.fonts?.ready.then(invalidateLayout);
    updateScrollProgress();
})();


const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;


function getTheme() {
    return localStorage.getItem('theme') || 'dark';
}


function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);


    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = getTheme();
    setTheme(savedTheme);
});


if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme') || 'dark';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';


        themeToggle.classList.add('animating', 'clicked');


        requestAnimationFrame(() => {
            setTheme(newTheme);
        });


        setTimeout(() => {
            themeToggle.classList.remove('animating', 'clicked');
        }, 400);
    });
}


let skillItems = [];
let selectionOrder = [];
let selectionCounter = 0;

function updateSkillNumbers() {
    skillItems.forEach((item, index) => {
        const numberSpan = item.querySelector('.skill-number');
        const orderIndex = selectionOrder.indexOf(item);

        if (orderIndex !== -1) {
            numberSpan.textContent = orderIndex + 1;
        } else {
            numberSpan.textContent = '';
        }
    });
}

function handleSkillClick(event) {
    event.stopPropagation();


    if (isDeselecting) {
        isDeselecting = false;
    }

    const skillItem = event.currentTarget;
    const icon = skillItem.querySelector('i, .skill-svg');
    const ejsIcon = skillItem.querySelector('.ejs-icon');

    if (skillItem.classList.contains('selected')) {

        skillItem.classList.remove('selected');
        if (icon) icon.classList.remove('show-true-color');
        if (ejsIcon) ejsIcon.classList.remove('show-true-color');
        const index = selectionOrder.indexOf(skillItem);
        if (index !== -1) {
            selectionOrder.splice(index, 1);
        }
        selectionCounter--;
    } else {

        skillItem.classList.add('selected');
        if (icon) icon.classList.add('show-true-color');
        if (ejsIcon) ejsIcon.classList.add('show-true-color');
        selectionOrder.push(skillItem);
        selectionCounter++;
    }

    updateSkillNumbers();
}

let isDeselecting = false;

function handleOutsideClick(event) {

    if (selectionOrder.length === skillItems.length && !isDeselecting) {
        isDeselecting = true;
        deselectAllInReverse();
    }
}

function deselectAllInReverse() {
    if (selectionOrder.length === 0) {
        isDeselecting = false;
        return;
    }


    const lastSelected = selectionOrder.pop();
    const icon = lastSelected.querySelector('i, .skill-svg');
    const ejsIcon = lastSelected.querySelector('.ejs-icon');

    lastSelected.classList.remove('selected');
    if (icon) icon.classList.remove('show-true-color');
    if (ejsIcon) ejsIcon.classList.remove('show-true-color');
    selectionCounter--;
    updateSkillNumbers();


    if (selectionOrder.length > 0) {
        setTimeout(() => {
            deselectAllInReverse();
        }, 150);
    } else {
        isDeselecting = false;
    }
}


function calculateOptimalColumns() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;

    const skillItems = skillsGrid.querySelectorAll('.skill-item');
    const totalItems = skillItems.length;
    if (totalItems === 0) return;


    const container = skillsGrid.closest('.container');
    let availableWidth = window.innerWidth;

    if (container) {
        const containerRect = container.getBoundingClientRect();
        availableWidth = containerRect.width;
    }


    const containerPadding = availableWidth <= 400 ? 32 : 40;
    availableWidth = Math.max(0, availableWidth - containerPadding);


    const minItemWidth = availableWidth <= 320 ? 60 : 70;
    const preferredItemWidth = availableWidth <= 320 ? 70 : 85;
    const gap = availableWidth <= 400 ? 16 : 24;


    const maxColumns = Math.floor((availableWidth + gap) / (minItemWidth + gap));

    let bestColumns = 1;

    if (availableWidth <= 600) {
        bestColumns = 5;
    } else {
        // Cap at 5 columns (original layout). Divisor-only logic breaks for counts like 17 (prime),
        // which collapsed the grid to a single column.
        bestColumns = Math.min(5, maxColumns, totalItems);
    }

    let itemWidthWithBest = (availableWidth - (bestColumns - 1) * gap) / bestColumns;
    if (itemWidthWithBest < preferredItemWidth && bestColumns > 1) {
        while (bestColumns > 1) {
            bestColumns--;
            itemWidthWithBest = (availableWidth - (bestColumns - 1) * gap) / bestColumns;
            if (itemWidthWithBest >= preferredItemWidth) {
                break;
            }
        }
    }


    bestColumns = Math.max(1, Math.min(bestColumns, totalItems));


    skillsGrid.style.setProperty('--skills-columns', bestColumns);
}


function capitalizeWords(text) {
    return text.replace(/(^|\s)(\S)/g, (_, space, char) => space + char.toUpperCase());
}


function animateTextByCharacter(element) {
    if (!element || element.dataset.textAnimated === 'true') return false;

    const accessibleText = (element.textContent || '').replace(/\s+/g, ' ').trim();
    if (!accessibleText) return false;

    element.classList.remove('text-animate-pending');
    element.setAttribute('aria-label', accessibleText);
    element.dataset.textAnimated = 'true';

    if (prefersReducedMotion()) {
        return false;
    }

    // Bake capitalize into the text before wrapping — CSS capitalize
    // treats each inline-block character as its own word (ALL CAPS).
    const shouldCapitalize = getComputedStyle(element).textTransform === 'capitalize';

    const wrapCharacters = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const fragment = document.createDocumentFragment();
            const text = shouldCapitalize
                ? capitalizeWords(node.textContent || '')
                : (node.textContent || '');
            // Group letters into words so line breaks happen between words,
            // not mid-character (inline-block chars otherwise wrap anywhere).
            let wordSpan = null;
            for (const char of text) {
                const span = document.createElement('span');
                span.className = 'text-char';
                span.setAttribute('aria-hidden', 'true');
                span.textContent = char;

                if (/\s/.test(char)) {
                    wordSpan = null;
                    fragment.appendChild(span);
                    continue;
                }

                if (!wordSpan) {
                    wordSpan = document.createElement('span');
                    wordSpan.className = 'text-word';
                    wordSpan.setAttribute('aria-hidden', 'true');
                    fragment.appendChild(wordSpan);
                }
                wordSpan.appendChild(span);
            }
            return fragment;
        }

        if (node.nodeType === Node.ELEMENT_NODE) {
            const clone = node.cloneNode(false);
            Array.from(node.childNodes).forEach((child) => {
                clone.appendChild(wrapCharacters(child));
            });
            return clone;
        }

        return node.cloneNode(true);
    };

    const fragment = document.createDocumentFragment();
    Array.from(element.childNodes).forEach((child) => {
        fragment.appendChild(wrapCharacters(child));
    });

    element.replaceChildren(fragment);
    const chars = element.querySelectorAll('.text-char');
    chars.forEach((char, index) => {
        char.style.setProperty('--char-index', String(index));
    });
    element.classList.add('text-animate');

    // When the last letter lands, clear the finished animations so the
    // letters stop holding compositor layers for the rest of the visit.
    const lastChar = chars[chars.length - 1];
    if (lastChar) {
        const finish = () => element.classList.add('text-animate-done');
        lastChar.addEventListener('animationend', finish, { once: true });
        // Fallback in case animationend never fires (e.g. hidden tab).
        setTimeout(finish, chars.length * 35 + 1000);
    }
    return true;
}

window.animateTextByCharacter = animateTextByCharacter;


function initHeroTitleAnimate() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    animateTextByCharacter(title);
}


function initTextAnimateTitles() {
    const titles = Array.from(document.querySelectorAll(
        '.section-title, .project-detail-title, .privacy-title'
    ));
    if (!titles.length) return;

    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateTextByCharacter(entry.target);
            titleObserver.unobserve(entry.target);
        });
    }, {
        threshold: 0.35,
        rootMargin: '0px 0px -8% 0px'
    });

    titles.forEach((title) => {
        if (title.dataset.textAnimated === 'true') return;
        if (!(title.textContent || '').trim()) return;
        title.classList.add('text-animate-pending');
        titleObserver.observe(title);
    });
}


function initHeroLinesAnimate() {
    const lines = Array.from(document.querySelectorAll('.hero-text .hero-line'));
    if (!lines.length) return;

    // Rise with the name roll ("Mohamed Aiman."), both lines together.
    const CHAR_STAGGER_MS = 35;
    const title = document.querySelector('.hero-title');
    const nameFirstChar = title?.querySelector('.name-highlight .text-char');
    const nameStartIndex = nameFirstChar
        ? Number.parseInt(nameFirstChar.style.getPropertyValue('--char-index'), 10) || 0
        : Math.floor((title?.querySelectorAll('.text-char').length || 0) * 0.45);
    const linesDelayMs = prefersReducedMotion() ? 0 : nameStartIndex * CHAR_STAGGER_MS;

    lines.forEach((line) => {
        line.style.setProperty('--hero-line-delay', `${linesDelayMs / 1000}s`);
    });

    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.classList.add('hero-lines-animate');
    }
}


function initIconDocks() {
    const docks = document.querySelectorAll('.icon-dock');
    if (!docks.length) return;

    docks.forEach((dock) => {
        const icons = Array.from(dock.querySelectorAll('.dock-icon'));
        if (!icons.length) return;

        let hovered = -1;
        let frameId = 0;
        const state = icons.map(() => ({ x: 0, y: 0, scale: 1 }));

        const lerp = (current, target, amount) => current + (target - current) * amount;

        // Magnify with transforms only — never change padding/gap (those
        // reflow siblings like contact text and can bounce the dock under the cursor).
        const apply = () => {
            icons.forEach((icon, index) => {
                const item = state[index];
                icon.style.setProperty('--dock-x', `${item.x.toFixed(2)}px`);
                icon.style.setProperty('--dock-y', `${item.y.toFixed(2)}px`);
                icon.style.setProperty('--dock-scale', item.scale.toFixed(3));
                icon.classList.toggle('is-active', index === hovered);
            });
        };

        const tick = () => {
            frameId = 0;

            if (prefersReducedMotion()) {
                state.forEach((item) => {
                    item.x = 0;
                    item.y = 0;
                    item.scale = 1;
                });
                apply();
                return;
            }

            let animating = false;

            state.forEach((item, index) => {
                const active = index === hovered;
                const targetScale = active ? 1.14 : 1;
                const targetY = active ? -3 : 0;
                let targetX = 0;
                if (hovered >= 0 && !active) {
                    targetX = index < hovered ? -7 : 7;
                }

                item.scale = lerp(item.scale, targetScale, 0.18);
                item.y = lerp(item.y, targetY, 0.18);
                item.x = lerp(item.x, targetX, 0.18);

                if (
                    Math.abs(item.scale - targetScale) > 0.004 ||
                    Math.abs(item.y - targetY) > 0.08 ||
                    Math.abs(item.x - targetX) > 0.08
                ) {
                    animating = true;
                } else {
                    item.scale = targetScale;
                    item.y = targetY;
                    item.x = targetX;
                }
            });

            apply();
            if (animating) frameId = requestAnimationFrame(tick);
        };

        const queueTick = () => {
            if (!frameId) frameId = requestAnimationFrame(tick);
        };

        icons.forEach((icon, index) => {
            icon.addEventListener('pointerenter', () => {
                hovered = index;
                queueTick();
            });
            icon.addEventListener('focus', () => {
                hovered = index;
                queueTick();
            });
        });

        dock.addEventListener('pointerleave', () => {
            hovered = -1;
            queueTick();
        });

        dock.addEventListener('focusout', (event) => {
            if (!dock.contains(event.relatedTarget)) {
                hovered = -1;
                queueTick();
            }
        });
    });
}


function initSkillsSelection() {
    skillItems = document.querySelectorAll('.skill-item');
    selectionOrder = [];
    selectionCounter = 0;


    const calculateLayout = () => {
        requestAnimationFrame(() => {
            calculateOptimalColumns();
        });
    };


    calculateLayout();
    setTimeout(calculateLayout, 50);
    setTimeout(calculateLayout, 200);
    setTimeout(calculateLayout, 500);


    let resizeTimeout;
    const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            calculateLayout();
        }, 100);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', () => {
        setTimeout(calculateLayout, 200);
    });


    skillItems.forEach(item => {
        item.addEventListener('click', handleSkillClick);


        const icon = item.querySelector('i, .skill-svg');
        const ejsIcon = item.querySelector('.ejs-icon');
        item.addEventListener('mouseenter', () => {
            if (icon) icon.classList.add('show-true-color');
            if (ejsIcon) ejsIcon.classList.add('show-true-color');
        });
        item.addEventListener('mouseleave', () => {
            if (!item.classList.contains('selected')) {
                if (icon) icon.classList.remove('show-true-color');
                if (ejsIcon) ejsIcon.classList.remove('show-true-color');
            }
        });
    });


    document.addEventListener('click', (event) => {
        const clickedSkill = event.target.closest('.skill-item');
        if (!clickedSkill && selectionOrder.length === skillItems.length) {
            handleOutsideClick(event);
        }
    });
}


function calculateWorkDurations() {
    const timelineItems = document.querySelectorAll('.timeline-item[data-start]');

    timelineItems.forEach(item => {
        const startDate = item.getAttribute('data-start');
        const endDate = item.getAttribute('data-end');
        const durationElement = item.querySelector('.timeline-duration');

        if (!durationElement) return;

        const start = new Date(startDate + '-01');
        const end = endDate === 'present' ? new Date() : new Date(endDate + '-01');

        const years = end.getFullYear() - start.getFullYear();
        const months = end.getMonth() - start.getMonth();

        // Work dates only store month precision, so count both boundary months.
        // This matches the inclusive duration shown by LinkedIn (Mar-Sep = 7 mos).
        let totalMonths = years * 12 + months + 1;


        if (totalMonths < 0) totalMonths = 0;

        let durationText = '';
        if (totalMonths < 12) {
            durationText = `${totalMonths} ${totalMonths === 1 ? 'mo' : 'mos'}`;
        } else {
            const yearsOnly = Math.floor(totalMonths / 12);
            const remainingMonths = totalMonths % 12;
            if (remainingMonths === 0) {
                durationText = `${yearsOnly} ${yearsOnly === 1 ? 'yr' : 'yrs'}`;
            } else {
                durationText = `${yearsOnly} ${yearsOnly === 1 ? 'yr' : 'yrs'} ${remainingMonths} ${remainingMonths === 1 ? 'mo' : 'mos'}`;
            }
        }

        durationElement.textContent = `· ${durationText}`;
    });
}


function initCursorTrail() {
    const skillsGrid = document.querySelector('.skills-grid');
    const pointerEffects = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!skillsGrid || !pointerEffects.matches) return;

    const trail = [];
    const trailLength = 8;
    const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
    const trailColor = isDarkMode ? '#e63946' : '#c51d34';


    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
            position: fixed;
            left: 0;
            top: 0;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: ${trailColor};
            pointer-events: none;
            z-index: 9999;
            opacity: 0;
            transition: opacity 120ms ease;
            transform: translate(-50%, -50%) scale(0);
        `;
        document.body.appendChild(dot);
        trail.push({
            element: dot,
            x: 0,
            y: 0
        });
    }

    let mouseX = 0;
    let mouseY = 0;
    let isInside = false;
    let frameId = 0;
    let lastFrameTime = 0;


    function updateTrail(time) {
        frameId = 0;
        if (!isInside) return;

        // Use elapsed time so the tail feels consistent on high-refresh displays.
        const elapsed = lastFrameTime ? Math.min(time - lastFrameTime, 32) : 1000 / 60;
        const follow = 1 - Math.exp(-elapsed / 22);
        lastFrameTime = time;
        let moving = false;
        trail.forEach((dot, index) => {
            const targetX = index === 0 ? mouseX : trail[index - 1].x;
            const targetY = index === 0 ? mouseY : trail[index - 1].y;
            // Keep the actual cursor precise; only the smaller trailing dots ease.
            dot.x = index === 0 ? targetX : dot.x + (targetX - dot.x) * follow;
            dot.y = index === 0 ? targetY : dot.y + (targetY - dot.y) * follow;
            if (Math.abs(targetX - dot.x) > 0.05 || Math.abs(targetY - dot.y) > 0.05) {
                moving = true;
            } else {
                dot.x = targetX;
                dot.y = targetY;
            }
            const scale = Math.max(0.3, 1 - (index / trailLength) * 0.7);

            dot.element.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%) scale(${scale})`;
        });

        if (moving) frameId = requestAnimationFrame(updateTrail);
        else lastFrameTime = 0;
    }

    function showTrail(event) {
        if (!pointerEffects.matches || event.pointerType === 'touch') return;
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (!isInside) {
            // Start under the pointer, never animate in from the previous position.
            trail.forEach((dot, index) => {
                dot.x = mouseX;
                dot.y = mouseY;
                dot.element.style.opacity = index === 0 ? '1' : String(0.5 * (1 - index / trailLength));
            });
            lastFrameTime = 0;
            skillsGrid.classList.add('has-cursor-trail');
            // Promote the dots to layers only while the trail is in use.
            trail.forEach(dot => { dot.element.style.willChange = 'transform'; });
        }
        isInside = true;
        if (!frameId) frameId = requestAnimationFrame(updateTrail);
    }

    function hideTrail() {
        if (!isInside && !frameId) return;
        isInside = false;
        cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrameTime = 0;
        skillsGrid.classList.remove('has-cursor-trail');
        trail.forEach(dot => {
            dot.element.style.opacity = '0';
            dot.element.style.willChange = 'auto';
        });
    }

    skillsGrid.addEventListener('pointerenter', showTrail, { passive: true });
    skillsGrid.addEventListener('pointermove', showTrail, { passive: true });
    skillsGrid.addEventListener('pointerleave', hideTrail, { passive: true });
    window.addEventListener('scroll', hideTrail, { passive: true });
    window.addEventListener('blur', hideTrail);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) hideTrail();
    });
    pointerEffects.addEventListener('change', () => {
        if (!pointerEffects.matches) hideTrail();
    });

    const observer = new MutationObserver(() => {
        const newIsDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
        const newColor = newIsDarkMode ? '#e63946' : '#c51d34';
        trail.forEach(dot => {
            dot.element.style.background = newColor;
        });
    });

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
    });
}


document.addEventListener('DOMContentLoaded', () => {
    const canUsePointerEffects = window.matchMedia('(pointer: fine)').matches && !prefersReducedMotion();
    if (canUsePointerEffects) {
        if ('requestIdleCallback' in window) {
            window.requestIdleCallback(initCursorTrail, { timeout: 1000 });
        } else {
            setTimeout(initCursorTrail, 100);
        }
    }


    updateCopyrightYear();
});


function updateCopyrightYear() {
    const yearElements = document.querySelectorAll('.footer-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
}

// Keep public pages and their static resources warm between full-page navigations.
// A tiny version request lets the worker discard them after a deploy or CMS update.
function registerPortfolioCache() {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;

    const register = () => {
        navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
            .then(() => navigator.serviceWorker.ready)
            .then((registration) => {
                registration.active?.postMessage({ type: 'CACHE_URLS', urls: [window.location.href] });
            })
            .catch((error) => console.warn('Portfolio cache registration failed:', error));
    };

    if ('requestIdleCallback' in window) {
        window.requestIdleCallback(register, { timeout: 2000 });
    } else {
        window.addEventListener('load', register, { once: true });
    }
}

function initHostingPromo() {
    const button = document.querySelector('.hosting-promo-copy');
    const status = document.querySelector('.hosting-promo-status');
    if (!button || !status) return;
    const label = button.querySelector('[data-copy-label]');
    const manualCopy = document.querySelector('.hosting-promo-manual');
    const referralInput = document.getElementById('hostinger-referral-url');
    let resetTimer;

    button.addEventListener('click', async () => {
        clearTimeout(resetTimer);
        button.disabled = true;
        try {
            await navigator.clipboard.writeText(button.dataset.copyLink);
            label.textContent = 'Copied!';
            status.textContent = 'Full referral link copied. Open it to get the offer.';
            if (manualCopy) manualCopy.hidden = true;
            resetTimer = setTimeout(() => { label.textContent = 'Copy link'; }, 2500);
        } catch (_) {
            label.textContent = 'Try again';
            status.textContent = 'Copy the selected referral link below, then open it in your browser.';
            if (manualCopy && referralInput) {
                manualCopy.hidden = false;
                referralInput.focus();
                referralInput.select();
            }
        } finally {
            button.disabled = false;
        }
    });
}

function initHostingPromoReveal() {
    const promo = document.querySelector('.hosting-promo');
    if (!promo || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = promo.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already on screen: don't hide it

    promo.classList.add('promo-armed');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            promo.classList.add('promo-revealed');
            revealObserver.disconnect();
        });
    }, { threshold: 0.3 });
    revealObserver.observe(promo);
}

document.addEventListener('DOMContentLoaded', () => {
    initHostingPromo();
    initHostingPromoReveal();
}, { once: true });

registerPortfolioCache();
