/**
 * Cognifyz Technologies - Interactive Website Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preloader Logic
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
        }, 500);
    });

    // 2. Sticky Navbar & Scroll Progress
    const navbar = document.getElementById('navbar-main');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'shadow');
            scrollToTopBtn.classList.remove('d-none');
        } else {
            navbar.classList.remove('scrolled', 'shadow');
            scrollToTopBtn.classList.add('d-none');
        }
    });

    // Scroll to Top Click
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 3. Task 4: Theme Toggle (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            icon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
            localStorage.setItem('theme', 'light');
        }
    });

    // 4. Task 5: Fetch API Integration
    const apiContent = document.getElementById('api-content');
    const apiLoader = document.getElementById('api-loader');
    const apiError = document.getElementById('api-error');

    async function fetchPosts() {
        if (!apiContent) return; // Exit if not on the projects page
        
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
            if (!response.ok) throw new Error('Network response was not ok');
            
            const posts = await response.json();
            
            // Hide loader and show content
            if (apiLoader) apiLoader.classList.add('d-none');
            apiContent.classList.remove('d-none');

            posts.forEach((post, index) => {
                const card = `
                    <div class="col-md-4" data-aos="fade-up" data-aos-delay="${index * 100}">
                        <div class="api-card card rounded-4 border shadow-sm">
                            <div class="card-body">
                                <span class="badge bg-primary mb-3">Post #${post.id}</span>
                                <h5 class="card-title fw-bold text-truncate">${post.title}</h5>
                                <p class="card-text text-muted">${post.body.substring(0, 100)}...</p>
                                <button class="btn btn-link text-primary p-0 text-decoration-none fw-semibold">
                                    Read More <i class="bi bi-arrow-right ms-1"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                apiContent.innerHTML += card;
            });
        } catch (error) {
            console.error('Fetch Error:', error);
            if (apiLoader) apiLoader.classList.add('d-none');
            if (apiError) apiError.classList.remove('d-none');
        }
    }

    fetchPosts();

    // 5. Task 6: Form Validation
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const message = document.getElementById('message');
            
            let isValid = true;

            // Name validation
            if (name.value.trim() === '') {
                showError(name, 'Name is required');
                isValid = false;
            } else {
                showSuccess(name);
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value.trim())) {
                showError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                showSuccess(email);
            }

            // Phone validation
            const phoneRegex = /^\+?[0-9]{10,15}$/;
            if (!phoneRegex.test(phone.value.trim())) {
                showError(phone, 'Enter a valid phone (10-15 digits)');
                isValid = false;
            } else {
                showSuccess(phone);
            }

            // Message validation
            if (message.value.trim() === '') {
                showError(message, 'Message cannot be empty');
                isValid = false;
            } else {
                showSuccess(message);
            }

            if (isValid) {
                formSuccess.classList.remove('d-none');
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.classList.add('d-none');
                    [name, email, phone, message].forEach(el => el.classList.remove('is-valid'));
                }, 5000);
            }
        });

        // Input event listeners
        [document.getElementById('name'), document.getElementById('email'), document.getElementById('phone'), document.getElementById('message')].forEach(el => {
            if (el) {
                el.addEventListener('input', () => {
                    if (el.classList.contains('is-invalid')) {
                        el.classList.remove('is-invalid');
                    }
                });
            }
        });
    }

    function showError(input, message) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        const feedback = input.nextElementSibling.nextElementSibling;
        if (feedback) feedback.textContent = message;
    }

    function showSuccess(input) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
    }

});
