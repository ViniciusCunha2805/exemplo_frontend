// PetShop Amigo Fiel - Script Principal
// Funcionalidades: Navegação suave, menu mobile, validação de formulário e animações

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== MENU MOBILE =====
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            
            // Alternar ícone do botão
            const icon = this.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.className = 'fas fa-bars text-2xl';
            } else {
                icon.className = 'fas fa-times text-2xl';
            }
        });
        
        // Fechar menu ao clicar em um link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuBtn.querySelector('i');
                icon.className = 'fas fa-bars text-2xl';
            });
        });
    }
    
    // ===== NAVEGAÇÃO SUAVE =====
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== HEADER SCROLL EFFECT =====
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Adicionar/remover sombra baseada no scroll
        if (scrollTop > 50) {
            header.classList.add('shadow-xl');
            header.classList.remove('shadow-lg');
        } else {
            header.classList.remove('shadow-xl');
            header.classList.add('shadow-lg');
        }
        
        // Esconder/mostrar header baseado na direção do scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            // Scroll para baixo - esconder header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scroll para cima - mostrar header
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // ===== ANIMAÇÕES NO SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.bg-gradient-to-br, .bg-gradient-to-r');
    animateElements.forEach(el => {
        el.classList.add('opacity-0', 'transform', 'translate-y-8', 'transition-all', 'duration-700');
        observer.observe(el);
    });
    
    // Adicionar CSS para animação
    const style = document.createElement('style');
    style.textContent = `
        .animate-fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // ===== VALIDAÇÃO DO FORMULÁRIO =====
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obter dados do formulário
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value.trim();
            const phone = this.querySelector('input[type="tel"]').value.trim();
            const email = this.querySelector('input[type="email"]').value.trim();
            const message = this.querySelector('textarea').value.trim();
            
            // Validação básica
            if (!name || !phone || !email || !message) {
                showNotification('Por favor, preencha todos os campos!', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Por favor, insira um email válido!', 'error');
                return;
            }
            
            if (!isValidPhone(phone)) {
                showNotification('Por favor, insira um telefone válido!', 'error');
                return;
            }
            
            // Simular envio (em produção, aqui seria uma requisição AJAX)
            showNotification('Mensagem enviada com sucesso! Em breve entraremos em contato.', 'success');
            
            // Limpar formulário
            this.reset();
            
            // Redirecionar para WhatsApp com a mensagem
            const whatsappMessage = `Olá! Meu nome é ${name} e gostaria de mais informações sobre os serviços. Telefone: ${phone}. Email: ${email}. Mensagem: ${message}`;
            const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(whatsappMessage)}`;
            
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
            }, 2000);
        });
    }
    
    // ===== FUNÇÕES AUXILIARES =====
    
    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Validar telefone (formato brasileiro)
    function isValidPhone(phone) {
        const phoneRegex = /^\(?[1-9]{2}\)? ?(?:[2-8]|9[1-9])[0-9]{3}\-?[0-9]{4}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    }
    
    // Mostrar notificação
    function showNotification(message, type = 'info') {
        // Remover notificações existentes
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Criar nova notificação
        const notification = document.createElement('div');
        notification.className = `notification fixed top-24 right-6 z-50 px-6 py-4 rounded-lg shadow-2xl transform transition-all duration-300 translate-x-full`;
        
        // Estilo baseado no tipo
        if (type === 'success') {
            notification.classList.add('bg-green-500', 'text-white');
        } else if (type === 'error') {
            notification.classList.add('bg-red-500', 'text-white');
        } else {
            notification.classList.add('bg-blue-500', 'text-white');
        }
        
        notification.innerHTML = `
            <div class="flex items-center space-x-3">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'} text-xl"></i>
                <span class="font-medium">${message}</span>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Animar entrada
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Auto-remover após 5 segundos
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }
    
    // ===== CONTADOR ANIMADO =====
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }
        
        updateCounter();
    }
    
    // Animar contadores quando visíveis
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent);
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    // Observar elementos de contador
    const counters = document.querySelectorAll('.text-4xl.font-bold');
    counters.forEach(counter => {
        if (counter.textContent.includes('+')) {
            counterObserver.observe(counter);
        }
    });
    
    // ===== LAZY LOADING PARA IMAGENS =====
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // ===== SCROLL TO TOP =====
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollToTopBtn.className = 'fixed bottom-24 right-6 z-40 bg-pink-500 hover:bg-pink-600 text-white w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 opacity-0 pointer-events-none';
    
    document.body.appendChild(scrollToTopBtn);
    
    // Mostrar/ocultar botão baseado no scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            scrollToTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }
    });
    
    // Funcionalidade do botão
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===== PRELOADER =====
    window.addEventListener('load', function() {
        const preloader = document.querySelector('.preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });
    
    // ===== PERFORMANCE OPTIMIZATION =====
    
    // Debounce para eventos de scroll
    function debounce(func, wait) {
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
    
    // Aplicar debounce ao scroll
    const debouncedScrollHandler = debounce(function() {
        // Código de scroll otimizado aqui
    }, 16);
    
    window.addEventListener('scroll', debouncedScrollHandler);
    
    // ===== ACESSIBILIDADE =====
    
    // Navegação por teclado
    document.addEventListener('keydown', function(e) {
        // ESC para fechar menu mobile
        if (e.key === 'Escape' && mobileMenu && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.className = 'fas fa-bars text-2xl';
        }
        
        // Enter para ativar links focados
        if (e.key === 'Enter') {
            const focusedElement = document.activeElement;
            if (focusedElement.tagName === 'A' && focusedElement.href) {
                focusedElement.click();
            }
        }
    });
    
    // Foco visível para navegação por teclado
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.classList.add('ring-2', 'ring-pink-500', 'ring-offset-2');
        });
        
        element.addEventListener('blur', function() {
            this.classList.remove('ring-2', 'ring-pink-500', 'ring-offset-2');
        });
    });
    
    console.log('🚀 PetShop Amigo Fiel - Script carregado com sucesso!');
});

// ===== FUNÇÕES GLOBAIS =====

// Função para abrir WhatsApp com mensagem personalizada
function openWhatsApp(message = 'Olá! Gostaria de mais informações sobre os serviços!') {
    const phone = '5511999999999';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// Função para agendar serviço específico
function agendarServico(servico) {
    const message = `Olá! Gostaria de agendar um(a) ${servico} para meu pet!`;
    openWhatsApp(message);
}

// Função para fazer reserva de hotelaria
function reservarHotelaria() {
    const message = `Olá! Gostaria de fazer uma reserva de hotelaria para meu pet!`;
    openWhatsApp(message);
}

// Função para agendar consulta veterinária
function agendarConsulta() {
    const message = `Olá! Gostaria de agendar uma consulta veterinária para meu pet!`;
    openWhatsApp(message);
}
