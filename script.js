// ============================================
// NOIR CAFÉ - Main JavaScript
// ============================================

(function () {
    'use strict';

    // --- Immediately hide preloader after short delay ---
    const preloader = document.getElementById('preloader');
    function hidePreloader() {
        if (preloader) {
            preloader.classList.add('hidden');
        }
    }
    // Hide preloader quickly
    if (document.readyState === 'complete') {
        setTimeout(hidePreloader, 800);
    } else {
        window.addEventListener('load', function () {
            setTimeout(hidePreloader, 800);
        });
    }
    // Fallback: always hide after 2s
    setTimeout(hidePreloader, 2000);

    // --- Wait for DOM ---
    function init() {
        // --- Cursor Glow ---
        const cursorGlow = document.getElementById('cursorGlow');
        if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
            document.addEventListener('mousemove', function (e) {
                cursorGlow.style.left = e.clientX + 'px';
                cursorGlow.style.top = e.clientY + 'px';
            });
        }

        // --- Navbar Scroll ---
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section, .hero');

        function handleScroll() {
            var scrollY = window.scrollY;

            if (navbar) {
                if (scrollY > 80) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }

            if (backToTop) {
                if (scrollY > 500) {
                    backToTop.classList.add('visible');
                } else {
                    backToTop.classList.remove('visible');
                }
            }

            // Active nav link
            var current = '';
            sections.forEach(function (section) {
                var sectionTop = section.offsetTop - 200;
                if (scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(function (link) {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        // Back to top click
        if (backToTop) {
            backToTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // --- Mobile Menu ---
        var hamburger = document.getElementById('hamburger');
        var navMenu = document.getElementById('navMenu');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function () {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            });

            navLinks.forEach(function (link) {
                link.addEventListener('click', function () {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
        }

        // --- Hero Parallax ---
        var heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            window.addEventListener('scroll', function () {
                var scrollY = window.scrollY;
                heroBg.style.transform = 'translateY(' + (scrollY * 0.4) + 'px)';
            });
        }

        // --- Hero Particles ---
        var heroParticles = document.getElementById('heroParticles');
        if (heroParticles) {
            for (var i = 0; i < 30; i++) {
                var particle = document.createElement('div');
                particle.classList.add('particle');
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = 60 + Math.random() * 40 + '%';
                var size = 2 + Math.random() * 4 + 'px';
                particle.style.width = size;
                particle.style.height = size;
                particle.style.animationDuration = 4 + Math.random() * 6 + 's';
                particle.style.animationDelay = Math.random() * 5 + 's';
                heroParticles.appendChild(particle);
            }
        }

        // --- Hero Text Reveal - reveal immediately ---
        var revealTexts = document.querySelectorAll('.reveal-text');
        function revealHeroText() {
            revealTexts.forEach(function (el) {
                var delay = parseInt(el.getAttribute('data-delay')) || 0;
                setTimeout(function () {
                    el.classList.add('revealed');
                }, delay);
            });
        }
        // Start reveal after a very short delay
        setTimeout(revealHeroText, 300);

        // --- Scroll Reveal (Intersection Observer) ---
        var scrollRevealElements = document.querySelectorAll('.scroll-reveal');

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.05
            });

            scrollRevealElements.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            // Fallback: show all elements
            scrollRevealElements.forEach(function (el) {
                el.classList.add('revealed');
            });
        }

        // --- Counter Animation ---
        var statNumbers = document.querySelectorAll('.stat-number, .badge-number');

        function animateCounter(el, target) {
            var duration = 2000;
            var startTime = performance.now();

            function update(currentTime) {
                var elapsed = currentTime - startTime;
                var progress = Math.min(elapsed / duration, 1);
                var eased = 1 - Math.pow(1 - progress, 3);
                var current = Math.floor(target * eased);

                if (target >= 1000) {
                    el.textContent = current.toLocaleString('en-US');
                } else {
                    el.textContent = current;
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
        }

        if ('IntersectionObserver' in window) {
            var counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var el = entry.target;
                        var target = parseInt(el.getAttribute('data-target'));
                        if (target) {
                            animateCounter(el, target);
                        }
                        counterObserver.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            statNumbers.forEach(function (el) {
                counterObserver.observe(el);
            });
        }

        // --- Menu Filter ---
        var filterBtns = document.querySelectorAll('.filter-btn');
        var menuCards = document.querySelectorAll('.menu-card');

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                var filter = btn.getAttribute('data-filter');

                menuCards.forEach(function (card) {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.classList.remove('hidden');
                        card.style.animation = 'fadeInUp 0.5s ease forwards';
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });

        // --- Gallery Lightbox ---
        var galleryItems = document.querySelectorAll('.gallery-item');
        var lightbox = document.getElementById('lightbox');
        var lightboxImg = document.getElementById('lightboxImg');
        var lightboxClose = document.getElementById('lightboxClose');
        var lightboxPrev = document.getElementById('lightboxPrev');
        var lightboxNext = document.getElementById('lightboxNext');
        var currentGalleryIndex = 0;
        var galleryImages = [];

        galleryItems.forEach(function (item, index) {
            var img = item.querySelector('img');
            if (img) {
                galleryImages.push(img.src);
                item.addEventListener('click', function () {
                    currentGalleryIndex = index;
                    openLightbox(img.src);
                });
            }
        });

        function openLightbox(src) {
            if (lightboxImg && lightbox) {
                lightboxImg.src = src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }

        function closeLightbox() {
            if (lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        }

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        if (lightbox) {
            lightbox.addEventListener('click', function (e) {
                if (e.target === lightbox) closeLightbox();
            });
        }

        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', function (e) {
                e.stopPropagation();
                currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
                if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
            });
        }

        if (lightboxNext) {
            lightboxNext.addEventListener('click', function (e) {
                e.stopPropagation();
                currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
                if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
            });
        }

        document.addEventListener('keydown', function (e) {
            if (!lightbox || !lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') {
                currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
                if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
            }
            if (e.key === 'ArrowRight') {
                currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
                if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
            }
        });

        // --- Testimonials Slider ---
        var sliderTrack = document.getElementById('sliderTrack');
        var sliderDots = document.getElementById('sliderDots');
        var testimonialCards = document.querySelectorAll('.testimonial-card');
        var currentSlide = 0;
        var totalSlides = testimonialCards.length;
        var slideInterval;

        if (sliderDots && sliderTrack && totalSlides > 0) {
            // Create dots
            for (var d = 0; d < totalSlides; d++) {
                var dot = document.createElement('button');
                dot.classList.add('slider-dot');
                if (d === 0) dot.classList.add('active');
                dot.setAttribute('aria-label', 'Slide ' + (d + 1));
                dot.setAttribute('data-index', d);
                dot.addEventListener('click', function () {
                    goToSlide(parseInt(this.getAttribute('data-index')));
                });
                sliderDots.appendChild(dot);
            }

            function goToSlide(index) {
                currentSlide = index;
                sliderTrack.style.transform = 'translateX(' + (currentSlide * 100) + '%)';

                var dots = document.querySelectorAll('.slider-dot');
                dots.forEach(function (dt, i) {
                    dt.classList.toggle('active', i === currentSlide);
                });
            }

            function nextSlide() {
                goToSlide((currentSlide + 1) % totalSlides);
            }

            function startAutoSlide() {
                slideInterval = setInterval(nextSlide, 5000);
            }

            function stopAutoSlide() {
                clearInterval(slideInterval);
            }

            startAutoSlide();

            var sliderContainer = document.querySelector('.testimonials-slider');
            if (sliderContainer) {
                sliderContainer.addEventListener('mouseenter', stopAutoSlide);
                sliderContainer.addEventListener('mouseleave', startAutoSlide);
            }

            // Touch swipe
            var touchStartX = 0;
            sliderTrack.addEventListener('touchstart', function (e) {
                touchStartX = e.changedTouches[0].screenX;
                stopAutoSlide();
            }, { passive: true });

            sliderTrack.addEventListener('touchend', function (e) {
                var touchEndX = e.changedTouches[0].screenX;
                var diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
                    } else {
                        goToSlide((currentSlide + 1) % totalSlides);
                    }
                }
                startAutoSlide();
            }, { passive: true });
        }

        // --- Contact Form ---
        function setupContactForm() {
            var contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function (e) {
                    e.preventDefault();
                    contactForm.innerHTML = '<div class="form-success show"><div class="success-icon">✅</div><h3>تم إرسال رسالتك بنجاح!</h3><p>سنتواصل معك في أقرب وقت ممكن. شكراً لتواصلك معنا.</p></div>';
                });
            }
        }
        setupContactForm();

        // --- Newsletter Form ---
        var newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function (e) {
                e.preventDefault();
                var input = newsletterForm.querySelector('input');
                var btn = newsletterForm.querySelector('button');
                if (btn && input) {
                    var originalText = btn.textContent;
                    btn.textContent = 'تم الاشتراك! ✓';
                    btn.style.background = '#4CAF50';
                    input.value = '';
                    setTimeout(function () {
                        btn.textContent = originalText;
                        btn.style.background = '';
                    }, 3000);
                }
            });
        }

        // --- Smooth Scroll for anchor links ---
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                var targetEl = document.querySelector(this.getAttribute('href'));
                if (targetEl) {
                    var offset = 80;
                    var top = targetEl.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: top, behavior: 'smooth' });
                }
            });
        });
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();