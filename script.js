// Golden Honey Co. - Static Website JavaScript

// Product Data
const products = [
    {
        id: "1",
        name: "Wildflower Raw Honey",
        description: "Pure wildflower honey with complex floral notes and natural sweetness",
        price: 24.99,
        image: "images/wildflower-honey.jpg",
        category: "raw"
    },
    {
        id: "2",
        name: "Clover Blossom Honey",
        description: "Light and delicate clover honey, perfect for tea and baking",
        price: 19.99,
        image: "images/clover-honey.jpg",
        category: "raw"
    },
    {
        id: "3",
        name: "Buckwheat Dark Honey",
        description: "Rich, dark buckwheat honey with robust flavor and antioxidants",
        price: 29.99,
        image: "images/buckwheat-honey.jpg",
        category: "raw"
    },
    {
        id: "4",
        name: "Orange Blossom Honey",
        description: "Citrusy and fragrant honey from orange groves",
        price: 26.99,
        image: "images/wildflower-honey.jpg",
        category: "flavored"
    },
    {
        id: "5",
        name: "Lavender Infused Honey",
        description: "Soothing lavender honey perfect for relaxation and desserts",
        price: 32.99,
        image: "images/clover-honey.jpg",
        category: "flavored"
    },
    {
        id: "6",
        name: "Cinnamon Spice Honey",
        description: "Warming cinnamon-infused honey for cozy moments",
        price: 28.99,
        image: "images/buckwheat-honey.jpg",
        category: "flavored"
    },
    {
        id: "7",
        name: "Honey Comb",
        description: "Pure honeycomb straight from the hive",
        price: 45.99,
        image: "images/wildflower-honey.jpg",
        category: "products"
    },
    {
        id: "8",
        name: "Bee Pollen",
        description: "Nutrient-rich bee pollen supplement",
        price: 22.99,
        image: "images/clover-honey.jpg",
        category: "products"
    },
    {
        id: "9",
        name: "Royal Jelly",
        description: "Premium royal jelly for health and wellness",
        price: 89.99,
        image: "images/buckwheat-honey.jpg",
        category: "products"
    },
    {
        id: "10",
        name: "Acacia Honey",
        description: "Light, clear acacia honey with mild flavor",
        price: 34.99,
        image: "images/wildflower-honey.jpg",
        category: "raw"
    },
    {
        id: "11",
        name: "Manuka Honey",
        description: "Premium New Zealand Manuka honey with health benefits",
        price: 89.99,
        image: "images/clover-honey.jpg",
        category: "raw"
    },
    {
        id: "12",
        name: "Tupelo Honey",
        description: "Rare and premium Tupelo honey from Southern USA",
        price: 54.99,
        image: "images/buckwheat-honey.jpg",
        category: "raw"
    }
];

// Global State
let currentSection = 'home';
let selectedCategory = 'all';
let cart = [];

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const productsGrid = document.getElementById('productsGrid');
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const newsletterForm = document.querySelector('.newsletter-form');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const toastClose = document.getElementById('toastClose');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeProductFilters();
    initializeContactForm();
    initializeNewsletterForm();
    initializeToast();
    renderProducts();
    
    // Show home section by default
    showSection('home');
});

// Navigation Functions
function initializeNavigation() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('show');
    });

    // Navigation link clicks (desktop)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
            updateActiveNavLink(this);
        });
    });

    // Navigation link clicks (mobile)
    const mobileNavLinks = document.querySelectorAll('.nav-mobile-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
            updateActiveMobileNavLink(this);
            closeMobileMenu();
        });
    });

    // Button navigation
    const navButtons = document.querySelectorAll('[data-section]');
    navButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.tagName === 'BUTTON') {
                e.preventDefault();
                const section = this.getAttribute('data-section');
                showSection(section);
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileMenuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
}

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.classList.add('fade-in');
        currentSection = sectionName;
        
        // Update URL hash
        window.location.hash = sectionName;
        
        // Scroll to top
        window.scrollTo(0, 0);
    }
}

function updateActiveNavLink(clickedLink) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
}

function updateActiveMobileNavLink(clickedLink) {
    const mobileNavLinks = document.querySelectorAll('.nav-mobile-link');
    mobileNavLinks.forEach(link => link.classList.remove('active'));
    clickedLink.classList.add('active');
}

