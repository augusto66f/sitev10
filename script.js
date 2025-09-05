// Modern JavaScript for Academia Performance

class AcademiaPerformance {
    constructor() {
        this.isLoaded = false;
        this.observers = {};
        this.whatsappNumber = '5562999887766'; // Número do WhatsApp da academia
        this.animationDelay = 200;
        
        this.init();
    }

    // Inicialização principal
    init() {
        this.setupEventListeners();
        this.initScrollAnimations();
        this.initWhatsAppIntegration();
        this.initSmoothScrolling();
        this.initStatsCounter();
        this.initParallaxEffects();
        this.initTypingEffect();
        
        // Marcar como carregado
        document.addEventListener('DOMContentLoaded', () => {
            this.isLoaded = true;
            this.showLoadingComplete();
        });
    }

    // Event Listeners
    setupEventListeners() {
        // Scroll spy para navegação
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        
        // Resize handler
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        
        // Intersection Observer para animações
        this.setupIntersectionObservers();
        
        // Cliques nos botões de planos
        document.querySelectorAll('.plan-button').forEach(button => {
            button.addEventListener('click', this.handlePlanSelection.bind(this));
        });
        
        // Hover effects nos cards
        this.initCardHoverEffects();
        
        // Keyboard navigation
        this.setupKeyboardNavigation();
    }

    // Configurar Intersection Observers
    setupIntersectionObservers() {
        // Observer para animações de entrada
        this.observers.animation = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observer para contadores
        this.observers.counter = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                    this.observers.counter.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        // Observar elementos
        document.querySelectorAll('[data-aos]').forEach(el => {
            this.observers.animation.observe(el);
        });

        document.querySelectorAll('.stat-number').forEach(el => {
            this.observers.counter.observe(el);
        });
    }

    // Animações de elementos
    animateElement(element) {
        const animationType = element.getAttribute('data-aos') || 'fade-up';
        const delay = parseInt(element.getAttribute('data-delay')) || 0;
        
        setTimeout(() => {
            element.classList.add('animate-in');
            
            switch(animationType) {
                case 'fade-up':
                    element.classList.add('fade-in');
                    break;
                case 'slide-left':
                    element.classList.add('slide-in-left');
                    break;
                case 'slide-right':
                    element.classList.add('slide-in-right');
                    break;
                case 'scale':
                    element.classList.add('scale-in');
                    break;
                default:
                    element.classList.add('fade-in');
            }
        }, delay);
    }

