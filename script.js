// DOM Elements
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const navMenuRight = document.querySelector('.nav-menu-right');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');
const certificateItems = document.querySelectorAll('.certificate-item');
const contactForm = document.getElementById('contact-form');
const categoryNav = document.getElementById('category-nav');
const categoryItems = document.querySelectorAll('.category-item');

// Navigation functionality
function initNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        if (navMenuRight) {
            navMenuRight.classList.toggle('active');
        }
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (navMenuRight) {
                navMenuRight.classList.remove('active');
            }
            hamburger.classList.remove('active');
            
            // Debug: Log which link was clicked
            console.log('Navigation link clicked:', link.getAttribute('href'));
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            
            // Only prevent default for internal links (starting with #)
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            // For external links (like resources.html), allow default behavior
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active section highlighting
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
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

        // Update category navigation active state
        updateCategoryNavActive(current);
    });
}

// Category Navigation functionality
function initCategoryNavigation() {
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.getAttribute('data-category');
            
            // Scroll to the resource category section
            const targetSection = document.getElementById(category);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 100; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active section highlighting for resource categories
    const resourceCategories = document.querySelectorAll('.resource-category');
    window.addEventListener('scroll', () => {
        let current = '';
        resourceCategories.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        // Update category navigation active state
        categoryItems.forEach(item => {
            item.classList.remove('active');
            const category = item.getAttribute('data-category');
            if (category === current) {
                item.classList.add('active');
                
                // Scroll the active item into view in the category navigation
                const categoryNavContainer = document.querySelector('.category-nav-container');
                const itemRect = item.getBoundingClientRect();
                const containerRect = categoryNavContainer.getBoundingClientRect();
                
                // Check if item is outside the visible area
                if (itemRect.top < containerRect.top || itemRect.bottom > containerRect.bottom) {
                    item.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                }
            }
        });
    });

    // Hide category nav on mobile when scrolling
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (window.innerWidth <= 768) {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down
                categoryNav.style.transform = 'translateY(-50%) translateX(-100px)';
                categoryNav.style.opacity = '0';
            } else {
                // Scrolling up
                categoryNav.style.transform = 'translateY(-50%) translateX(0)';
                categoryNav.style.opacity = '1';
            }
        }
        
        lastScrollY = currentScrollY;
    });
}

// Update category navigation active state
function updateCategoryNavActive(currentSection) {
    categoryItems.forEach(item => {
        item.classList.remove('active');
        const category = item.getAttribute('data-category');
        if (category === currentSection) {
            item.classList.add('active');
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill cards when skills section is visible
                if (entry.target.id === 'skills') {
                    animateSkillCards();
                }
                
                // Animate testimonial cards when testimonials section is visible
                if (entry.target.id === 'testimonials') {
                    animateTestimonialCards();
                }
            }
        });
    }, observerOptions);

    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.section-title, .about-content, .skills-grid, .projects-grid, .certificates-grid, .testimonials-slider, .contact-content');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Skill cards animation
function animateSkillCards() {
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('animate-in');
        }, index * 100);
    });
}

// Testimonial cards animation
function animateTestimonialCards() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Testimonials slider functionality
function initTestimonialsSlider() {
    const track = document.getElementById('testimonials-track');
    const dots = document.querySelectorAll('.dot');
    
    if (!track || !dots.length) {
        console.log('Testimonials slider elements not found');
        return;
    }
    
    let currentSlide = 0;
    const totalSlides = 6; // Original number of testimonials
    const totalCards = 12; // Total cards including duplicates
    let autoSlideInterval;

    function updateSlider() {
        // Get responsive card width based on screen size
        let cardWidth = 400; // Default desktop width
        if (window.innerWidth <= 480) {
            cardWidth = 280; // Small mobile
        } else if (window.innerWidth <= 768) {
            cardWidth = 300; // Mobile
        } else if (window.innerWidth <= 1024) {
            cardWidth = 350; // Tablet
        }
        
        const translateX = -currentSlide * cardWidth;
        track.style.transform = `translateX(${translateX}px)`;
        
        // Update dots (only show dots for original testimonials)
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === (currentSlide % totalSlides));
        });
    }

    function nextSlide() {
        currentSlide++;
        
        // If we've reached the end of the original testimonials, reset to beginning
        if (currentSlide >= totalSlides) {
            currentSlide = 0;
            // Instantly jump to the beginning without animation
            track.style.transition = 'none';
            updateSlider();
            // Re-enable transition after a brief delay
            setTimeout(() => {
                track.style.transition = 'transform 0.5s ease-in-out';
            }, 50);
        } else {
            updateSlider();
        }
    }

    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateSlider();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 4000); // Change slide every 4 seconds
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.classList.remove('paused');
        }
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.classList.add('paused');
        }
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            stopAutoSlide();
            startAutoSlide(); // Restart auto-slide after manual interaction
        });
    });

    // Pause auto-slide on hover
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            console.log('Testimonials slider paused on hover');
            stopAutoSlide();
        });
        slider.addEventListener('mouseleave', () => {
            console.log('Testimonials slider resumed after hover');
            startAutoSlide();
        });
    }

    // Start auto-slide
    startAutoSlide();

    // Initialize slider position
    updateSlider();
    
    // Handle window resize to update slider positioning
    window.addEventListener('resize', () => {
        updateSlider();
    });
    
    // Initialize the slider at the beginning (first testimonial)
    currentSlide = 0;
    updateSlider();
}

