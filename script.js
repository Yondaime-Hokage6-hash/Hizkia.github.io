/* ============================================
   CUSTOM JAVASCRIPT - HIZKIA LANY AUD PORTFOLIO
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============ FORM VALIDATION ============
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validasi form
            if (this.checkValidity() === false) {
                e.stopPropagation();
                this.classList.add('was-validated');
            } else {
                // Form valid, tampilkan pesan sukses
                const formData = new FormData(this);
                const name = formData.get('name');
                
                // Tampilkan pesan sukses
                showSuccessMessage(`Terima kasih, ${name}! Pesan Anda telah terkirim. Saya akan menghubungi Anda segera.`);
                
                // Reset form
                this.reset();
                this.classList.remove('was-validated');
                
                // Scroll ke pesan
                formMessage.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // ============ SUCCESS MESSAGE FUNCTION ============
    function showSuccessMessage(message) {
        formMessage.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <i class="bi bi-check-circle-fill me-2"></i>
                <strong>Sukses!</strong> ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;

        // Hilangkan pesan setelah 5 detik
        setTimeout(() => {
            const alert = document.querySelector('.alert');
            if (alert) {
                const bsAlert = new bootstrap.Alert(alert);
                bsAlert.close();
            }
        }, 5000);
    }

    // ============ SMOOTH SCROLLING FOR NAVBAR LINKS ============
    const navLinks = document.querySelectorAll('.navbar-nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Jangan close navbar jika klik di link
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // ============ ACTIVE LINK HIGHLIGHT ============
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ============ SCROLL ANIMATION ============
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Animate cards pada portfolio
    const cards = document.querySelectorAll('.portfolio-card, .skills-card, .info-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // ============ NAVBAR HIDE ON SCROLL ============
    let lastScrollPos = 0;
    const navbar = document.querySelector('.navbar-custom');

    window.addEventListener('scroll', function() {
        const currentScrollPos = window.pageYOffset;

        if (lastScrollPos < currentScrollPos && currentScrollPos > 100) {
            // Scroll down - hide navbar
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up - show navbar
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollPos = currentScrollPos;
    });

    navbar.style.transition = 'transform 0.3s ease';

    // ============ BACK TO TOP BUTTON ============
    const backToTopButton = createBackToTopButton();

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    function createBackToTopButton() {
        const button = document.createElement('button');
        button.innerHTML = '<i class="bi bi-arrow-up"></i>';
        button.className = 'back-to-top';
        button.style.cssText = `
            position: fixed;
            bottom: 2rem;
            right: 2rem;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            z-index: 999;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        `;

        button.addEventListener('mouseover', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 6px 25px rgba(102, 126, 234, 0.4)';
        });

        button.addEventListener('mouseout', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
        });

        document.body.appendChild(button);
        return button;
    }

    // ============ COUNTER ANIMATION FOR SKILLS ============
    let countersAnimated = false;

    window.addEventListener('scroll', function() {
        const skillsSection = document.querySelector('.skills-section');
        if (skillsSection && !countersAnimated) {
            const rect = skillsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                animateProgressBars();
                countersAnimated = true;
            }
        }
    });

    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            
            setTimeout(() => {
                bar.style.transition = 'width 1.5s ease';
                bar.style.width = width;
            }, 100);
        });
    }

    // ============ TOOLTIP INITIALIZATION ============
    // Initialize Bootstrap tooltips if needed
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // ============ LAZY LOAD IMAGES ============
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    // ============ MOBILE MENU CLOSE ON LINK CLICK ============
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    document.querySelectorAll('.navbar-nav a').forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });

    // ============ PRINT WEBSITE INFO ============
    console.log('%cPortfolio - Hizkia Lany Aud', 'color: #667eea; font-size: 24px; font-weight: bold;');
    console.log('%cDibuat dengan HTML5, CSS3, dan Bootstrap 5', 'color: #764ba2; font-size: 14px;');
    console.log('%cEmail: hizkia.lany13@smk.belajar.id', 'color: #06b6d4; font-size: 12px;');

});

// ============ HANDLE MODAL FOR GALLERY ============
document.querySelectorAll('.portfolio-overlay a').forEach(link => {
    link.addEventListener('click', function(e) {
        // Jika file adalah pdf, biarkan default action
        // Jika file adalah video atau image, biarkan default action
        // Semua akan dibuka di tab baru
    });
});
