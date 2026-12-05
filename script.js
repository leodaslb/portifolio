let projectTrigger;

function openModal(modalId, card) {
    const modal = document.getElementById(modalId);
    projectTrigger = card.querySelector('.project-more');
    modal.classList.add('open');
    modal.querySelector('.modal').scrollTop = 0;
    const demo = modal.querySelector('img[data-src]');
    if (demo && !demo.hasAttribute('src')) demo.src = demo.dataset.src;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal-close').focus();
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('open');
    document.body.style.overflow = '';
    projectTrigger?.focus({ preventScroll: true });
}

function closeModalOutside(event, modalId) {
    if (event.target === event.currentTarget) closeModal(modalId);
}

document.addEventListener('keydown', event => {
    const modal = document.querySelector('.modal-overlay.open');
    if (!modal) return;
    if (event.key === 'Escape') closeModal(modal.id);
    if (event.key !== 'Tab') return;
    const controls = modal.querySelectorAll('button, a[href]');
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});
/**
NAVBAR, MENU MOBILE E SCROLL REVEAL
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Menu Mobile ---
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = mobileMenu.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open'); 
            mobileMenu.classList.toggle('open'); 
            
            if (mobileMenu.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // --- Efeito Navbar ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Efeito Scroll Reveal (Ativa as suas classes .reveal e .visible) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // O elemento aparece quando 15% dele estiver na tela
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);


    document.querySelectorAll('.reveal').forEach(element => {
        observer.observe(element);
    });
});