// Certificate lightbox functionality
function initLightbox() {
    const certificateData = {
        'cert1': {
            title: 'Full Stack Web Development',
            issuer: 'FreeCodeCamp',
            description: 'Comprehensive certification covering HTML, CSS, JavaScript, React, Node.js, and database management.'
        },
        'cert2': {
            title: 'React Developer Certification',
            issuer: 'Meta',
            description: 'Advanced React development skills including hooks, context, and modern React patterns.'
        },
        'cert3': {
            title: 'AWS Cloud Practitioner',
            issuer: 'Amazon Web Services',
            description: 'Foundational understanding of AWS cloud services and best practices for cloud computing.'
        },
        'cert4': {
            title: 'JavaScript Algorithms',
            issuer: 'FreeCodeCamp',
            description: 'Advanced JavaScript programming including data structures, algorithms, and problem-solving.'
        },
        'cert5': {
            title: 'Python for Data Science',
            issuer: 'IBM',
            description: 'Data science fundamentals using Python, including pandas, numpy, and data visualization.'
        },
        'cert6': {
            title: 'Git & GitHub',
            issuer: 'Atlassian',
            description: 'Version control mastery with Git and collaborative development using GitHub.'
        }
    };

    certificateItems.forEach(item => {
        item.addEventListener('click', () => {
            const certId = item.getAttribute('data-cert');
            const certInfo = certificateData[certId];
            
            if (certInfo) {
                document.getElementById('lightbox-title').textContent = certInfo.title;
                document.getElementById('lightbox-issuer').textContent = certInfo.issuer;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Contact form functionality
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Typing animation for home section
function initTypingAnimation() {
    const titleName = document.querySelector('.title-name');
    if (titleName) {
        const text = titleName.textContent;
        titleName.textContent = '';
        titleName.style.borderRight = '2px solid #3b82f6';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                titleName.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setTimeout(() => {
                    titleName.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Start typing animation after a delay
        setTimeout(typeWriter, 1000);
    }
}

// Parallax effect for home section
function initParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const homeSection = document.querySelector('.home-section');
        const codeAnimation = document.querySelector('.code-animation');
        
        if (homeSection && codeAnimation) {
            const rate = scrolled * -0.5;
            codeAnimation.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Project card hover effects
function initProjectCards() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Smooth reveal animation for elements
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.fade-in');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
}

// Dynamic particle generation
function initDynamicParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    // Create additional random particles
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2; // 2-6px
        const left = Math.random() * 100; // 0-100%
        const delay = Math.random() * 10; // 0-10s delay
        const duration = Math.random() * 4 + 6; // 6-10s duration
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            background: rgba(${Math.random() * 100 + 59}, ${Math.random() * 100 + 130}, 246, ${Math.random() * 0.4 + 0.3});
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Enhanced background animation
function initBackgroundAnimations() {
    const homeSection = document.querySelector('.home-section');
    if (!homeSection) return;
    
    // Add mouse movement effect
    homeSection.addEventListener('mousemove', (e) => {
        const rect = homeSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        // Move background gradients based on mouse position
        const afterElement = homeSection;
        afterElement.style.background = `
            radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at ${(1-x) * 100}% ${(1-y) * 100}%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
            radial-gradient(circle at ${x * 50 + 25}% ${y * 50 + 25}%, rgba(16, 185, 129, 0.08) 0%, transparent 50%)
        `;
    });
    
    // Reset background when mouse leaves
    homeSection.addEventListener('mouseleave', () => {
        const afterElement = homeSection;
        afterElement.style.background = `
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.05) 0%, transparent 50%)
        `;
    });
}

// Contact section dynamic particles
function initContactParticles() {
    const contactParticlesContainer = document.querySelector('.contact-particles');
    if (!contactParticlesContainer) return;
    
    // Create additional random particles for contact section
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'contact-particle';
        
        // Random properties
        const size = Math.random() * 3 + 2; // 2-5px
        const left = Math.random() * 100; // 0-100%
        const delay = Math.random() * 8; // 0-8s delay
        const duration = Math.random() * 4 + 8; // 8-12s duration
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            background: rgba(${Math.random() * 100 + 59}, ${Math.random() * 100 + 130}, 246, ${Math.random() * 0.3 + 0.2});
        `;
        
        contactParticlesContainer.appendChild(particle);
    }
}

// Contact section mouse interaction
function initContactInteractions() {
    const contactSection = document.querySelector('.contact-section');
    if (!contactSection) return;
    
    // Add mouse movement effect to contact section
    contactSection.addEventListener('mousemove', (e) => {
        const rect = contactSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        // Move background gradients based on mouse position
        contactSection.style.setProperty('--mouse-x', x);
        contactSection.style.setProperty('--mouse-y', y);
    });
}

// Skills section dynamic tech icons
function initSkillsTechIcons() {
    const skillsTechIconsContainer = document.querySelector('.skills-tech-icons');
    if (!skillsTechIconsContainer) return;
    
    // Additional tech icons for more variety
    const additionalIcons = [
        'fab fa-vue', 'fab fa-angular', 'fab fa-sass', 'fab fa-bootstrap',
        'fab fa-npm', 'fab fa-github', 'fab fa-linux', 'fab fa-ubuntu',
        'fab fa-windows', 'fab fa-apple', 'fab fa-android', 'fab fa-chrome'
    ];
    
    // Create additional random tech icons
    for (let i = 0; i < 8; i++) {
        const icon = document.createElement('i');
        const randomIcon = additionalIcons[Math.floor(Math.random() * additionalIcons.length)];
        icon.className = `${randomIcon} skill-tech-icon`;
        
        // Random properties
        const left = Math.random() * 100; // 0-100%
        const delay = Math.random() * 15; // 0-15s delay
        const duration = Math.random() * 6 + 12; // 12-18s duration
        const size = Math.random() * 0.5 + 1.5; // 1.5-2rem
        
        icon.style.cssText = `
            left: ${left}%;
            animation-delay: ${delay}s;
            animation-duration: ${duration}s;
            font-size: ${size}rem;
            color: rgba(${Math.random() * 100 + 16}, ${Math.random() * 100 + 185}, 129, ${Math.random() * 0.2 + 0.2});
        `;
        
        skillsTechIconsContainer.appendChild(icon);
    }
}

// Skills section mouse interaction
function initSkillsInteractions() {
    const skillsSection = document.querySelector('.skills-section');
    if (!skillsSection) return;
    
    // Add mouse movement effect to skills section
    skillsSection.addEventListener('mousemove', (e) => {
        const rect = skillsSection.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        
        // Move background gradients based on mouse position
        skillsSection.style.setProperty('--mouse-x', x);
        skillsSection.style.setProperty('--mouse-y', y);
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    
    // Only initialize category navigation on resources page
    if (window.location.pathname.includes('resources.html')) {
        initCategoryNavigation();
    }
    
    initScrollAnimations();
    initLightbox();
    initContactForm();
    initTypingAnimation();
    initParallaxEffect();
    initProjectCards();
    initRevealAnimations();
    initDynamicParticles();
    initBackgroundAnimations();
    initContactParticles();
    initContactInteractions();
    initSkillsTechIcons();
    initSkillsInteractions();
    initTestimonialsSlider();
    
    // Test Resources link specifically
    const resourcesLink = document.querySelector('a[href="resources.html"]');
    if (resourcesLink) {
        resourcesLink.addEventListener('click', (e) => {
            console.log('Resources link clicked!');
            // Don't prevent default - let it navigate
        });
    }
    
    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Handle window resize
window.addEventListener('resize', () => {
    // Close mobile menu on resize
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        if (navMenuRight) {
            navMenuRight.classList.remove('active');
        }
        hamburger.classList.remove('active');
    }
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (!cursor) {
        const newCursor = document.createElement('div');
        newCursor.className = 'cursor';
        newCursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(newCursor);
    }
    
    const cursorElement = document.querySelector('.cursor');
    if (cursorElement) {
        cursorElement.style.left = e.clientX - 10 + 'px';
        cursorElement.style.top = e.clientY - 10 + 'px';
    }
});

// Add click effect
document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: rgba(59, 130, 246, 0.5);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX - 10}px;
        top: ${e.clientY - 10}px;
        animation: ripple 0.6s ease-out;
    `;
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            0% {
                transform: scale(0);
                opacity: 1;
            }
            100% {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);
