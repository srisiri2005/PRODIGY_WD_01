document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // DOM ELEMENTS
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    const navLinksContainer = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');
    const navHoverBg = document.getElementById('navHoverBg');
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileDrawerItems = document.querySelectorAll('.mobile-drawer-item');
    const cards = document.querySelectorAll('.card');
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    // ==========================================================================
    // NAVBAR SCROLL TRANSFORMATION
    // ==========================================================================
    const handleScroll = () => {
        // Toggle Scrolled Navbar
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }

        // Toggle Scroll to Top Button Visibility
        if (scrollToTopBtn) {
            if (window.scrollY > 400) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }
    };

    // Run on initial load and subscribe to scroll events
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ==========================================================================
    // FLOATING HOVER BACKGROUND PILL (DESKTOP NAV)
    // ==========================================================================
    const isHoverCapable = window.matchMedia('(hover: hover)').matches;

    if (isHoverCapable && navHoverBg && navLinksContainer) {
        navItems.forEach(item => {
            item.addEventListener('mouseenter', (e) => {
                // Get sizes and positions relative to the container parent (.nav-links)
                const itemRect = item.getBoundingClientRect();
                const containerRect = navLinksContainer.getBoundingClientRect();
                
                const leftOffset = itemRect.left - containerRect.left;
                const topOffset = itemRect.top - containerRect.top;
                
                // Position and display the hover pill behind the item
                navHoverBg.style.width = `${itemRect.width}px`;
                navHoverBg.style.height = `${itemRect.height}px`;
                navHoverBg.style.transform = `translate3d(${leftOffset}px, ${topOffset}px, 0)`;
                navHoverBg.style.opacity = '1';
            });
        });

        // Hide hover pill when leaving the navigation list area
        navLinksContainer.addEventListener('mouseleave', () => {
            navHoverBg.style.opacity = '0';
            navHoverBg.style.transform = `${navHoverBg.style.transform} scale(0.92)`;
        });
    }

    // ==========================================================================
    // INTERSECTION OBSERVER FOR ACTIVE SECTION HIGHLIGHT
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null, // Viewport
        // Trigger active change when a section takes up a substantial part of center screen
        rootMargin: '-25% 0px -55% 0px', 
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                
                // Update Desktop Navigation
                navItems.forEach(item => {
                    if (item.getAttribute('data-section') === activeId) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });

                // Update Mobile Drawer Links
                mobileDrawerItems.forEach(item => {
                    if (item.getAttribute('data-section') === activeId) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================================================
    // MOBILE DRAWER TOGGLE (HAMBURGER)
    // ==========================================================================
    const toggleMobileMenu = () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
        
        // Disable body scroll when drawer is open
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileDrawerItems.forEach(link => {
        link.addEventListener('click', (e) => {
            // Let the smooth scroll trigger, then close menu
            setTimeout(() => {
                mobileDrawer.classList.remove('open');
                mobileToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }, 300);
        });
    });

    // Handle viewport resize (close drawer if resized to desktop dimensions)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && mobileDrawer.classList.contains('open')) {
            mobileDrawer.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });

    // ==========================================================================
    // INTERACTIVE SPOTLIGHT GLOW FOR CARDS
    // ==========================================================================
    if (isHoverCapable) {
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element
                const y = e.clientY - rect.top;  // y position within the element

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }
    // ==========================================================================
    // BACK TO TOP TRIGGERS & OFFSET SMOOTH SCROLLING (UPGRADES)
    // ==========================================================================
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Intercept clicks on links that point to hash targets on current page
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Dynamic header height deduction so header doesn't cover content headings
                const isMobile = window.innerWidth <= 768;
                const headerHeight = isMobile ? 64 : 68;

                const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                const offsetPosition = elementPosition - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================================================
    // INTERACTIVE HERO BACKGROUND PARTICLE CANVAS (PREMIUM UPGRADE)
    // ==========================================================================
    const canvas = document.getElementById('heroCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.parentElement.offsetWidth;
        let height = canvas.height = canvas.parentElement.offsetHeight;
        let particles = [];
        const maxParticles = window.innerWidth < 768 ? 35 : 80;
        const connectionDistance = 110;
        const mouse = { x: null, y: null, radius: 160 };

        // Resize handler
        window.addEventListener('resize', () => {
            if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.offsetWidth;
                height = canvas.height = canvas.parentElement.offsetHeight;
            }
        });

        // Track mouse movement relative to the hero section container
        const heroSection = document.getElementById('home');
        if (heroSection) {
            heroSection.addEventListener('mousemove', (e) => {
                const rect = heroSection.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            });
            heroSection.addEventListener('mouseleave', () => {
                mouse.x = null;
                mouse.y = null;
            });
        }

        // Particle constructor
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 2 + 1;
                // Assign a color theme (purple or cyan)
                this.colorType = Math.random() > 0.5 ? 'purple' : 'cyan';
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.colorType === 'purple' 
                    ? 'rgba(138, 43, 226, 0.45)' 
                    : 'rgba(0, 242, 254, 0.55)';
                ctx.fill();
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Bounce on boundaries
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
                
                // Draw particle
                this.draw();
            }
        }

        // Generate particle collection
        for (let i = 0; i < maxParticles; i++) {
            particles.push(new Particle());
        }

        // Animation Loop
        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Update each particle
            particles.forEach(p => p.update());

            // Connect close particles with linear gradient threads
            for (let i = 0; i < particles.length; i++) {
                const p1 = particles[i];

                // Connect to mouse cursor
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = p1.x - mouse.x;
                    const dy = p1.y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        const alpha = (1 - dist / mouse.radius) * 0.25;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                        ctx.lineWidth = 1.2;
                        ctx.stroke();
                    }
                }

                // Connect to adjacent particles
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < connectionDistance) {
                        const alpha = (1 - dist / connectionDistance) * 0.15;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        
                        // Create gradient connections based on particle type
                        const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
                        grad.addColorStop(0, p1.colorType === 'purple' ? `rgba(138, 43, 226, ${alpha})` : `rgba(0, 242, 254, ${alpha})`);
                        grad.addColorStop(1, p2.colorType === 'purple' ? `rgba(138, 43, 226, ${alpha})` : `rgba(0, 242, 254, ${alpha})`);
                        
                        ctx.strokeStyle = grad;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animate);
        };

        // Start animation
        animate();
    }
});
