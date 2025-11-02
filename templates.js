// templates.js
const templates = {
    // Page-specific headers
    headers: {
        'index.html': {},
        'about.html': {},
        'resume.html': {},
        'portfolio.html': {},
        'skills.html': {},
        'contact.html': {}
    }
};

// Function to load templates
function loadTemplates() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const pageInfo = templates.headers[currentPage] || templates.headers['index.html'];
    
    // Load header
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = `

                <div class="nav-container">
                    <!-- Hamburger Menu for Mobile -->
                    <button class="mobile-menu-toggle" id="mobileMenuToggle" aria-label="Toggle navigation menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    
                    <!-- Desktop Navigation -->
                    <div class="desktop-nav">
                        <ul>
                            <li><a href="index.html" ${currentPage === 'index.html' ? 'class="active"' : ''}>Home</a></li>
                            <li><a href="about.html" ${currentPage === 'about.html' ? 'class="active"' : ''}>About Me</a></li>
                            <li><a href="resume.html" ${currentPage === 'resume.html' ? 'class="active"' : ''}>Resume</a></li>
                            <li><a href="portfolio.html" ${currentPage === 'portfolio.html' ? 'class="active"' : ''}>Portfolio</a></li>
                            <li><a href="skills.html" ${currentPage === 'skills.html' ? 'class="active"' : ''}>Skills & Achievements</a></li>
                            <li><a href="contact.html" ${currentPage === 'contact.html' ? 'class="active"' : ''}>Get in Touch</a></li>
                        </ul>
                    </div>
                    
                    <!-- Mobile Navigation -->
                    <div class="mobile-nav" id="mobileNav">
                        <ul>
                            <li><a href="index.html" ${currentPage === 'index.html' ? 'class="active"' : ''}>Home</a></li>
                            <li><a href="about.html" ${currentPage === 'about.html' ? 'class="active"' : ''}>About Me</a></li>
                            <li><a href="resume.html" ${currentPage === 'resume.html' ? 'class="active"' : ''}>Resume</a></li>
                            <li><a href="portfolio.html" ${currentPage === 'portfolio.html' ? 'class="active"' : ''}>Portfolio</a></li>
                            <li><a href="skills.html" ${currentPage === 'skills.html' ? 'class="active"' : ''}>Skills & Achievements</a></li>
                            <li><a href="contact.html" ${currentPage === 'contact.html' ? 'class="active"' : ''}>Get in Touch</a></li>
                        </ul>
                    </div>
                </div>

        `;
        
        // Initialize mobile menu functionality
        initializeMobileMenu();
    }
    
    // Load footer
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        footerContainer.innerHTML = `
            <footer>
                <p>&copy; 2025 Patricia Chin Ling Choo. All rights reserved.</p>
            </footer>
        `;
    }
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenuToggle && mobileNav) {
        // Toggle mobile menu
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mobileNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            
            // Update aria-expanded attribute for accessibility
            const isExpanded = this.classList.contains('active');
            this.setAttribute('aria-expanded', isExpanded);
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.classList.remove('menu-open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = mobileNav.contains(event.target) || mobileMenuToggle.contains(event.target);
            if (!isClickInsideNav && mobileNav.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.classList.remove('menu-open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && mobileNav.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.classList.remove('menu-open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && mobileNav.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
                document.body.classList.remove('menu-open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', loadTemplates);