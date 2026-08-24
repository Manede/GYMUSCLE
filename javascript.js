// ============================================
// MENÚ HAMBURGUESA
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');

    // Cambiar ícono entre hamburguesa y "X"
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('open')) {
        icon.className = 'fas fa-times';
        menuToggle.setAttribute('aria-label', 'Cerrar menú');
    } else {
        icon.className = 'fas fa-bars';
        menuToggle.setAttribute('aria-label', 'Abrir menú');
    }
});

// Cerrar menú al hacer clic en un enlace (para móvil)
document.querySelectorAll('.nav-list a').forEach((link) => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        icon.className = 'fas fa-bars';
        menuToggle.setAttribute('aria-label', 'Abrir menú');
    });
});

// ============================================
// CIERRE AUTOMÁTICO AL REDIMENSIONAR (opcional)
// ============================================
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        icon.className = 'fas fa-bars';
        menuToggle.setAttribute('aria-label', 'Abrir menú');
    }
});

// ============================================
// SCROLL SUAVE PARA TODOS LOS ENLACES (seguridad extra)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        }
    });
});

// ============================================
// VALIDACIÓN SIMPLE DEL FORMULARIO DE CONTACTO
// ============================================
const contactForm = document.querySelector('.contacto-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = contactForm.querySelector('input[type="text"]');
        const email = contactForm.querySelector('input[type="email"]');
        const mensaje = contactForm.querySelector('textarea');

        if (nombre.value.trim() === '' || email.value.trim() === '' || mensaje.value.trim() === '') {
            alert('Por favor, completa todos los campos.');
            return;
        }

        if (!email.value.includes('@') || !email.value.includes('.')) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        alert('✅ ¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
        contactForm.reset();
    });
}

// ============================================
// ANIMACIÓN DE APARICIÓN (opcional - efecto visual)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar a todas las cards
document.querySelectorAll('.clase-card, .entrenador-card, .plan-card').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});


// ============================================
// CARRUSEL DE IMÁGENES
// ============================================
const slides = document.querySelectorAll('.carousel-slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentSlide = 0;
let autoPlayInterval = null;
const AUTO_PLAY_DELAY = 5000; // 5 segundos

// Función para ir a un slide específico
function goToSlide(index) {
    // Validar índice
    if (index < 0) {
        index = slides.length - 1;
    } else if (index >= slides.length) {
        index = 0;
    }

    // Quitar clase active de todos
    slides.forEach((slide) => slide.classList.remove('active'));
    dots.forEach((dot) => dot.classList.remove('active'));

    // Activar el slide actual
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

// Función para siguiente slide
function nextSlide() {
    goToSlide(currentSlide + 1);
}

// Función para anterior slide
function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Iniciar autoplay
function startAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
    autoPlayInterval = setInterval(nextSlide, AUTO_PLAY_DELAY);
}

// Detener autoplay
function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

// ========== EVENTOS ==========

// Click en puntos indicadores
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        stopAutoPlay();
        goToSlide(index);
        startAutoPlay();
    });
});

// Click en flechas
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        prevSlide();
        startAutoPlay();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        nextSlide();
        startAutoPlay();
    });
}

// Pausar autoplay cuando el mouse está sobre el carrusel
const carouselContainer = document.querySelector('.carousel-container');
if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoPlay);
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
}

// Iniciar autoplay al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    startAutoPlay();
});

// ============================================
// (Mantén el resto del código anterior aquí)
// ============================================