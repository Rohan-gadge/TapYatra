// TapYatra - Main JavaScript File

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const languageSelect = document.getElementById('language-select');

// Mobile Navigation Toggle
if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Language Switch Functionality
if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
        const selectedLanguage = e.target.value;
        switchLanguage(selectedLanguage);
    });
}

// Language switching function
function switchLanguage(lang) {
    const translations = {
        hi: {
            'Discover Your Divine Journey': 'अपनी दिव्य यात्रा की खोज करें',
            'Your comprehensive digital companion': 'आपका व्यापक डिजिटल साथी',
            'Find Temples, Events, Routes...': 'मंदिर, कार्यक्रम, मार्ग खोजें...',
            'Quick Access': 'त्वरित पहुंच',
            'Nearby Temples': 'नजदीकी मंदिर',
            'Popular Temples': 'लोकप्रिय मंदिर',
            'Upcoming Events': 'आगामी कार्यक्रम',
            'Bhakti Geet': 'भक्ति गीत',
            'Plan a Route': 'मार्ग की योजना बनाएं',
            'Tickets': 'टिकट',
            'Featured Temples': 'विशेष मंदिर',
            'Latest Bhakti Geet': 'नवीनतम भक्ति गीत',
            'Trending Events': 'लोकप्रिय कार्यक्रम'
        }
    };

    if (lang === 'hi' && translations.hi) {
        // Update text content for Hindi
        Object.keys(translations.hi).forEach(key => {
            const elements = document.querySelectorAll(`[data-translate="${key}"]`);
            elements.forEach(element => {
                element.textContent = translations.hi[key];
            });
        });
    } else {
        // Reset to English (default)
        location.reload();
    }
}

// Hero Carousel Functionality
function initHeroCarousel() {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll Animation for Elements
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.fade-in, .scale-in').forEach(el => {
        observer.observe(el);
    });
}

// Search Functionality
function initSearchFunctionality() {
    const searchInputs = document.querySelectorAll('input[type="text"][placeholder*="Search"], input[type="text"][placeholder*="Find"]');
    
    searchInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(input.value);
            }
        });
    });

    const searchButtons = document.querySelectorAll('.search-btn');
    searchButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling || btn.parentElement.querySelector('input');
            if (input) {
                performSearch(input.value);
            }
        });
    });
}

function performSearch(query) {
    if (query.trim()) {
        console.log('Searching for:', query);
        // Here you would implement actual search functionality
        // For now, we'll show a simple alert
        showNotification(`Searching for: ${query}`, 'info');
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);

    // Manual close
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

// Favorite Functionality
function initFavoriteSystem() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = btn.querySelector('i');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                btn.classList.add('favorited');
                showNotification('Added to favorites!', 'success');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.classList.remove('favorited');
                showNotification('Removed from favorites', 'info');
            }
        });
    });
}

// Loading Animation
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading"></div>';
    }
}

function hideLoading(element, originalContent) {
    if (element) {
        element.innerHTML = originalContent;
    }
}

// Form Validation
function validateForm(form) {
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
        } else {
            field.classList.remove('error');
        }
    });

    return isValid;
}

// Email Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone Validation
function validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
    return phoneRegex.test(phone);
}

// Local Storage Utilities
const StorageUtils = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.warn('LocalStorage not available, using memory storage');
            window.tempStorage = window.tempStorage || {};
            window.tempStorage[key] = value;
        }
    },
    
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.warn('LocalStorage not available, using memory storage');
            return window.tempStorage ? window.tempStorage[key] : null;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.warn('LocalStorage not available');
            if (window.tempStorage) {
                delete window.tempStorage[key];
            }
        }
    }
};

// User Preferences
const UserPreferences = {
    save: (preferences) => {
        StorageUtils.set('userPreferences', preferences);
    },
    
    load: () => {
        return StorageUtils.get('userPreferences') || {
            language: 'en',
            theme: 'light',
            notifications: true
        };
    }
};

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = StorageUtils.get('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            StorageUtils.set('theme', newTheme);
        });
    }
}

// Initialize App
function initApp() {
    // Initialize all components
    initHeroCarousel();
    initSmoothScrolling();
    initScrollAnimations();
    initSearchFunctionality();
    initFavoriteSystem();
    initThemeToggle();
    
    // Load user preferences
    const preferences = UserPreferences.load();
    if (preferences.language !== 'en') {
        switchLanguage(preferences.language);
        if (languageSelect) {
            languageSelect.value = preferences.language;
        }
    }
    
    console.log('TapYatra app initialized successfully!');
}

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', initApp);

// Window Load Event
window.addEventListener('load', () => {
    // Hide any loading screens
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        loadingScreen.style.display = 'none';
    }
});

// Scroll Event for Navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Handle Offline/Online Status
window.addEventListener('online', () => {
    showNotification('Connection restored!', 'success');
});

window.addEventListener('offline', () => {
    showNotification('You are offline. Some features may not work.', 'warning');
});

// Export functions for use in other files
window.TapYatra = {
    showNotification,
    StorageUtils,
    UserPreferences,
    validateForm,
    validateEmail,
    validatePhone,
    showLoading,
    hideLoading
};