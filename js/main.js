// Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSkillWheel();
    initParticles();
    initAnimations();
    initCounter();
    initContactForm();
    initBackToTop();
    initMobileMenu();
    
    console.log('🚀 Yamikani Khembo Portfolio Loaded');
});

// Navigation
function initNavigation() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!mobileMenu.contains(e.target) && !navLinks.contains(e.target)) {
                mobileMenu.classList.remove('active');
                navLinks.style.display = 'none';
            }
        });
        
        // Update mobile menu for responsive
        function updateNav() {
            if (window.innerWidth > 768) {
                navLinks.style.display = 'flex';
            } else {
                navLinks.style.display = 'none';
                mobileMenu.classList.remove('active');
            }
        }
        
        window.addEventListener('resize', updateNav);
        updateNav();
    }
}

// Skill Wheel
function initSkillWheel() {
    const skills = [
        { icon: 'fas fa-code', name: 'Java', level: 85 },
        { icon: 'fab fa-python', name: 'Python', level: 80 },
        { icon: 'fab fa-js', name: 'JavaScript', level: 90 },
        { icon: 'fab fa-html5', name: 'HTML5', level: 95 },
        { icon: 'fab fa-css3', name: 'CSS3', level: 95 },
        { icon: 'fas fa-database', name: 'Database', level: 75 },
        { icon: 'fas fa-server', name: 'Networking', level: 80 },
        { icon: 'fas fa-tools', name: 'IT Support', level: 85 }
    ];
    
    const wheel = document.querySelector('.skill-wheel');
    if (!wheel) return;
    
    const radius = 150;
    const centerX = 200;
    const centerY = 200;
    
    // Create skill items
    skills.forEach((skill, index) => {
        const angle = (index / skills.length) * 2 * Math.PI;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.style.left = `${x - 35}px`;
        skillItem.style.top = `${y - 35}px`;
        skillItem.innerHTML = `
            <i class="${skill.icon}"></i>
            <span>${skill.name}</span>
        `;
        
        // Add hover effect
        skillItem.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2)';
            this.style.zIndex = '10';
        });
        
        skillItem.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
        
        wheel.appendChild(skillItem);
    });
    
    // Adjust wheel for mobile
    function adjustWheel() {
        const container = document.querySelector('.skill-wheel-container');
        if (!container) return;
        
        if (window.innerWidth <= 768) {
            const mobileRadius = 100;
            const mobileCenterX = 125;
            const mobileCenterY = 125;
            
            document.querySelectorAll('.skill-item').forEach((item, index) => {
                const angle = (index / skills.length) * 2 * Math.PI;
                const x = mobileCenterX + mobileRadius * Math.cos(angle);
                const y = mobileCenterY + mobileRadius * Math.sin(angle);
                
                item.style.left = `${x - 25}px`;
                item.style.top = `${y - 25}px`;
                item.style.width = '50px';
                item.style.height = '50px';
                
                const icon = item.querySelector('i');
                if (icon) icon.style.fontSize = '16px';
                
                const span = item.querySelector('span');
                if (span) span.style.fontSize = '10px';
            });
            
            container.style.width = '250px';
            container.style.height = '250px';
        } else {
            document.querySelectorAll('.skill-item').forEach((item, index) => {
                const angle = (index / skills.length) * 2 * Math.PI;
                const x = centerX + radius * Math.cos(angle);
                const y = centerY + radius * Math.sin(angle);
                
                item.style.left = `${x - 35}px`;
                item.style.top = `${y - 35}px`;
                item.style.width = '70px';
                item.style.height = '70px';
                
                const icon = item.querySelector('i');
                if (icon) icon.style.fontSize = '20px';
                
                const span = item.querySelector('span');
                if (span) span.style.fontSize = '12px';
            });
            
            container.style.width = '400px';
            container.style.height = '400px';
        }
    }
    
    adjustWheel();
    window.addEventListener('resize', adjustWheel);
}

// Particles Background
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 60, density: { enable: true, value_area: 800 } },
                color: { value: '#F59E0B' },
                shape: { type: 'circle' },
                opacity: { value: 0.3, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#1E293B',
                    opacity: 0.2,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: true,
                    straight: false,
                    out_mode: 'out'
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' }
                }
            },
            retina_detect: true
        });
    }
}

// Animations
function initAnimations() {
    // Add animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1 });
    
    // Observe elements with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
    
    // Add ripple effect to buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
            const btn = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
            createRipple(btn, e);
        }
    });
}

// Counter Animation
function initCounter() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 1500;
                const increment = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Contact Form
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            if (!name || !email || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // Simulate sending
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you! I will get back to you soon.');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }
}

// Back to Top
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Mobile Menu
function initMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                const mobileMenu = document.querySelector('.mobile-menu');
                if (mobileMenu && window.innerWidth <= 768) {
                    mobileMenu.classList.remove('active');
                    navLinks.style.display = 'none';
                }
            });
        });
    }
}

// Ripple Effect Function
function createRipple(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Easter Egg: Type "malawi"
let typedKeys = '';
document.addEventListener('keydown', function(e) {
    typedKeys += e.key.toLowerCase();
    if (typedKeys.length > 6) typedKeys = typedKeys.slice(-6);
    
    if (typedKeys.includes('malawi')) {
        document.body.style.animation = 'pulse 0.5s ease 3';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1500);
        typedKeys = '';
    }
});