// Configuration
// Each circle now has individual left position (within the right column),
// amplitude (ampX/ampY), speed, phase and optional rotation for varied motion.
const circles = [
    { text: "Real-time tracking with live ETAs that update based on traffic", top: "5%", left: "25%", size: "lg", ampX: 20, ampY: 12, speed: 0.010, phase: 0, rot: 6, delay: 0 },
    { text: "Smart route optimization reduces fuel costs", top: "18%", left: "70%", size: "sm", ampX: 12, ampY: 8, speed: 0.014, phase: 1.2, rot: 0, delay: 600 },
    { text: "Same-day and next-day delivery across major cities", top: "32%", left: "40%", size: "md", ampX: 18, ampY: 14, speed: 0.009, phase: 2.5, rot: 3, delay: 1200 },
    { text: "Multi-platform integrations with your store", top: "48%", left: "65%", size: "lg", ampX: 22, ampY: 10, speed: 0.007, phase: 0.7, rot: 8, delay: 1800 },
    { text: "End-to-end delivery from warehouse to doorstep", top: "62%", left: "30%", size: "md", ampX: 16, ampY: 16, speed: 0.011, phase: 3.1, rot: 2, delay: 2400 },
    { text: "Automated shipment creation and label printing", top: "78%", left: "55%", size: "sm", ampX: 10, ampY: 9, speed: 0.016, phase: 4.0, rot: 0, delay: 3000 },
];

const features = [
    { title: "End-to-End Delivery", text: "From warehouse pick-up to doorstep delivery, SwiftPort handles the entire journey. No third-party complications, no lost parcels, no guessing." },
    { title: "Real-Time Tracking", text: "Track shipments live, receive status notifications, and see delivery ETAs that actually update based on traffic, not hope." },
    { title: "Smart Routes", text: "Our system analyzes routes, distance, road conditions, and delivery clusters to reduce fuel cost and speed up fulfillment." },
    { title: "Same-Day Delivery", text: "With dispatch centers across major cities, merchants can offer same-day response without increasing overhead." },
    { title: "Multi-Platform", text: "Connect SwiftPort to your website, POS, or eCommerce store. Automate shipment creation and delivery updates." },
    { title: "Cost Efficient", text: "Reduce operational costs with optimized routing and automated dispatching. Scale without adding headcount." }
];

let visibleSections = {};
let observerRef = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Render floating circles
    renderFloatingCircles();
    
    // Render features
    renderFeatures();
    
    // Setup mobile menu
    setupMobileMenu();
    
    // Setup Intersection Observer for scroll animations
    setupIntersectionObserver();
    
    // Initialize visible sections
    initializeVisibleSections();
});

// Render floating circles for desktop
function renderFloatingCircles() {
    const container = document.querySelector('.floating-circles-container');
    
    // Only render on large screens (lg breakpoint: 1024px)
    if (window.innerWidth < 1024) {
        return;
    }
    
    circles.forEach((circle, index) => {
        const circleEl = document.createElement('div');
        circleEl.className = `floating-circle size-${circle.size}`;

        // Position each circle inside the right column using percent offsets
        if (circle.top) circleEl.style.top = circle.top;
        if (circle.left) circleEl.style.left = circle.left;
        else if (circle.right) circleEl.style.right = circle.right;

        const p = document.createElement('p');
        p.textContent = circle.text;
        circleEl.appendChild(p);

        container.appendChild(circleEl);

        // Animate the circle using full config so each has unique motion
        animateCircle(circleEl, circle);
    });
}

// Animate floating circle with sine and cosine waves
function animateCircle(element, config) {
    const delay = (config && config.delay) || 0;
    setTimeout(() => {
        let time = (config && config.phase) || 0;
        let animationId;

        const ampX = (config && config.ampX) || 25;
        const ampY = (config && config.ampY) || 25;
        const speed = (config && config.speed) || 0.008;
        const yFactor = (config && config.yFactor) || 0.8;
        const rot = (config && config.rot) || 0;

        const animate = () => {
            time += speed;
            const x = Math.sin(time) * ampX;
            const y = Math.cos(time * yFactor) * ampY;
            const rotation = rot ? (time * rot) % 360 : 0;
            element.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
            animationId = requestAnimationFrame(animate);
        };

        animate();
        // store id in case we need to cancel later
        element._animId = animationId;
    }, delay);
}

// Render features grid
function renderFeatures() {
    const grid = document.getElementById('featuresGrid');
    
    features.forEach((feature, index) => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        
        const title = document.createElement('h3');
        title.textContent = feature.title;
        
        const text = document.createElement('p');
        text.textContent = feature.text;
        
        card.appendChild(title);
        card.appendChild(text);
        grid.appendChild(card);
    });
}

// Setup mobile menu toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = mobileMenuBtn.querySelector('.menu-icon');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        
        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        } else {
            menuIcon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
        }
    });
}

// Setup Intersection Observer for scroll animations
function setupIntersectionObserver() {
    observerRef = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const sectionId = entry.target.id;
                visibleSections[sectionId] = entry.isIntersecting;
                
                // Update animation classes
                updateSectionAnimation(sectionId, entry.isIntersecting);
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }
    );
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => {
        observerRef.observe(section);
    });
}

// Update section animation classes
function updateSectionAnimation(sectionId, isVisible) {
    if (sectionId === 'home') {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.toggle('visible', isVisible);
            heroContent.classList.toggle('hidden', !isVisible);
        }
    } else if (sectionId === 'about') {
        const aboutGrid = document.querySelector('.about-grid');
        if (aboutGrid) {
            aboutGrid.classList.toggle('visible', isVisible);
            aboutGrid.classList.toggle('hidden', !isVisible);
        }
    } else if (sectionId === 'features') {
        const featuresTitle = document.querySelector('.features-title');
        const featuresGrid = document.querySelector('.features-grid');
        
        if (featuresTitle) {
            featuresTitle.classList.toggle('visible', isVisible);
            featuresTitle.classList.toggle('hidden', !isVisible);
        }
        
        if (featuresGrid) {
            featuresGrid.classList.toggle('visible', isVisible);
            featuresGrid.classList.toggle('hidden', !isVisible);
        }
    } else if (sectionId === 'cta') {
        const ctaContent = document.querySelector('.cta-content');
        if (ctaContent) {
            ctaContent.classList.toggle('visible', isVisible);
            ctaContent.classList.toggle('hidden', !isVisible);
        }
    }
}

// Initialize visible sections on page load
function initializeVisibleSections() {
    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => {
        const isVisible = section.getBoundingClientRect().top < window.innerHeight;
        updateSectionAnimation(section.id, isVisible);
    });
}

// Scroll to section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        
        // Close mobile menu if open
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
        }
    }
}

// Handle window resize for responsive circle rendering
window.addEventListener('resize', function() {
    const container = document.querySelector('.floating-circles-container');
    if (window.innerWidth < 1024 && container.children.length > 0) {
        container.innerHTML = '';
    } else if (window.innerWidth >= 1024 && container.children.length === 0) {
        renderFloatingCircles();
    }
});
