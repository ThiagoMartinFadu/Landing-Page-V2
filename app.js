document.addEventListener('DOMContentLoaded', () => {
    // 1. Simulador Interactivo de Preparación
    const stepCards = document.querySelectorAll('.step-card');
    const simIconBg = document.querySelector('.sim-icon-bg');
    const simIcon = document.querySelector('.sim-icon');
    const simText = document.querySelector('.sim-text');
    const simSubtext = document.querySelector('.sim-subtext');
    const progressFill = document.querySelector('.progress-bar-fill');

    // Datos de los pasos - Usando nombres de iconos Lucide
    const stepsData = {
        1: {
            icon: 'coffee',
            text: 'Molienda Fina',
            subtext: 'Agrega 8 gramos de café molido fino en la canasta de filtro. Asegúrate de nivelarlo y compactarlo ligeramente con la parte posterior de la cuchara incluida.',
            progress: '25%',
            pulse: false
        },
        2: {
            icon: 'droplet',
            text: 'Agua Caliente',
            subtext: 'Llena el tanque de agua con agua hirviendo (hasta 70ml). Enrosca firmemente la taza de agua al cuerpo principal de la Minipresso.',
            progress: '50%',
            pulse: false
        },
        3: {
            icon: 'unlock',
            text: 'Desbloquear Pistón',
            subtext: 'Gira el pistón manual hacia la izquierda para liberarlo de su posición de transporte. El pistón saldrá hacia afuera, listo para bombear.',
            progress: '75%',
            pulse: false
        },
        4: {
            icon: 'activity',
            text: '¡Bombea tu Espresso!',
            subtext: 'Coloca la Minipresso sobre tu taza. Comienza a bombear rítmicamente. Después de 6-8 bombeos se establecerá la presión y comenzará a fluir un espresso denso y con abundante crema.',
            progress: '100%',
            pulse: true
        }
    };

    stepCards.forEach(card => {
        card.addEventListener('click', () => {
            const stepId = card.getAttribute('data-step');
            
            // Actualizar clase activa en las tarjetas
            stepCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            // Obtener los datos del paso
            const data = stepsData[stepId];

            // Animación de salida corta en el visualizador
            const display = document.querySelector('.sim-display');
            display.style.opacity = 0;
            display.style.transform = 'translateY(10px)';

            setTimeout(() => {
                // Actualizar contenido
                const iconElem = document.getElementById('sim-lucide-icon');
                if (iconElem) {
                    iconElem.setAttribute('data-lucide', data.icon);
                    // Re-parsear los iconos mediante el motor de Lucide
                    if (window.lucide) {
                        window.lucide.createIcons();
                    }
                }
                simText.textContent = data.text;
                simSubtext.textContent = data.subtext;
                progressFill.style.width = data.progress;

                if (data.pulse) {
                    simIconBg.classList.add('pulsing');
                } else {
                    simIconBg.classList.remove('pulsing');
                }

                // Animación de entrada
                display.style.opacity = 1;
                display.style.transform = 'translateY(0)';
            }, 300);
        });
    });

    // 2. Acordeón de Preguntas Frecuentes (FAQ)
    const faqButtons = document.querySelectorAll('.faq-question-btn');

    faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');

            // Cerrar todas las preguntas primero para comportamiento de acordeón limpio
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            });

            if (!isActive) {
                faqItem.classList.add('active');
                // Establecer la altura máxima al scrollHeight de la respuesta
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    // Abrir la primera pregunta por defecto
    if (faqButtons.length > 0) {
        faqButtons[0].click();
    }

    // 2.5 Lógica del Carrusel de Imágenes
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.carousel-slide'));
    const nextButton = document.querySelector('.next-btn');
    const prevButton = document.querySelector('.prev-btn');
    const dots = Array.from(document.querySelectorAll('.carousel-dot'));

    let currentIndex = 0;

    const updateCarousel = (index) => {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        currentIndex = index;
        const amountToMove = -currentIndex * 100;
        track.style.transform = `translateX(${amountToMove}%)`;
        
        // Actualizar dots activos
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    };

    if (nextButton && prevButton && track) {
        nextButton.addEventListener('click', () => {
            updateCarousel(currentIndex + 1);
        });

        prevButton.addEventListener('click', () => {
            updateCarousel(currentIndex - 1);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                updateCarousel(index);
            });
        });
        
        // Auto-play suave cada 5 segundos
        setInterval(() => {
            updateCarousel(currentIndex + 1);
        }, 5000);
    }

    // 3. Animaciones al hacer Scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealElements = document.querySelectorAll('.feature-card, .use-case-card, .specs-grid, .pricing-card');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        // Inicializar estilos para la animación
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        revealObserver.observe(el);
    });

    // Efecto de scroll en la barra de navegación
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Remover fondo negro de la imagen del producto usando Canvas (omitir para foto real con paisaje)
    if (heroImage && !heroImage.src.includes('hero_real_photo.png')) {
        // Asegurar que se procese cuando la imagen se cargue
        const processImage = () => {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = heroImage.naturalWidth;
                canvas.height = heroImage.naturalHeight;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(heroImage, 0, 0);
                
                const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const data = imgData.data;
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i+1];
                    const b = data[i+2];
                    
                    // Si el píxel es muy negro/oscuro, hacerlo transparente
                    if (r < 18 && g < 18 && b < 18) {
                        data[i+3] = 0; // Alpha a 0
                    }
                }
                ctx.putImageData(imgData, 0, 0);
                heroImage.src = canvas.toDataURL('image/png');
            } catch (e) {
                console.error("Error al remover fondo por canvas: ", e);
            }
        };

        if (heroImage.complete) {
            processImage();
        } else {
            heroImage.addEventListener('load', processImage);
        }
    }

    // 5. Efecto de seguimiento del mouse (Parallax 3D) en la sección Hero
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const { width, height, left, top } = heroSection.getBoundingClientRect();
            // Calcular posición del cursor respecto al centro de la pantalla (-0.5 a 0.5)
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;

            // Movimiento suave y rotación 3D para la cafetera
            if (heroImage) {
                const moveX = x * 15;
                const moveY = y * 15;
                const rotateX = -y * 5;
                const rotateY = x * 5;
                heroImage.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        // Retorno suave a la posición inicial al salir de la sección
        heroSection.addEventListener('mouseleave', () => {
            if (heroImage) {
                heroImage.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0)';
            }
        });
    }
});