function closeMobileMenu() {
    mobileMenuBtn.classList.remove('active');
    mobileMenu.classList.remove('show');
}

// Product Functions
function initializeProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn[data-category]');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterProducts(category);
            updateActiveFilter(this);
        });
    });
}

function filterProducts(category) {
    selectedCategory = category;
    renderProducts();
}

function updateActiveFilter(clickedButton) {
    const filterButtons = document.querySelectorAll('.filter-btn[data-category]');
    filterButtons.forEach(button => button.classList.remove('active'));
    clickedButton.classList.add('active');
}

function renderProducts() {
    if (!productsGrid) return;

    const filteredProducts = selectedCategory === 'all' 
        ? products 
        : products.filter(product => product.category === selectedCategory);

    productsGrid.innerHTML = '';

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" class="product-img" 
                 onerror="this.src='images/hero-background.jpg'">
        </div>
        <div class="product-content">
            <span class="product-category">${getCategoryName(product.category)}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toFixed(2)}</span>
                <button class="add-to-cart-btn" onclick="addToCart('${product.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="m1 1 4 4 2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return card;
}

function getCategoryName(category) {
    const categoryNames = {
        'raw': 'Raw Honey',
        'flavored': 'Flavored Honey',
        'products': 'Honey Products'
    };
    return categoryNames[category] || 'Unknown';
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showToast(`${product.name} added to cart!`, 'success');
}

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(count => {
        count.textContent = totalItems;
    });
}

// Contact Form Functions
function initializeContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleContactFormSubmit();
    });
}

async function handleContactFormSubmit() {
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };

    // Basic validation
    if (!data.name || !data.email || !data.message) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    if (!isValidEmail(data.email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitText.textContent = 'Sending...';

    try {
        // Here you would integrate with a form service like Formspree, Netlify Forms, etc.
        // For demo purposes, we'll simulate an API call
        await simulateFormSubmission(data);
        
        showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    } catch (error) {
        console.error('Form submission error:', error);
        showToast('Failed to send message. Please try again.', 'error');
    } finally {
        // Reset loading state
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitText.textContent = 'Send Message';
    }
}

function simulateFormSubmission(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate success/failure (90% success rate)
            if (Math.random() < 0.9) {
                console.log('Form submitted:', data);
                resolve();
            } else {
                reject(new Error('Network error'));
            }
        }, 2000);
    });
}

// Newsletter Form Functions
function initializeNewsletterForm() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    const newsletterInput = document.getElementById('newsletterEmail');

    if (!subscribeBtn || !newsletterInput) return;

    subscribeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        handleNewsletterSubmit();
    });

    newsletterInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleNewsletterSubmit();
        }
    });
}

function handleNewsletterSubmit() {
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value.trim();

    if (!email) {
        showToast('Please enter your email address', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    // Show success message and clear input
    showToast('Successfully subscribed to newsletter!', 'success');
    emailInput.value = '';
}

// Toast Notification Functions
function initializeToast() {
    if (!toastClose) return;

    toastClose.addEventListener('click', hideToast);

    // Auto-hide toast after 5 seconds
    let toastTimeout;
    window.showToastTimeout = (message, type) => {
        showToast(message, type);
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(hideToast, 5000);
    };
}

function showToast(message, type = 'success') {
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');

    // Auto-hide after 5 seconds
    setTimeout(hideToast, 5000);
}

function hideToast() {
    if (!toast) return;
    toast.classList.add('hidden');
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Handle URL hash navigation
window.addEventListener('hashchange', function() {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    }
});

// Handle initial URL hash
window.addEventListener('load', function() {
    const hash = window.location.hash.slice(1);
    if (hash && document.getElementById(hash)) {
        showSection(hash);
    }
});

// Smooth scrolling for anchor links within sections
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href') && 
        e.target.getAttribute('href').startsWith('#')) {
        const targetId = e.target.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            e.preventDefault();
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Handle window resize for mobile menu
window.addEventListener('resize', function() {
    if (window.innerWidth >= 768) {
        closeMobileMenu();
    }
});

// Add loading state for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.complete) {
            img.addEventListener('load', function() {
                this.classList.add('fade-in');
            });
        }
    });
});

// Error handling for missing images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'images/hero-background.jpg'; // fallback image
    }
}, true);

// Export functions for global access
window.addToCart = addToCart;
window.showToast = showToast;
window.showSection = showSection;