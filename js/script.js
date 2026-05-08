/**
 * Cognifyz Technologies - Premium Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Preloader Logic
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) preloader.classList.add('fade-out');
        }, 500);
    });

    // 2. Sticky Navbar & Scroll to Top
    const navbar = document.getElementById('navbar-main');
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled', 'shadow');
            if (scrollToTopBtn) scrollToTopBtn.classList.remove('d-none');
        } else {
            navbar.classList.remove('scrolled', 'shadow');
            if (scrollToTopBtn) scrollToTopBtn.classList.add('d-none');
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 3. Theme Toggle (Dark/Light Mode)
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        
        if (localStorage.getItem('theme') === 'dark') {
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
    }

    // 4. Fetch API Integration
    const apiContent = document.getElementById('api-content');
    const apiLoader = document.getElementById('api-loader');
    const apiError = document.getElementById('api-error');

    async function fetchPosts() {
        if (!apiContent) return;
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
            if (!response.ok) throw new Error();
            const posts = await response.json();
            
            if (apiLoader) apiLoader.classList.add('d-none');
            apiContent.classList.remove('d-none');

            posts.forEach((post, index) => {
                apiContent.innerHTML += `
                    <div class="col-md-4" data-aos="fade-up" data-aos-delay="${index * 100}">
                        <div class="api-card card rounded-4 border shadow-sm">
                            <div class="card-body">
                                <span class="badge bg-primary mb-3">Post #${post.id}</span>
                                <h5 class="card-title fw-bold text-truncate">${post.title}</h5>
                                <p class="card-text text-muted">${post.body.substring(0, 100)}...</p>
                                <button class="btn btn-link text-primary p-0 text-decoration-none fw-semibold">Read More <i class="bi bi-arrow-right"></i></button>
                            </div>
                        </div>
                    </div>`;
            });
        } catch (error) {
            if (apiLoader) apiLoader.classList.add('d-none');
            if (apiError) apiError.classList.remove('d-none');
        }
    }
    fetchPosts();

    // 5. Form Validation
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            let isValid = true;

            if (!name.value.trim()) { name.classList.add('is-invalid'); isValid = false; }
            else { name.classList.remove('is-invalid'); name.classList.add('is-valid'); }

            if (!email.value.includes('@')) { email.classList.add('is-invalid'); isValid = false; }
            else { email.classList.remove('is-invalid'); email.classList.add('is-valid'); }

            if (!message.value.trim()) { message.classList.add('is-invalid'); isValid = false; }
            else { message.classList.remove('is-invalid'); message.classList.add('is-valid'); }

            if (isValid) {
                formSuccess.classList.remove('d-none');
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.classList.add('d-none');
                    [name, email, message].forEach(el => el.classList.remove('is-valid'));
                }, 5000);
            }
        });

        [document.getElementById('name'), document.getElementById('email'), document.getElementById('message')].forEach(el => {
            el.addEventListener('input', () => el.classList.remove('is-invalid'));
        });
    }
});
