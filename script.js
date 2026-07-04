/* ============================================
   Portfolio Website - Vanilla JavaScript
   All animations & interactivity
   ============================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ===== 1. PRELOADER ===== */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 600);
    });

    /* ===== 2. NAVBAR SCROLL EFFECT ===== */
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add/remove scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    /* ===== 3. MOBILE HAMBURGER MENU ===== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ===== 4. ACTIVE LINK HIGHLIGHT ON SCROLL ===== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightActiveLink() {
        let scrollPos = window.pageYOffset + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink);

    /* ===== 5. TYPED TEXT EFFECT ===== */
    const typedText = document.getElementById('typedText');
    if (typedText) {
        const words = ['Web Developer', 'UI/UX Designer', 'Freelancer', 'Problem Solver'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                // Delete characters
                typedText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                // Type characters
                typedText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            // If word is complete, pause then start deleting
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 1500; // Pause at full word
            }

            // If word is fully deleted, move to next word
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500; // Pause before typing next word
            }

            setTimeout(typeEffect, typeSpeed);
        }

        typeEffect();
    }

    /* ===== 6. SKILL BAR ANIMATION ON SCROLL ===== */
    const skillFills = document.querySelectorAll('.skill-fill');
    let skillAnimated = false;

    function animateSkillBars() {
        if (skillAnimated) return;

        skillFills.forEach(fill => {
            const width = fill.getAttribute('data-width');
            if (width) {
                fill.style.width = width;
            }
        });

        skillAnimated = true;
    }

    /* ===== 7. TESTIMONIAL SLIDER ===== */
    const sliderBtns = document.querySelectorAll('.slider-btn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    if (sliderBtns.length && testimonialCards.length) {
        function showTestimonial(index) {
            testimonialCards.forEach((card, i) => {
                card.classList.remove('active');
                sliderBtns[i].classList.remove('active');
            });
            testimonialCards[index].classList.add('active');
            sliderBtns[index].classList.add('active');
        }

        sliderBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.getAttribute('data-index'));
                showTestimonial(index);
                // Reset auto-slide timer on manual click
                clearInterval(testimonialInterval);
                testimonialInterval = setInterval(autoSlide, 5000);
            });
        });

        // Auto slide
        let currentTestimonial = 0;
        function autoSlide() {
            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        }

        let testimonialInterval = setInterval(autoSlide, 5000);
    }

    /* ===== 8. SCROLL TO TOP ===== */
    const scrollTopBtn = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ===== 9. SCROLL REVEAL / INTERSECTION OBSERVER ===== */
    const animateElements = document.querySelectorAll(
        '.fade-in, .slide-left, .slide-right, .slide-up, .scale-in, .fade-up'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;

                // If it's a skill-fill parent, trigger skill bar animation
                if (el.closest('.skills-grid') && el.classList.contains('scale-in')) {
                    animateSkillBars();
                }

                // Re-trigger animation by resetting and re-adding the class
                const computedStyle = window.getComputedStyle(el);
                const animName = computedStyle.animationName;

                // Remove the animation class briefly to re-trigger
                const classes = ['fade-in', 'slide-left', 'slide-right', 'slide-up', 'scale-in', 'fade-up'];
                classes.forEach(cls => el.classList.remove(cls));

                // Force reflow
                void el.offsetWidth;

                // Re-add the original class that was present
                // We need to figure out which class it had originally
                // We'll use a data attribute to store the original class
                const originalClass = el.getAttribute('data-anim');
                if (originalClass) {
                    el.classList.add(originalClass);
                } else {
                    // Fallback: just add fade-in
                    el.classList.add('fade-in');
                }

                // Unobserve after animating
                observer.unobserve(el);
            }
        });
    }, observerOptions);

    // Store original animation class and observe each element
    animateElements.forEach(el => {
        const classes = ['fade-in', 'slide-left', 'slide-right', 'slide-up', 'scale-in', 'fade-up'];
        let foundClass = null;
        classes.forEach(cls => {
            if (el.classList.contains(cls)) {
                foundClass = cls;
            }
        });
        if (foundClass) {
            el.setAttribute('data-anim', foundClass);
            // Remove the class so observer can re-add it
            // But we need the initial animation to happen, so we keep it for initial load
            // Observer will handle re-triggering on scroll
            observer.observe(el);
        }
    });

    // Initially trigger skill bars if skills section is visible on load
    setTimeout(() => {
        const skillsSection = document.querySelector('.skills');
        if (skillsSection) {
            const rect = skillsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                animateSkillBars();
            }
        }
    }, 800);

    /* ===== 10. CONTACT FORM HANDLING ===== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            // Simple validation
            if (!name || !email || !subject || !message) {
                showFormMessage('Please fill in all fields.', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showFormMessage('Please enter a valid email address.', 'error');
                return;
            }

            // Simulate sending
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            setTimeout(() => {
                showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showFormMessage(msg, type) {
        // Remove any existing message
        const existingMsg = contactForm.querySelector('.form-message');
        if (existingMsg) {
            existingMsg.remove();
        }

        const messageEl = document.createElement('div');
        messageEl.className = `form-message ${type}`;
        messageEl.textContent = msg;

        // Style the message
        messageEl.style.padding = '12px 20px';
        messageEl.style.borderRadius = '10px';
        messageEl.style.fontSize = '0.95rem';
        messageEl.style.fontWeight = '500';
        messageEl.style.marginTop = '10px';
        messageEl.style.transition = 'all 0.3s ease';

        if (type === 'success') {
            messageEl.style.background = 'rgba(16, 185, 129, 0.15)';
            messageEl.style.color = '#10b981';
            messageEl.style.border = '1px solid rgba(16, 185, 129, 0.3)';
        } else {
            messageEl.style.background = 'rgba(239, 68, 68, 0.15)';
            messageEl.style.color = '#ef4444';
            messageEl.style.border = '1px solid rgba(239, 68, 68, 0.3)';
        }

        contactForm.appendChild(messageEl);

        // Auto remove after 4 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 4000);
    }

    /* ===== 11. PARALLAX EFFECT ON HERO (optional) ===== */
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            const heroBg = heroSection.querySelector('.hero-img-bg');
            if (heroBg) {
                heroBg.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
            }
        });
    }

    /* ===== 12. SMOOTH REVEAL ON PAGE LOAD ===== */
    // Ensure elements with fade-in in hero are visible immediately
    const heroElements = document.querySelectorAll('.hero .fade-in');
    heroElements.forEach(el => {
        // They already have the fade-in animation class from CSS
        // which will animate them on page load
    });

    console.log('%c Portfolio Website %c Loaded Successfully! ',
        'background:#3b82f6; color:#fff; padding:4px 8px; border-radius:4px 0 0 4px; font-weight:600;',
        'background:#0f172a; color:#e2e8f0; padding:4px 8px; border-radius:0 4px 4px 0;'
    );

}); // End DOMContentLoaded