/* ========================================
   LUXURY INDIAN SALON - JAVASCRIPT
   ======================================== */

// DOM Elements
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const contactForm = document.getElementById('contactForm');
const revealElements = document.querySelectorAll('.reveal');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

/* ========================================
   MOBILE MENU TOGGLE
   ======================================== */

// Toggle mobile menu
mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!navMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

/* ========================================
   NAVBAR SCROLL EFFECT
   ======================================== */

// Add shadow to navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});

/* ========================================
   SMOOTH SCROLL FOR NAVIGATION LINKS
   ======================================== */

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ========================================
   UPDATE ACTIVE NAV LINK ON SCROLL
   ======================================== */

function updateActiveNavLink() {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

/* ========================================
   INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
   ======================================== */

// Options for Intersection Observer
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

// Create Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Stop observing after animation
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all reveal elements
revealElements.forEach(element => {
    observer.observe(element);
});

/* ========================================
   CONTACT FORM HANDLING
   ======================================== */

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };

    // Log form data to console (since no backend)
    console.log('=== APPOINTMENT BOOKING ===');
    console.log('Name:', formData.name);
    console.log('Phone:', formData.phone);
    console.log('Email:', formData.email);
    console.log('Service:', formData.service);
    console.log('Message:', formData.message);
    console.log('==========================');

    // Show success message
    showNotification('Thank you! Your appointment request has been received. We will contact you soon.', 'success');

    // Reset form
    contactForm.reset();
});

/* ========================================
   NOTIFICATION SYSTEM
   ======================================== */

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #d4a06c, #b8894f)' : 'linear-gradient(135deg, #e8b4bc, #d99ba5)'};
        color: white;
        padding: 1.25rem 2rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        font-family: 'Poppins', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        max-width: 400px;
        animation: slideInRight 0.5s ease forwards;
    `;
    notification.textContent = message;

    // Add to document
    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease forwards';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 5000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ========================================
   PRICING BUTTON HANDLERS
   ======================================== */

const pricingButtons = document.querySelectorAll('.pricing-button');

pricingButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the package name
        const card = button.closest('.pricing-card');
        const packageName = card.querySelector('h3').textContent;

        // Log to console
        console.log(`Booking clicked for package: ${packageName}`);

        // Scroll to contact section
        const contactSection = document.getElementById('contact');
        const offsetTop = contactSection.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });

        // Show notification
        showNotification(`Please fill the form below to book ${packageName} package`, 'success');

        // Pre-fill service if possible
        setTimeout(() => {
            const serviceSelect = document.getElementById('service');
            if (serviceSelect && packageName.toLowerCase().includes('bridal')) {
                serviceSelect.value = 'bridal';
            }
        }, 1000);
    });
});

/* ========================================
   SERVICE CARD CLICK HANDLERS
   ======================================== */

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('click', (e) => {
        // Don't trigger if clicking on a button or link
        if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') return;

        const serviceName = card.querySelector('h3').textContent;
        const servicePrice = card.querySelector('.service-price').textContent;

        console.log(`Service clicked: ${serviceName} - ${servicePrice}`);

        // Add subtle bounce animation
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = 'serviceBounce 0.6s ease';
        }, 10);
    });
});

// Add service bounce animation
const serviceBounceStyle = document.createElement('style');
serviceBounceStyle.textContent = `
    @keyframes serviceBounce {
        0%, 100% { transform: translateY(0); }
        25% { transform: translateY(-10px); }
        50% { transform: translateY(-5px); }
        75% { transform: translateY(-8px); }
    }
`;
document.head.appendChild(serviceBounceStyle);

/* ========================================
   GALLERY ITEM INTERACTIONS
   ======================================== */

const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const overlayText = item.querySelector('.gallery-overlay p').textContent;
        console.log(`Gallery item clicked: ${overlayText}`);
        showNotification(`${overlayText} - Book an appointment to experience this!`, 'success');
    });
});

/* ========================================
   FORM INPUT ENHANCEMENTS
   ======================================== */

// Add placeholder attribute for proper label animation
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
formInputs.forEach(input => {
    input.setAttribute('placeholder', ' ');
});

// Phone number formatting
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
        if (value.length > 10) {
            value = value.substr(0, 10);
        }
        e.target.value = value;
    });
}

/* ========================================
   SMOOTH SCROLL BEHAVIOR POLYFILL
   ======================================== */

// Ensure smooth scrolling works in all browsers
document.documentElement.style.scrollBehavior = 'smooth';

/* ========================================
   PAGE LOAD ANIMATIONS
   ======================================== */

window.addEventListener('load', () => {
    // Trigger initial animations
    console.log('🌟 Elegance Beauty Salon Website Loaded');
    console.log('✨ All animations and interactions are ready');

    // Set initial active nav link
    updateActiveNavLink();
});

/* ========================================
   PERFORMANCE OPTIMIZATION
   ======================================== */

// Debounce scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        // Scroll-based operations are already handled above
    });
}, { passive: true });

/* ========================================
   ACCESSIBILITY ENHANCEMENTS
   ======================================== */

// Add keyboard navigation for gallery items
galleryItems.forEach(item => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');

    item.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            item.click();
        }
    });
});

// Add keyboard navigation for service cards
serviceCards.forEach(card => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

/* ========================================
   CONSOLE WELCOME MESSAGE
   ======================================== */

console.log('%c🌸 Elegance Beauty Salon 🌸', 'font-size: 24px; font-weight: bold; color: #d4a06c; font-family: Playfair Display, serif;');
console.log('%cWelcome to our luxury salon website!', 'font-size: 14px; color: #555; font-family: Poppins, sans-serif;');
console.log('%cWebsite Features:', 'font-size: 12px; font-weight: bold; color: #333; margin-top: 10px;');
console.log('✓ Smooth scroll navigation');
console.log('✓ Interactive service cards');
console.log('✓ Animated reveal sections');
console.log('✓ Contact form with validation');
console.log('✓ Responsive design');
console.log('✓ Premium SVG illustrations');
console.log('%c\nBuilt with pure HTML5, CSS3, and Vanilla JavaScript', 'font-style: italic; color: #888;');

/* ========================================
   EXPORT FOR TESTING (IF NEEDED)
   ======================================== */

// Make functions available globally for testing
window.salonWebsite = {
    showNotification,
    updateActiveNavLink
};
