/**
 * Akshat Kumar - Portfolio JavaScript Functionality
 * Core Features: Preloader, Dark/Light Mode, Mobile Menu, Sticky Navigation, Scrollspy,
 * Typewriter Effect, Intersection Scroll Reveals, Stats Counter, Progress Bar Animation, 
 * Form Validation and Success Popup Modal.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Loading Screen (Preloader)
    // ==========================================================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.classList.remove('no-scroll');
        });
        
        // Safety timeout to ensure preloader goes away even if resources load slowly
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.classList.remove('no-scroll');
        }, 3000);
    }
});

// Wait for dynamic components to load before running other setup
document.addEventListener('componentsLoaded', () => {
    
    // ==========================================================================
    // 2. Dark Mode Toggle
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage for saved theme preference, otherwise default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', currentTheme);
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const activeTheme = body.getAttribute('data-theme');
            let newTheme = 'light';
            
            if (activeTheme === 'light') {
                newTheme = 'dark';
            }
            
            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // ==========================================================================
    // 3. Mobile Navigation Menu & Hamburger Toggle
    // ==========================================================================
    const hamburgerToggle = document.getElementById('hamburger-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (hamburgerToggle && navMenu) {
        hamburgerToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.contains('open');
            
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
        
        // Close menu on document click outside menu
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburgerToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
        
        // Close menu when a navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }
    
    function openMobileMenu() {
        navMenu.classList.add('open');
        hamburgerToggle.classList.add('open');
        hamburgerToggle.setAttribute('aria-expanded', 'true');
        body.classList.add('no-scroll');
    }
    
    function closeMobileMenu() {
        navMenu.classList.remove('open');
        hamburgerToggle.classList.remove('open');
        hamburgerToggle.setAttribute('aria-expanded', 'false');
        body.classList.remove('no-scroll');
    }

    // ==========================================================================
    // 4. Sticky Header on Scroll
    // ==========================================================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // ==========================================================================
    // 5. Typing Animation (Typewriter Effect)
    // ==========================================================================
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        const titles = JSON.parse(typewriterElement.getAttribute('data-titles') || '[]');
        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function type() {
            const currentTitle = titles[titleIndex] || '';
            
            if (isDeleting) {
                // Deleting characters
                typewriterElement.textContent = currentTitle.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // Delete faster
            } else {
                // Typing characters
                typewriterElement.textContent = currentTitle.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100; // Normal typing speed
            }
            
            // Handle phase changes
            if (!isDeleting && charIndex === currentTitle.length) {
                // Finished typing word, pause before deleting
                isDeleting = true;
                typingSpeed = 2000; // Pause duration
            } else if (isDeleting && charIndex === 0) {
                // Finished deleting word, move to next word
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                typingSpeed = 500; // Pause before next word
            }
            
            setTimeout(type, typingSpeed);
        }
        
        // Start typing loop
        if (titles.length > 0) {
            setTimeout(type, 1000);
        }
    }

    // ==========================================================================
    // 6. Active Navigation Highlight (Scrollspy)
    // ==========================================================================
    const sections = document.querySelectorAll('#hero, #about, #education, #skill, #experience, #project, #contact');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 150; // offset header height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // ==========================================================================
    // 7. Scroll Reveal & Parallax Animations (Intersection Observer & Scroll Tracker)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '-50px 0px -50px 0px'
    });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Subtle parallax scroll effect for section contents
    let isScrolling = false;
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                const activeReveals = document.querySelectorAll('.scroll-reveal.visible');
                activeReveals.forEach(section => {
                    const rect = section.getBoundingClientRect();
                    const viewportHeight = window.innerHeight;
                    
                    // Calculate relative scroll depth of the section from viewport center
                    const elementCenter = rect.top + rect.height / 2;
                    const viewportCenter = viewportHeight / 2;
                    const distance = elementCenter - viewportCenter;
                    
                    // Apply smooth translation offset (parallax)
                    const container = section.querySelector('.container') || section.querySelector('.hero-content');
                    if (container) {
                        const yTranslation = Math.max(Math.min(distance * 0.04, 30), -30); // content moves slower than scroll, clamped
                        container.style.transform = `translateY(${yTranslation}px)`;
                    }
                });
                isScrolling = false;
            });
            isScrolling = true;
        }
    });

    // ==========================================================================
    // 8. Animated Skill Bars
    // ==========================================================================
    const progressBars = document.querySelectorAll('.progress-bar');
    const skillsSection = document.getElementById('skills');
    
    if (skillsSection && progressBars.length > 0) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        bar.style.width = targetWidth;
                    });
                    // Stop checking once bars have animated
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });
        
        skillsObserver.observe(skillsSection);
    }

    // ==========================================================================
    // 9. Numeric Counter Animations
    // ==========================================================================
    const statNumbers = document.querySelectorAll('.stat-num');
    const aboutSection = document.getElementById('about');
    
    if (aboutSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => {
                        animateCounter(num);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2
        });
        
        statsObserver.observe(aboutSection);
    }
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'), 10) || 0;
        let count = 0;
        const duration = 2000; // 2 seconds animation time
        const stepTime = Math.max(Math.floor(duration / target), 30);
        
        const counterInterval = setInterval(() => {
            count++;
            element.textContent = count;
            
            if (count >= target) {
                element.textContent = target; // Ensure exact final value
                clearInterval(counterInterval);
            }
        }, stepTime);
    }

    // ==========================================================================
    // 10. Contact Form Validation, Submission & Popup Modal
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupCloseBtn = document.getElementById('popup-close-btn');
    
    // Form Inputs
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    
    // Error spans
    const errorName = document.getElementById('error-name');
    const errorEmail = document.getElementById('error-email');
    const errorSubject = document.getElementById('error-subject');
    const errorMessage = document.getElementById('error-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Name validation
            if (!nameInput.value.trim()) {
                showInputError(nameInput, errorName);
                isValid = false;
            } else {
                clearInputError(nameInput, errorName);
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                showInputError(emailInput, errorEmail, 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showInputError(emailInput, errorEmail, 'Please enter a valid email address');
                isValid = false;
            } else {
                clearInputError(emailInput, errorEmail);
            }
            
            // Subject validation
            if (!subjectInput.value.trim()) {
                showInputError(subjectInput, errorSubject);
                isValid = false;
            } else {
                clearInputError(subjectInput, errorSubject);
            }
            
            // Message validation
            if (!messageInput.value.trim()) {
                showInputError(messageInput, errorMessage);
                isValid = false;
            } else {
                clearInputError(messageInput, errorMessage);
            }
            
            // If all checks pass, handle successful submit
            if (isValid) {
                const submitBtn = document.getElementById('submit-btn');
                const originalText = submitBtn.innerHTML;
                
                // Get the access key
                const accessKeyInput = contactForm.querySelector('input[name="access_key"]');
                const accessKey = accessKeyInput ? accessKeyInput.value.trim() : "";
                
                if (accessKey === "" || accessKey === "YOUR_ACCESS_KEY_HERE") {
                    alert("Please register at https://web3forms.com/ to get your free Access Key, and paste it into the hidden input field inside your index.html (around line 324) to start receiving emails.");
                    return;
                }

                // Show sending loading feedback state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Sending...</span>';
                
                // Send request to Web3Forms API
                fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        access_key: accessKey,
                        name: nameInput.value.trim(),
                        email: emailInput.value.trim(),
                        subject: subjectInput.value.trim(),
                        message: messageInput.value.trim()
                    })
                })
                .then(async (response) => {
                    const result = await response.json();
                    if (response.status === 200) {
                        // Show success modal overlay popup
                        if (popupOverlay) {
                            popupOverlay.classList.add('active');
                            body.classList.add('no-scroll');
                        }
                        // Reset form fields
                        contactForm.reset();
                        // Remove success focus states
                        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                            input.classList.remove('success');
                        });
                    } else {
                        alert(result.message || "Failed to send message. Please try again.");
                    }
                })
                .catch(error => {
                    console.error("Error submitting form:", error);
                    alert("An error occurred. Please check your internet connection.");
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                });
            }
        });
        
        // Add real-time typing listeners to clear error outlines
        nameInput.addEventListener('input', () => clearInputError(nameInput, errorName));
        emailInput.addEventListener('input', () => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailInput.value.trim() && emailRegex.test(emailInput.value.trim())) {
                clearInputError(emailInput, errorEmail);
            }
        });
        subjectInput.addEventListener('input', () => clearInputError(subjectInput, errorSubject));
        messageInput.addEventListener('input', () => clearInputError(messageInput, errorMessage));
    }
    
    function showInputError(inputElement, errorSpan, customMessage) {
        inputElement.classList.add('error');
        inputElement.classList.remove('success');
        if (errorSpan) {
            if (customMessage) errorSpan.textContent = customMessage;
            errorSpan.classList.add('visible');
        }
    }
    
    function clearInputError(inputElement, errorSpan) {
        inputElement.classList.remove('error');
        inputElement.classList.add('success');
        if (errorSpan) {
            errorSpan.classList.remove('visible');
        }
    }
    
    // Popup Close Handlers
    if (popupCloseBtn && popupOverlay) {
        popupCloseBtn.addEventListener('click', () => {
            popupOverlay.classList.remove('active');
            body.classList.remove('no-scroll');
        });
        
        // Close modal when clicking dark overlay background
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) {
                popupOverlay.classList.remove('active');
                body.classList.remove('no-scroll');
            }
        });
    }

    // ==========================================================================
    // 11. Back To Top Button
    // ==========================================================================
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // 12. Resume Download
    // ==========================================================================
    // Handled natively by browser using HTML5 'download' attribute

    // Add scroll reveal classes to timeline components (left/right stagger)
    const timelines = document.querySelectorAll('.timeline-item');
    timelines.forEach((timeline, index) => {
        if (index % 2 === 0) {
            timeline.classList.add('reveal-left');
        } else {
            timeline.classList.add('reveal-right');
        }
    });

    // ==========================================================================
    // 13. Tabbed Layout Switching (Experience, Contact)
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            if (targetTab === 'contact') {
                // Scroll to contact section instead of hiding experience content
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }
                return;
            }
            
            // Deactivate all buttons & panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Activate current button & pane
            button.classList.add('active');
            const activePane = document.getElementById(targetTab + '-tab') || document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

});
