/**
 * Animations Module for Beijing Jingcheng Qice Website
 * Handles CSS animations, transitions, and visual effects
 */

document.addEventListener('DOMContentLoaded', function() {
    initHeroAnimations();
    initParallaxEffect();
    initHoverEffects();
    initButtonAnimations();
    initCardAnimations();
});

/**
 * Hero Section Animations
 */
function initHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(function() {
            heroContent.classList.add('animate-in');
        }, 300);
    }
    
    // Floating shapes animation
    const floatingShapes = document.querySelectorAll('.floating-shape');
    floatingShapes.forEach(function(shape, index) {
        shape.style.animationDelay = (index * 0.5) + 's';
    });
}

/**
 * Parallax Effect
 */
function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(function(element) {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = 'translateY(' + yPos + 'px)';
        });
    });
}

/**
 * Hover Effects for Interactive Elements
 */
function initHoverEffects() {
    // Service cards hover
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-active');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-active');
        });
    });
    
    // News cards hover
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-active');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-active');
        });
    });
    
    // Team member cards hover
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-active');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-active');
        });
    });
}

/**
 * Button Animations
 */
function initButtonAnimations() {
    const animatedButtons = document.querySelectorAll('.btn-animated');
    
    animatedButtons.forEach(function(button) {
        button.addEventListener('mouseenter', function(e) {
            createRipple(e, this);
        });
    });
}

/**
 * Ripple Effect
 */
function createRipple(event, element) {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    element.appendChild(ripple);
    
    setTimeout(function() {
        ripple.remove();
    }, 600);
}

/**
 * Card Animations
 */
function initCardAnimations() {
    const cards = document.querySelectorAll('.service-card, .news-card, .team-card, .feature-card');
    
    cards.forEach(function(card, index) {
        card.style.transitionDelay = (index * 0.1) + 's';
    });
}

/**
 * Animate Numbers
 */
function animateNumbers() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(function(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        function updateCounter() {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }
        
        updateCounter();
    });
}

/**
 * Progress Bar Animation
 */
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    
    progressBars.forEach(function(bar) {
        const width = bar.getAttribute('data-progress');
        bar.style.width = '0%';
        
        setTimeout(function() {
            bar.style.width = width + '%';
        }, 300);
    });
}

/**
 * Image Lazy Loading Animation
 */
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(function(img) {
        imageObserver.observe(img);
    });
}

/**
 * Text Reveal Animation
 */
function revealText() {
    const textElements = document.querySelectorAll('.reveal-text');
    
    textElements.forEach(function(element) {
        element.classList.add('revealed');
    });
}

/**
 * Icon Animations
 */
function initIconAnimations() {
    const icons = document.querySelectorAll('.service-icon svg, .feature-icon svg');
    
    icons.forEach(function(icon) {
        icon.addEventListener('mouseenter', function() {
            this.classList.add('icon-animate');
        });
        
        icon.addEventListener('mouseleave', function() {
            this.classList.remove('icon-animate');
        });
    });
}

/**
 * Gradient Animation
 */
function initGradientAnimation() {
    const gradientElements = document.querySelectorAll('.gradient-bg');
    
    gradientElements.forEach(function(element) {
        element.addEventListener('mouseenter', function() {
            this.classList.add('gradient-animate');
        });
        
        element.addEventListener('mouseleave', function() {
            this.classList.remove('gradient-animate');
        });
    });
}

/**
 * Staggered Animation Helper
 */
function staggerAnimation(elements, delay) {
    elements.forEach(function(element, index) {
        setTimeout(function() {
            element.classList.add('animate');
        }, index * delay);
    });
}

/**
 * Magnetic Button Effect
 */
function initMagneticButtons() {
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(function(button) {
        button.addEventListener('mousemove', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = 'translate(' + x * 0.2 + 'px, ' + y * 0.2 + 'px)';
        });
        
        button.addEventListener('mouseleave', function() {
            button.style.transform = 'translate(0, 0)';
        });
    });
}

// Initialize on scroll animations when elements come into view
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animationObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            
            // Trigger specific animations based on data attributes
            if (entry.target.hasAttribute('data-counter')) {
                animateNumbers();
            }
            
            if (entry.target.hasAttribute('data-progress')) {
                animateProgressBars();
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('[data-animate]').forEach(function(el) {
    animationObserver.observe(el);
});
