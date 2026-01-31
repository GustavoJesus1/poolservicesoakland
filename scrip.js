// Oakland Pool Services - Premium JavaScript
// Enhanced functionality for a premium user experience

document.addEventListener('DOMContentLoaded', function() {
    
    // =============================================
    // PRELOADER
    // =============================================
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('fade-out');
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 800);
    });

    // =============================================
    // HEADER SCROLL EFFECT
    // =============================================
    const header = document.getElementById('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // =============================================
    // MOBILE MENU TOGGLE
    // =============================================
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
        
        // Close menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
    }

    // =============================================
    // HERO SLIDER
    // =============================================
    const heroSlides = document.querySelectorAll('.hero-slide');
    const slideIndicators = document.querySelectorAll('.slider-indicator');
    const slidePrev = document.getElementById('slidePrev');
    const slideNext = document.getElementById('slideNext');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 6000; // 6 seconds
    
    function showSlide(index) {
        // Hide all slides
        heroSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Update indicators
        slideIndicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Show current slide
        heroSlides[index].classList.add('active');
        slideIndicators[index].classList.add('active');
        currentSlide = index;
    }
    
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % heroSlides.length;
        showSlide(nextIndex);
    }
    
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
        showSlide(prevIndex);
    }
    
    // Initialize slider
    if (heroSlides.length > 0) {
        // Start autoplay
        function startSlider() {
            slideInterval = setInterval(nextSlide, slideDuration);
        }
        
        function stopSlider() {
            clearInterval(slideInterval);
        }
        
        // Event listeners for controls
        if (slidePrev) {
            slidePrev.addEventListener('click', function() {
                stopSlider();
                prevSlide();
                startSlider();
            });
        }
        
        if (slideNext) {
            slideNext.addEventListener('click', function() {
                stopSlider();
                nextSlide();
                startSlider();
            });
        }
        
        // Event listeners for indicators
        slideIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                stopSlider();
                showSlide(index);
                startSlider();
            });
        });
        
        // Pause on hover
        const heroSlider = document.querySelector('.hero-slider');
        if (heroSlider) {
            heroSlider.addEventListener('mouseenter', stopSlider);
            heroSlider.addEventListener('mouseleave', startSlider);
        }
        
        // Start the slider
        startSlider();
    }

    // =============================================
    // GALLERY FILTER & LIGHTBOX
    // =============================================
    const galleryFilterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryLightbox = document.getElementById('galleryLightbox');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDescription = document.getElementById('lightboxDescription');
    const galleryViewBtns = document.querySelectorAll('.gallery-view-btn');
    
    let currentLightboxIndex = 0;
    let filteredGalleryItems = Array.from(galleryItems);
    
    // Filter gallery items
    if (galleryFilterBtns.length > 0) {
        galleryFilterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Update active filter button
                galleryFilterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // Show/hide gallery items
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
                
                // Update filtered items array for lightbox navigation
                if (filter === 'all') {
                    filteredGalleryItems = Array.from(galleryItems);
                } else {
                    filteredGalleryItems = Array.from(galleryItems).filter(item => 
                        item.getAttribute('data-category') === filter
                    );
                }
            });
        });
    }
    
    // Lightbox functionality
    function openLightbox(index) {
        const item = filteredGalleryItems[index];
        const imgSrc = item.querySelector('img').getAttribute('src');
        const title = item.querySelector('.gallery-title').textContent;
        const description = item.querySelector('.gallery-description').textContent;
        
        lightboxImage.setAttribute('src', imgSrc);
        lightboxImage.setAttribute('alt', title);
        lightboxTitle.textContent = title;
        lightboxDescription.textContent = description;
        
        galleryLightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        currentLightboxIndex = index;
    }
    
    function closeLightbox() {
        galleryLightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    function nextLightboxImage() {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredGalleryItems.length;
        openLightbox(currentLightboxIndex);
    }
    
    function prevLightboxImage() {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredGalleryItems.length) % filteredGalleryItems.length;
        openLightbox(currentLightboxIndex);
    }
    
    // Event listeners for lightbox
    if (galleryViewBtns.length > 0) {
        galleryViewBtns.forEach((btn, index) => {
            btn.addEventListener('click', function() {
                // Find the index of this item in filteredGalleryItems
                const item = this.closest('.gallery-item');
                const filteredIndex = filteredGalleryItems.indexOf(item);
                if (filteredIndex !== -1) {
                    openLightbox(filteredIndex);
                }
            });
        });
    }
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', prevLightboxImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', nextLightboxImage);
    }
    
    // Close lightbox on ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && galleryLightbox.classList.contains('active')) {
            closeLightbox();
        }
        
        // Navigate lightbox with arrow keys
        if (galleryLightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                prevLightboxImage();
            }
            if (e.key === 'ArrowRight') {
                nextLightboxImage();
            }
        }
    });
    
    // Close lightbox when clicking outside the image
    galleryLightbox.addEventListener('click', function(e) {
        if (e.target === galleryLightbox) {
            closeLightbox();
        }
    });

    // =============================================
    // TESTIMONIALS SLIDER
    // =============================================
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const testimonialIndicators = document.querySelectorAll('.testimonial-indicator');
    const testimonialPrev = document.getElementById('testimonialPrev');
    const testimonialNext = document.getElementById('testimonialNext');
    let currentTestimonial = 0;
    let testimonialInterval;
    
    function showTestimonial(index) {
        // Hide all testimonial slides
        testimonialSlides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Update indicators
        testimonialIndicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Show current testimonial
        testimonialSlides[index].classList.add('active');
        testimonialIndicators[index].classList.add('active');
        currentTestimonial = index;
    }
    
    function nextTestimonial() {
        let nextIndex = (currentTestimonial + 1) % testimonialSlides.length;
        showTestimonial(nextIndex);
    }
    
    function prevTestimonial() {
        let prevIndex = (currentTestimonial - 1 + testimonialSlides.length) % testimonialSlides.length;
        showTestimonial(prevIndex);
    }
    
    // Initialize testimonial slider
    if (testimonialSlides.length > 0) {
        // Event listeners for controls
        if (testimonialPrev) {
            testimonialPrev.addEventListener('click', function() {
                prevTestimonial();
                resetTestimonialInterval();
            });
        }
        
        if (testimonialNext) {
            testimonialNext.addEventListener('click', function() {
                nextTestimonial();
                resetTestimonialInterval();
            });
        }
        
        // Event listeners for indicators
        testimonialIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                showTestimonial(index);
                resetTestimonialInterval();
            });
        });
        
        // Auto-advance testimonials
        function startTestimonialInterval() {
            testimonialInterval = setInterval(nextTestimonial, 8000);
        }
        
        function resetTestimonialInterval() {
            clearInterval(testimonialInterval);
            startTestimonialInterval();
        }
        
        // Pause on hover
        const testimonialsSection = document.querySelector('.testimonials-section');
        if (testimonialsSection) {
            testimonialsSection.addEventListener('mouseenter', function() {
                clearInterval(testimonialInterval);
            });
            
            testimonialsSection.addEventListener('mouseleave', startTestimonialInterval);
        }
        
        // Start the testimonial slider
        startTestimonialInterval();
    }

    // =============================================
    // CONTACT FORM VALIDATION
    // =============================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Reset previous errors
            const errorElements = document.querySelectorAll('.form-error');
            errorElements.forEach(el => {
                el.style.display = 'none';
                el.textContent = '';
            });
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            
            // Validate name
            if (name === '') {
                document.getElementById('nameError').textContent = 'Please enter your name';
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            } else if (name.length < 2) {
                document.getElementById('nameError').textContent = 'Name must be at least 2 characters';
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                document.getElementById('emailError').textContent = 'Please enter your email address';
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            } else if (!emailRegex.test(email)) {
                document.getElementById('emailError').textContent = 'Please enter a valid email address';
                document.getElementById('emailError').style.display = 'block';
                isValid = false;
            }
            
            // Validate phone (optional but if provided, check format)
            if (phone !== '' && !/^[\d\s\-\+\(\)]{10,}$/.test(phone)) {
                document.getElementById('phoneError').textContent = 'Please enter a valid phone number';
                document.getElementById('phoneError').style.display = 'block';
                isValid = false;
            }
            
            // Validate message
            if (message === '') {
                document.getElementById('messageError').textContent = 'Please enter your message';
                document.getElementById('messageError').style.display = 'block';
                isValid = false;
            } else if (message.length < 10) {
                document.getElementById('messageError').textContent = 'Message must be at least 10 characters';
                document.getElementById('messageError').style.display = 'block';
                isValid = false;
            }
            
            // If form is valid, show success message
            if (isValid) {
                // In a real application, you would send the form data to a server here
                // For demo purposes, we'll just show the success message
                contactForm.style.display = 'none';
                formSuccess.style.display = 'block';
                
                // Reset form after 5 seconds (for demo)
                setTimeout(function() {
                    contactForm.reset();
                    contactForm.style.display = 'block';
                    formSuccess.style.display = 'none';
                }, 5000);
            }
        });
    }

    // =============================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Update active nav link
                const navLinks = document.querySelectorAll('.nav-link');
                navLinks.forEach(link => link.classList.remove('active'));
                this.classList.add('active');
                
                // Scroll to target
                const headerHeight = header.offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =============================================
    // BACK TO TOP BUTTON
    // =============================================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // =============================================
    // UPDATE CURRENT YEAR IN FOOTER
    // =============================================
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }

    // =============================================
    // ACTIVE NAV LINK ON SCROLL
    // =============================================
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + header.offsetHeight + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to corresponding nav link
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);

    // =============================================
    // ANIMATION ON SCROLL ENHANCEMENTS
    // =============================================
    // This is handled by AOS library, but we can add some custom enhancements
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    // Add a class when element is in view for additional effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated-in-view');
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => observer.observe(el));

    // =============================================
    // SERVICE CARDS INTERACTION
    // =============================================
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // =============================================
    // PARALLAX EFFECT FOR HERO SLIDER
    // =============================================
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSlider = document.querySelector('.hero-slider');
        
        if (heroSlider) {
            const rate = scrolled * -0.5;
            heroSlider.style.transform = `translate3d(0px, ${rate}px, 0px)`;
        }
    });

    // =============================================
    // FORM INPUT ENHANCEMENTS
    // =============================================
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');
    
    formInputs.forEach(input => {
        // Add focus class
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        // Remove focus class if empty
        input.addEventListener('blur', function() {
            if (this.value === '') {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on load
        if (input.value !== '') {
            input.parentElement.classList.add('focused');
        }
    });

    // =============================================
    // LAZY LOADING FOR IMAGES
    // =============================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for browsers without IntersectionObserver
        lazyImages.forEach(img => {
            img.src = img.getAttribute('data-src');
            img.classList.add('loaded');
        });
    }

    // =============================================
    // ENHANCED TOUCH SUPPORT FOR MOBILE
    // =============================================
    // Add touch event listeners for better mobile experience
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        
        // Improve touch feedback for buttons
        const interactiveElements = document.querySelectorAll('button, .btn-primary, .btn-secondary, .nav-link, .service-card, .gallery-item');
        
        interactiveElements.forEach(el => {
            el.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            
            el.addEventListener('touchend', function() {
                this.classList.remove('touch-active');
            });
        });
    }

    // =============================================
    // LOADING TRANSITIONS
    // =============================================
    // Add fade-in effect for page content
    setTimeout(function() {
        document.body.classList.add('page-loaded');
    }, 300);
});