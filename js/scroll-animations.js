/**
 * Scroll Animations Module
 * Handles scroll-triggered animations and reveals
 */

document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initCounterAnimations();
    initProgressBarAnimations();
});

/**
 * Initialize Scroll Animations
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.scroll-animate, .scroll-animate-left, .scroll-animate-right, ' +
        '.scroll-animate-up, .scroll-animate-down, .fade-in, .slide-in-left, ' +
        '.slide-in-right, .zoom-in, .section-header, .stagger-1, .stagger-2, ' +
        '.stagger-3, .stagger-4, .stagger-5'
    );
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Remove from observer after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
}

/**
 * Counter Animations on Scroll
 */
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-count], .counter');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                
                const target = parseInt(entry.target.getAttribute('data-count')) ||
                              parseInt(entry.target.textContent) ||
                              parseInt(entry.target.getAttribute('data-target'));
                
                if (!isNaN(target)) {
                    animateValue(entry.target, 0, target, 2000);
                }
            }
        });
    }, observerOptions);
    
    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

/**
 * Animate Numeric Value
 */
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        const current = Math.floor(start + (end - start) * easeOut);
        
        if (element.tagName === 'INPUT') {
            element.value = current;
        } else {
            element.textContent = current;
        }
        
        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            if (element.tagName === 'INPUT') {
                element.value = end;
            } else {
                element.textContent = end;
            }
        }
    }
    
    requestAnimationFrame(update);
}

/**
 * Progress Bar Animations
 */
function initProgressBarAnimations() {
    const progressBars = document.querySelectorAll('.progress-bar, [data-progress]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('progress-animated')) {
                entry.target.classList.add('progress-animated');
                
                const progress = entry.target.getAttribute('data-progress') ||
                                entry.target.getAttribute('style', '').match(/width:\s*(\d+)%/)?.[1] ||
                                100;
                
                entry.target.style.width = progress + '%';
            }
        });
    }, observerOptions);
    
    progressBars.forEach(function(bar) {
        observer.observe(bar);
    });
}

/**
 * Reveal Animation Classes
 */
function addRevealClasses() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(function(section, index) {
        if (index % 2 === 0) {
            section.classList.add('reveal-light');
        } else {
            section.classList.add('reveal-dark');
        }
    });
}

/**
 * Parallax Scroll Effect
 */
function initParallaxScroll() {
    const parallaxElements = document.querySelectorAll('[data-parallax-speed]');
    
    window.addEventListener('scroll', function() {
        const scrollY = window.pageYOffset;
        
        parallaxElements.forEach(function(element) {
            const speed = parseFloat(element.getAttribute('data-parallax-speed')) || 0.5;
            const offset = scrollY * speed;
            
            element.style.transform = 'translateY(' + offset + 'px)';
        });
    });
}

/**
 * Scale Animation on Scroll
 */
function initScaleAnimations() {
    const scaledElements = document.querySelectorAll('[data-scale]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const scale = entry.target.getAttribute('data-scale') || 1;
                entry.target.style.transform = 'scale(' + scale + ')';
            }
        });
    }, observerOptions);
    
    scaledElements.forEach(function(element) {
        observer.observe(element);
    });
}

/**
 * Staggered Animation for Lists
 */
function initStaggeredLists() {
    const staggeredLists = document.querySelectorAll('.staggered-list');
    
    staggeredLists.forEach(function(list) {
        const items = list.querySelectorAll('li, .item, .list-item');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    items.forEach(function(item, index) {
                        setTimeout(function() {
                            item.classList.add('stagger-visible');
                        }, index * 100);
                    });
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        observer.observe(list);
    });
}

/**
 * Text Split Animation
 */
function initTextSplitAnimation() {
    const splitTexts = document.querySelectorAll('[data-split]');
    
    splitTexts.forEach(function(element) {
        const text = element.textContent;
        const words = text.split(' ');
        
        element.innerHTML = words.map(function(word, index) {
            return '<span class="split-word" style="animation-delay: ' + (index * 0.1) + 's">' + word + '</span>';
        }).join(' ');
        
        element.classList.add('split-text');
    });
}

/**
 * Line Animation for Headings
 */
function initLineAnimations() {
    const lines = document.querySelectorAll('.animate-line');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('line-animated');
            }
        });
    }, observerOptions);
    
    lines.forEach(function(line) {
        observer.observe(line);
    });
}

/**
 * Sequential Section Reveal
 */
function initSequentialReveal() {
    const sections = document.querySelectorAll('.sequential-section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const elements = entry.target.querySelectorAll('.sequential-item');
                
                elements.forEach(function(element, index) {
                    setTimeout(function() {
                        element.classList.add('sequential-visible');
                    }, index * 200);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    sections.forEach(function(section) {
        observer.observe(section);
    });
}

/**
 * Number Counter with Comma Formatting
 */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Animate Statistics Section
 */
function initStatisticsAnimation() {
    const statsSections = document.querySelectorAll('.stats-section, .statistics');
    
    statsSections.forEach(function(section) {
        const counters = section.querySelectorAll('.counter, [data-count]');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting && !section.classList.contains('stats-animated')) {
                    section.classList.add('stats-animated');
                    
                    counters.forEach(function(counter, index) {
                        setTimeout(function() {
                            const target = parseInt(counter.getAttribute('data-count')) ||
                                          parseInt(counter.textContent);
                            
                            if (!isNaN(target)) {
                                animateValue(counter, 0, target, 2000);
                            }
                        }, index * 200);
                    });
                    
                    observer.unobserve(section);
                }
            });
        }, observerOptions);
        
        observer.observe(section);
    });
}

/**
 * Image Reveal Animation
 */
function initImageRevealAnimations() {
    const images = document.querySelectorAll('.reveal-image, [data-reveal]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('image-revealed');
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    images.forEach(function(image) {
        observer.observe(image);
    });
}

// Initialize all scroll-based animations
document.addEventListener('DOMContentLoaded', function() {
    addRevealClasses();
    initParallaxScroll();
    initStaggeredLists();
    initStatisticsAnimation();
    initImageRevealAnimations();
});
