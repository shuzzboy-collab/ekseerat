document.addEventListener('DOMContentLoaded', () => {
    // Level 1000: Particle System
    const particleContainer = document.querySelector('.particles-container');
    const createParticle = () => {
        if (!particleContainer) return;
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 5 + 2;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 10 + 10}s`;
        p.style.opacity = Math.random() * 0.5;
        particleContainer.appendChild(p);
        setTimeout(() => p.remove(), 20000);
    };
    setInterval(createParticle, 500);

    // Magnetic Buttons
    document.querySelectorAll('.btn, .logo, .nav-item, .btn-wa').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.5,
                ease: 'power2.out'
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.3)'
            });
        });
    });

    // Forum Validation & Country Population
    const phoneInput = document.getElementById('phone');
    const countrySelect = document.getElementById('countrySelect');
    const countryCodeSelect = document.getElementById('countryCode');
    const consultationForm = document.getElementById('consultationForm');

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }

    // Populate Countries
    const countries = [
        {name: "Afghanistan", code: "+93"}, {name: "Albania", code: "+355"}, {name: "Algeria", code: "+213"},
        {name: "Andorra", code: "+376"}, {name: "Angola", code: "+244"}, {name: "Argentina", code: "+54"},
        {name: "Australia", code: "+61"}, {name: "Austria", code: "+43"}, {name: "Bahrain", code: "+973"},
        {name: "Bangladesh", code: "+880"}, {name: "Belgium", code: "+32"}, {name: "Brazil", code: "+55"},
        {name: "Canada", code: "+1"}, {name: "China", code: "+86"}, {name: "Egypt", code: "+20"},
        {name: "France", code: "+33"}, {name: "Germany", code: "+49"}, {name: "India", code: "+91"},
        {name: "Indonesia", code: "+62"}, {name: "Iran", code: "+98"}, {name: "Iraq", code: "+964"},
        {name: "Italy", code: "+39"}, {name: "Japan", code: "+81"}, {name: "Jordan", code: "+962"},
        {name: "Kuwait", code: "+965"}, {name: "Lebanon", code: "+961"}, {name: "Malaysia", code: "+60"},
        {name: "Mexico", code: "+52"}, {name: "Netherlands", code: "+31"}, {name: "New Zealand", code: "+64"},
        {name: "Nigeria", code: "+234"}, {name: "Norway", code: "+47"}, {name: "Oman", code: "+968"},
        {name: "Pakistan", code: "+92"}, {name: "Philippines", code: "+63"}, {name: "Portugal", code: "+351"},
        {name: "Qatar", code: "+974"}, {name: "Russia", code: "+7"}, {name: "Saudi Arabia", code: "+966"},
        {name: "Singapore", code: "+65"}, {name: "South Africa", code: "+27"}, {name: "South Korea", code: "+82"},
        {name: "Spain", code: "+34"}, {name: "Sri Lanka", code: "+94"}, {name: "Sweden", code: "+46"},
        {name: "Switzerland", code: "+41"}, {name: "Thailand", code: "+66"}, {name: "Turkey", code: "+90"},
        {name: "UAE", code: "+971"}, {name: "UK", code: "+44"}, {name: "USA", code: "+1"},
        {name: "Vietnam", code: "+84"}
    ];

    if (countrySelect && countryCodeSelect) {
        countries.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.name;
            opt.textContent = c.name;
            countrySelect.appendChild(opt);

            const codeOpt = document.createElement('option');
            codeOpt.value = c.code;
            codeOpt.textContent = `${c.name.substring(0,3).toUpperCase()} (${c.code})`;
            countryCodeSelect.appendChild(codeOpt);
        });
    }

    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                phone: countryCodeSelect.value + phoneInput.value,
                country: countrySelect.value,
                city: document.getElementById('city').value,
                treatment: document.getElementById('treatmentSelect').value,
                description: document.getElementById('description').value
            };
            
            const waMsg = `*New Forum Inquiry*%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Location:* ${formData.city}, ${formData.country}%0A*Treatment:* ${formData.treatment}%0A*Description:* ${formData.description}`;
            window.open(`https://wa.me/923102824190?text=${waMsg}`, '_blank');
        });
    }

    // Search Logic
    const searchForm = document.getElementById('searchForm');
    const searchInput = document.querySelector('.search-input');

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                window.location.href = `search-results.html?query=${encodeURIComponent(query)}`;
            }
        });
    }

    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Custom Cursor
    const cursor = document.querySelector('.custom-cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.querySelectorAll('a, button, .card').forEach(link => {
            link.addEventListener('mouseenter', () => cursor.style.transform = 'scale(4)');
            link.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
        });
    }

    // Hero Animations (Only if on Home Page)
    if (document.querySelector('.hero-title')) {
        const tl = gsap.timeline();
        tl.from('.hero-title', {
            y: 100,
            opacity: 0,
            duration: 1.5,
            ease: 'power4.out'
        })
        .from('.pre-title', {
            x: -50,
            opacity: 0,
            duration: 1
        }, '-=1')
        .from('.hero-p', {
            y: 50,
            opacity: 0,
            duration: 1
        }, '-=0.8')
        .from('.hero-btns', {
            y: 50,
            opacity: 0,
            duration: 1
        }, '-=0.8')
        .from('.digital-agent', {
            scale: 0.8,
            opacity: 0,
            duration: 2,
            ease: 'elastic.out(1, 0.5)'
        }, '-=1.5');
    }

    // Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal, .section-title, .section-p, .benefit-list li, .card, .detail-item');
    revealElements.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
    });

    // Parallax for Background Text
    gsap.to('.philosophy-bg-text', {
        scrollTrigger: {
            trigger: '.philosophy',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
        },
        x: -200,
        ease: 'none'
    });

    // Parallax Effect for Agent
    const agent = document.querySelector('.digital-agent');
    const hero = document.querySelector('.hero');
    
    if (hero && agent) {
        hero.addEventListener('mousemove', (e) => {
            const { width, height } = hero.getBoundingClientRect();
            const xVal = (e.clientX - width / 2) / 25;
            const yVal = (e.clientY - height / 2) / 25;
            
            gsap.to(agent, {
                x: xVal,
                y: yVal,
                rotateY: xVal,
                rotateX: -yVal,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }

    // Nav Background on Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.nav');
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            // Only remove scrolled class if not on a secondary page
            if (!document.body.classList.contains('secondary-page')) {
                nav.classList.remove('scrolled');
            }
        }
    });

    // Handle Active Nav State
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-item').forEach(link => {
        if (link.getAttribute('href') === currentPath.split('/').pop()) {
            link.classList.add('active');
        }
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links .nav-item').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
});
