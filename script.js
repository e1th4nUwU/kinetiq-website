// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE NAV TOGGLE =====
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== WATCH TIME UPDATE =====
function updateWatchTime() {
    const watchTime = document.querySelector('.watch-time');
    const watchDate = document.querySelector('.watch-date');
    
    if (watchTime && watchDate) {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        
        const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 
                       'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const day = now.getDate();
        const month = months[now.getMonth()];
        
        watchTime.textContent = `${hours}:${minutes}`;
        watchDate.textContent = `${month} ${day}`;
    }
}

updateWatchTime();
setInterval(updateWatchTime, 1000);

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Add animation class to elements
document.querySelectorAll('.problema-card, .feature, .spec-item, .ods-card, .team-card, .golden-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add CSS for animation
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ===== SPEC ITEMS INTERACTION =====
const specItems = document.querySelectorAll('.spec-item');
const displayContent = document.querySelector('.display-content');

const specData = {
    'diseno': { icon: 'fa-palette', metric: 'Elegante', label: 'Diseño Negro' },
    'ergonomia': { icon: 'fa-hand-holding-heart', metric: 'Perfecto', label: 'Ajuste Ergonómico' },
    'materiales': { icon: 'fa-leaf', metric: '100%', label: 'Eco-Friendly' },
    'salud': { icon: 'fa-heartbeat', metric: '145 BPM', label: 'Ritmo Cardíaco' },
    'deporte': { icon: 'fa-swimmer', metric: '1.2', label: 'SWOLF Score' }
};

specItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all
        specItems.forEach(i => i.classList.remove('active'));
        // Add active to clicked
        item.classList.add('active');
        
        // Update display
        const spec = item.dataset.spec;
        if (specData[spec] && displayContent) {
            displayContent.innerHTML = `
                <i class="fas ${specData[spec].icon}"></i>
                <span class="display-metric">${specData[spec].metric}</span>
                <span class="display-label">${specData[spec].label}</span>
            `;
        }
    });
});

// ===== FORM SUBMISSION =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        
        // Show success message
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-check"></i> ¡Mensaje enviado!';
        btn.style.background = '#4CAF50';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);
    });
}

// ===== PARALLAX EFFECT ON HERO =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroVisual && scrolled < window.innerHeight) {
        heroVisual.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// ===== COUNTER ANIMATION =====
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function update() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }
    
    update();
}

// ===== RANDOM ENERGY PARTICLES =====
function createEnergyParticle() {
    const heroParticles = document.querySelector('.hero-particles');
    if (!heroParticles) return;
    
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: var(--primary);
        border-radius: 50%;
        pointer-events: none;
        opacity: 0;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particleFade 3s ease-out forwards;
    `;
    
    heroParticles.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// Add particle animation keyframes
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFade {
        0% {
            opacity: 0;
            transform: scale(0) translateY(0);
        }
        50% {
            opacity: 1;
            transform: scale(1) translateY(-20px);
        }
        100% {
            opacity: 0;
            transform: scale(0.5) translateY(-40px);
        }
    }
`;
document.head.appendChild(particleStyle);

// Create particles periodically
setInterval(createEnergyParticle, 500);

// ===== TYPING EFFECT FOR HERO (Optional enhancement) =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ===== LAZY LOADING IMAGES (if added later) =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active');
            } else {
                navLink.classList.remove('active');
            }
        }
    });
});

// Add active link style
const navStyle = document.createElement('style');
navStyle.textContent = `
    .nav-menu a.active {
        color: var(--primary);
    }
    .nav-menu a.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navStyle);

console.log('🚀 KINETIQ Website Loaded Successfully!');