    // Contador animado para estatísticas
    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/[^\d]/g, ''));
        const duration = 2000;
        const start = performance.now();
        
        const updateCounter = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (easeOutCubic)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(target * easeProgress);
            
            // Manter o formato original (+ ou %)
            const originalText = element.textContent;
            if (originalText.includes('+')) {
                element.textContent = current + '+';
            } else if (originalText.includes('%')) {
                element.textContent = current + '%';
            } else {
                element.textContent = current;
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }

    // WhatsApp Integration
    initWhatsAppIntegration() {
        document.querySelectorAll('.whatsapp-button').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.openWhatsApp(button);
            });
        });
    }

    openWhatsApp(button) {
        const planName = button.getAttribute('data-plan') || 'Informações gerais';
        
        let message = '';
        
        if (planName === 'Informações gerais') {
            message = `Olá! Gostaria de mais informações sobre a Academia Performance. 💪`;
        } else {
            message = `Olá! Tenho interesse no ${planName} da Academia Performance. Podem me passar mais detalhes? 💪`;
        }
        
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${this.whatsappNumber}?text=${encodedMessage}`;
        
        // Adicionar efeito de loading
        button.classList.add('loading');
        
        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
            button.classList.remove('loading');
        }, 300);
    }

    // Seleção de planos com feedback visual
    handlePlanSelection(e) {
        const button = e.target.closest('.plan-button');
        const card = button.closest('.plan-card');
        
        // Remover seleção anterior
        document.querySelectorAll('.plan-card').forEach(c => {
            c.classList.remove('selected');
        });
        
        // Adicionar seleção atual
        card.classList.add('selected');
        
        // Efeito de pulso
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }

    // Smooth scrolling para links internos
    initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Contador de estatísticas
    initStatsCounter() {
        // Já implementado no setupIntersectionObservers
    }

    // Efeitos parallax
    initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach(element => {
                const rate = scrolled * -0.5;
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }

    // Efeito de digitação no título
    initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        const text = heroTitle.innerHTML;
        heroTitle.innerHTML = '';
        heroTitle.style.opacity = '1';
        
        let index = 0;
        const typeSpeed = 50;
        
        const typeWriter = () => {
            if (index < text.length) {
                heroTitle.innerHTML += text.charAt(index);
                index++;
                setTimeout(typeWriter, typeSpeed);
            }
        };
        
        // Iniciar após um pequeno delay
        setTimeout(typeWriter, 1000);
    }

    // Efeitos de hover nos cards
    initCardHoverEffects() {
        const cards = document.querySelectorAll('.benefit-card, .plan-card, .testimonial-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createHoverRipple(card);
            });
            
            card.addEventListener('mousemove', (e) => {
                this.updateCardTilt(card, e);
            });
            
            card.addEventListener('mouseleave', () => {
                this.resetCardTilt(card);
            });
        });
    }

    // Efeito ripple no hover
    createHoverRipple(element) {
        const ripple = document.createElement('div');
        ripple.className = 'hover-ripple';
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.transform = 'translate(-50%, -50%) scale(0)';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(99, 102, 241, 0.1)';
        ripple.style.pointerEvents = 'none';
        ripple.style.transition = 'transform 0.6s ease';
        ripple.style.zIndex = '1';
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        requestAnimationFrame(() => {
            ripple.style.transform = 'translate(-50%, -50%) scale(2)';
        });
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // Efeito de inclinação 3D
    updateCardTilt(card, e) {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateX = (mouseY / rect.height) * -10;
        const rotateY = (mouseX / rect.width) * 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    }

    resetCardTilt(card) {
        card.style.transform = '';
    }

    // Navegação por teclado
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // ESC para fechar modais (se houver)
            if (e.key === 'Escape') {
                this.closeModals();
            }
            
            // Navegação por seções com setas
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (e.ctrlKey) {
                    e.preventDefault();
                    this.navigateSections(e.key === 'ArrowDown' ? 'next' : 'prev');
                }
            }
        });
    }

    // Navegação entre seções
    navigateSections(direction) {
        const sections = ['#home', '#beneficios', '#diferenciais', '#planos', '#depoimentos'];
        const currentSection = this.getCurrentSection();
        const currentIndex = sections.indexOf(currentSection);
        
        let targetIndex;
        if (direction === 'next') {
            targetIndex = currentIndex < sections.length - 1 ? currentIndex + 1 : 0;
        } else {
            targetIndex = currentIndex > 0 ? currentIndex - 1 : sections.length - 1;
        }
        
        const targetElement = document.querySelector(sections[targetIndex]);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Identificar seção atual
    getCurrentSection() {
        const sections = document.querySelectorAll('section, header');
        let current = '#home';
        
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100) {
                current = '#' + section.id;
            }
        });
        
        return current;
    }

    // Handler de scroll
    handleScroll() {
        const scrolled = window.pageYOffset;
        
        // Atualizar indicador de scroll
        this.updateScrollIndicator();
        
        // Efeitos de parallax adiciais
        this.updateParallaxElements(scrolled);
        
        // Mostrar/ocultar elementos baseado no scroll
        this.toggleElementsOnScroll(scrolled);
    }

    // Atualizar indicador de scroll
    updateScrollIndicator() {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            const scrolled = window.pageYOffset;
            const opacity = Math.max(0, 1 - (scrolled / 500));
            scrollIndicator.style.opacity = opacity;
        }
    }

    // Elementos parallax adicionais
    updateParallaxElements(scrolled) {
        // Efeito nos números dos benefícios
        document.querySelectorAll('.benefit-number').forEach((el, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Mostrar/ocultar elementos no scroll
    toggleElementsOnScroll(scrolled) {
        // Fade out do hero badge
        const heroBadge = document.querySelector('.hero-badge');
        if (heroBadge) {
            const opacity = Math.max(0, 1 - (scrolled / 300));
            heroBadge.style.opacity = opacity;
        }
    }

    // Handler de resize
    handleResize() {
        // Recalcular animações se necessário
        this.updateViewportDependentStyles();
    }

    updateViewportDependentStyles() {
        // Ajustar elementos baseado no viewport
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    // Fechar modais
    closeModals() {
        // Implementar se houver modais
    }

    // Mostrar carregamento completo
    showLoadingComplete() {
        document.body.classList.add('loaded');
        
        // Animar elementos do hero
        setTimeout(() => {
            document.querySelectorAll('.hero-content > *').forEach((el, index) => {
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }, 500);
    }

    // Utilities
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    // Método público para adicionar novas animações
    addAnimation(element, type = 'fade-in', delay = 0) {
        setTimeout(() => {
            element.classList.add(type);
        }, delay);
    }

    // Método para criar notificações
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
}

// Inicializar a aplicação
const academia = new AcademiaPerformance();

// Exportar para uso global se necessário
window.Academia = academia;

// Adicionar estilos CSS dinâmicos
const dynamicStyles = `
    .hover-ripple {
        animation: ripple 0.6s linear;
    }
    
    @keyframes ripple {
        to {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
    
    .notification {
        font-weight: 500;
        font-size: 0.875rem;
    }
    
    .loaded .hero-content > * {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .plan-card.selected {
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        transform: translateY(-5px);
    }
    
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;

// Adicionar os estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(registration => {
            console.log('SW registered: ', registration);
        })
        .catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
}