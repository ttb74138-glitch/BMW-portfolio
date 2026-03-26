/**
 * BMW Portfolio - Premium Interactivity Script
 * Includes custom cursor, scroll reveals, and component logic.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Custom Cursor Logic
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        // Move cursor
        cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
        
        // Move follower with slight delay (simulated via CSS transition)
        follower.style.left = `${e.clientX - 20}px`;
        follower.style.top = `${e.clientY - 20}px`;
    });

    // Cursor hover effects on interactive elements
    const links = document.querySelectorAll('a, button, .accordion-item');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform += ' scale(2.5)';
            cursor.style.background = 'rgba(255,255,255,0.1)';
            follower.style.transform = 'scale(0.5)';
        });
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = cursor.style.transform.replace(' scale(2.5)', '');
            cursor.style.background = 'transparent';
            follower.style.transform = 'scale(1)';
        });
    });

    // 2. Navigation Scroll Effect
    const nav = document.getElementById('main-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        // Active link tracking
        updateActiveLink();
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Optional: only animate once
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-bottom');
    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Accordion Logic
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            accordionItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 5. Smooth Scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Header offset
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Form Submission (Simulated)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Yuborilmoqda...';
            btn.disabled = true;
            
            setTimeout(() => {
                alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // 7. Parallax Effect for Hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroImg = document.querySelector('.hero-bg img');
        if (heroImg) {
            heroImg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });

    // 8. Gallery Filter (Simulated)
    const galleryItems = document.querySelectorAll('.gallery-item');
    // For demonstration, let's just add a click effect to gallery items
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            item.style.borderColor = 'var(--primary-blue)';
            setTimeout(() => {
                item.style.borderColor = 'var(--glass-border)';
            }, 500);
        });
    });

    // 9. Progress Bar Activation on Scroll
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.fill');
                fills.forEach(fill => {
                    // Logic to trigger the width animation
                    const targetWidth = fill.style.width;
                    fill.style.width = '0';
                    setTimeout(() => {
                        fill.style.width = targetWidth;
                    }, 100);
                });
            }
        });
    }, { threshold: 0.5 });

    const engineeringSection = document.getElementById('engineering');
    if (engineeringSection) progressObserver.observe(engineeringSection);

    console.log("BMW Portfolio - Advanced Interactivity Initialized");
});
