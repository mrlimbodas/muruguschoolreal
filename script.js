document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navbar & Active Link ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const htmlEl = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        htmlEl.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        if (htmlEl.getAttribute('data-theme') === 'dark') {
            htmlEl.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            htmlEl.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    });

    // --- Scroll Animations (Intersection Observer) ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it contains stats, trigger counter animation
                if (entry.target.querySelector('.stat-number') && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    animateCounters(entry.target);
                }
                
                // Optional: Stop observing after reveal
                // observer.unobserve(entry.target);
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Stat Counter Animation ---
    function animateCounters(parent) {
        const counters = parent.querySelectorAll('.stat-number');
        const speed = 200; // lower is slower

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // --- Gallery Lightbox ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // prevent scrolling
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // --- Contact Form Submission (WhatsApp Integration) ---
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Format message for WhatsApp
            const whatsappNumber = '918825439934';
            const whatsappMessage = `*New Inquiry from Website*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone}\n*Message:* ${message}`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');

            // Update button UI
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Redirecting to WhatsApp <i class="fa-brands fa-whatsapp"></i>';
            btn.style.background = '#25D366'; // WhatsApp Green
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // --- Rating System ---
    const ratingItems = document.querySelectorAll('.rating-item');
    const ratingFeedback = document.getElementById('rating-feedback');
    const feedbackMessages = [
        "We're so sorry to hear that. We will try to improve.",
        "Oh no! We'll work harder.",
        "We appreciate the feedback, sorry for the disappointment.",
        "Thanks for the feedback. We'll do better.",
        "Not great, but we'll improve!",
        "It's okay! We hope to make it better.",
        "Good to know! Thanks for visiting.",
        "We're glad you liked it!",
        "Awesome! Thank you so much.",
        "Fantastic! We really appreciate it.",
        "Perfect 10! You're the best!"
    ];

    const emojis = ['😭', '😢', '😞', '🙁', '😐', '🙂', '😊', '😀', '😁', '🥰', '🤩'];

    ratingItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all
            ratingItems.forEach(ri => ri.classList.remove('active'));
            
            // Add active to clicked
            item.classList.add('active');
            
            // Show feedback
            const rating = parseInt(item.getAttribute('data-rating'));
            ratingFeedback.innerHTML = `You rated us ${rating}/10. ${feedbackMessages[rating]}<br><small style="color:var(--text-muted); font-size: 0.9rem;">Submitting via WhatsApp...</small>`;
            ratingFeedback.style.animation = 'none';
            // Trigger reflow
            void ratingFeedback.offsetWidth;
            ratingFeedback.style.animation = 'fadeIn 0.5s ease forwards';

            // Send to WhatsApp
            const whatsappNumber = '918825439934';
            const whatsappMessage = `*New Website Rating Notification*\n\nA visitor just rated the website:\n*Rating:* ${rating}/10 ${emojis[rating]}\n*Automated Response:* ${feedbackMessages[rating]}`;
            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
            }, 1200);
        });
    });
});
