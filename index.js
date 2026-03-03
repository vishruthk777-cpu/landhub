// ===== LandHub Main JavaScript =====
// This file contains all client-side functionality for the LandHub landing page

// ===== CONFIGURATION =====
const API_BASE = 'http://localhost:5500';
const PROPERTIES_API = `${API_BASE}/properties`;
const NEIGHBORHOODS_API = `${API_BASE}/neighborhoods`;
const NEWSLETTER_API = `${API_BASE}/newsletter`;
const INQUIRIES_API = `${API_BASE}/inquiries`;

// ===== STATE MANAGEMENT =====
const state = {
    properties: [],
    neighborhoods: [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    compareList: JSON.parse(localStorage.getItem('compareList')) || [],
    currentView: 'grid',
    userPreferences: JSON.parse(localStorage.getItem('userPreferences')) || {},
    chatMessages: [],
    darkMode: localStorage.getItem('darkMode') === 'true'
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏠 LandHub Loading...');
    
    // Initialize all features
    initDarkMode();
    initNavigation();
    initHeroSection();
    initProperties();
    initMobileMenu();
    initSearch();
    initNewsletterForm();
    initFAQ();
    initChatWidget();
    initScrollAnimations();
    
    console.log('✅ LandHub Ready!');
});

// ===== 1. DARK MODE IMPLEMENTATION =====
function initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    
    if (state.darkMode) {
        document.body.classList.add('dark-mode');
        if (toggle) toggle.textContent = '☀️';
    }
    
    if (toggle) {
        toggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            state.darkMode = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', state.darkMode);
            toggle.textContent = state.darkMode ? '☀️' : '🌙';
        });
    }
}

// ===== 2. NAVIGATION IMPLEMENTATION =====
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    
    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (nav) nav.classList.remove('active');
            if (hamburger) hamburger.classList.remove('active');
        });
    });
    
    // Active nav highlight on scroll
    window.addEventListener('scroll', updateActiveNav);
}

function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== 3. HERO SECTION WITH STATISTICS =====
function initHeroSection() {
    const statsContainer = document.querySelector('.stats-container');
    if (!statsContainer) return;
    
    // Show stats
    statsContainer.style.display = 'grid';
    
    // Animate counters
    const stats = [
        { label: 'Active Listings', value: 2847, emoji: '🏠' },
        { label: 'Happy Users', value: 54320, emoji: '👥' },
        { label: 'Transactions', value: 12450, emoji: '✅' },
        { label: 'Total Savings', value: 847500000, emoji: '💰' }
    ];
    
    statsContainer.innerHTML = stats.map(stat => `
        <div class="stat-card">
            <div class="stat-emoji">${stat.emoji}</div>
            <div class="stat-number" data-target="${stat.value}">0</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
    
    // Animate numbers when visible
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    });
    observer.observe(statsContainer);
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 50;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = formatNumber(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = formatNumber(target);
            }
        };
        updateCounter();
    });
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return Math.floor(num).toString();
}

// ===== 4. PROPERTIES SECTION =====
function initProperties() {
    // Fetch properties from API
    fetch(`${PROPERTIES_API}?featured=true`)
        .then(res => res.json())
        .then(data => {
            state.properties = data;
            renderProperties();
        })
        .catch(err => {
            console.error('Error fetching properties:', err);
            loadSampleProperties();
        });
}

function loadSampleProperties() {
    state.properties = [
        {
            id: '1',
            title: 'Urban Commercial Plot',
            location: 'Downtown District',
            type: 'Commercial',
            originalPrice: 200000,
            fairPrice: 150000,
            size: '5000 sq ft',
            rating: 4.8,
            reviews: 124,
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop'
        },
        {
            id: '2',
            title: 'Residential Land',
            location: 'Suburban Area',
            type: 'Residential',
            originalPrice: 100000,
            fairPrice: 85000,
            size: '3000 sq ft',
            rating: 4.9,
            reviews: 256,
            image: 'https://images.unsplash.com/photo-1500595046891-09e24c3f5c19?w=500&h=400&fit=crop'
        },
        {
            id: '3',
            title: 'Agricultural Land',
            location: 'Rural Zone',
            type: 'Agricultural',
            originalPrice: 250000,
            fairPrice: 200000,
            size: '10000 sq ft',
            rating: 4.7,
            reviews: 89,
            image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=400&fit=crop'
        },
        {
            id: '4',
            title: 'Investment Plot',
            location: 'Tech Hub',
            type: 'Commercial',
            originalPrice: 150000,
            fairPrice: 120000,
            size: '4500 sq ft',
            rating: 4.6,
            reviews: 178,
            image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop'
        },
        {
            id: '5',
            title: 'Family Home Plot',
            location: 'Garden District',
            type: 'Residential',
            originalPrice: 180000,
            fairPrice: 145000,
            size: '6000 sq ft',
            rating: 4.9,
            reviews: 312,
            image: 'https://images.unsplash.com/photo-1570129477492-45e003fc2915?w=500&h=400&fit=crop'
        },
        {
            id: '6',
            title: 'Mixed-Use Property',
            location: 'City Center',
            type: 'Commercial',
            originalPrice: 300000,
            fairPrice: 240000,
            size: '8000 sq ft',
            rating: 4.8,
            reviews: 201,
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=400&fit=crop'
        }
    ];
    renderProperties();
}

function renderProperties() {
    const container = document.getElementById('properties-grid');
    if (!container) return;
    
    const viewType = state.currentView === 'grid' ? 'grid' : 'list';
    
    container.innerHTML = state.properties.map(prop => `
        <div class="property-card ${viewType}" data-id="${prop.id}">
            <div class="property-image-wrapper">
                <img src="${prop.image}" alt="${prop.title}" class="property-image">
                <div class="property-type-badge">${prop.type}</div>
                <button class="favorite-btn ${state.favorites.includes(prop.id) ? 'active' : ''}" 
                        onclick="toggleFavorite('${prop.id}')">❤️</button>
            </div>
            <div class="property-content">
                <h3 class="property-title">${prop.title}</h3>
                <p class="property-location">📍 ${prop.location}</p>
                
                <div class="property-specs">
                    <span class="spec">📐 ${prop.size}</span>
                </div>
                
                <div class="property-pricing">
                    <div class="price-item">
                        <span class="price-label">Fair Price</span>
                        <span class="price-value">₹${prop.fairPrice.toLocaleString()}</span>
                    </div>
                    <div class="price-item">
                        <span class="price-label original">Was ₹${prop.originalPrice.toLocaleString()}</span>
                        <span class="savings">Save ${Math.round((1 - prop.fairPrice/prop.originalPrice) * 100)}%</span>
                    </div>
                </div>
                
                <div class="property-rating">
                    <span class="stars">⭐ ${prop.rating}</span>
                    <span class="reviews">(${prop.reviews} reviews)</span>
                </div>
                
                <div class="property-actions">
                    <button class="btn btn-primary" onclick="viewPropertyDetails('${prop.id}')">View Details</button>
                    <button class="btn btn-secondary" onclick="addToCompare('${prop.id}')">⚖️ Compare</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== 5. VIEW SWITCHING =====
function switchView(view) {
    state.currentView = view;
    
    // Update buttons
    document.getElementById('gridViewBtn')?.classList.toggle('active', view === 'grid');
    document.getElementById('listViewBtn')?.classList.toggle('active', view === 'list');
    
    renderProperties();
}

// ===== 6. FAVORITES & COMPARE =====
function toggleFavorite(propertyId) {
    const index = state.favorites.indexOf(propertyId);
    if (index > -1) {
        state.favorites.splice(index, 1);
    } else {
        state.favorites.push(propertyId);
    }
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    renderProperties();
    showNotification(`Property ${index > -1 ? 'removed from' : 'added to'} favorites! ❤️`);
}

function addToCompare(propertyId) {
    if (state.compareList.includes(propertyId)) {
        state.compareList = state.compareList.filter(id => id !== propertyId);
        showNotification('Property removed from comparison');
    } else {
        if (state.compareList.length >= 3) {
            showNotification('Maximum 3 properties can be compared');
            return;
        }
        state.compareList.push(propertyId);
        showNotification('Property added for comparison! ⚖️');
    }
    localStorage.setItem('compareList', JSON.stringify(state.compareList));
}

// ===== 7. PROPERTY DETAILS MODAL =====
function viewPropertyDetails(propertyId) {
    const property = state.properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            <div class="modal-grid">
                <div class="modal-image">
                    <img src="${property.image}" alt="${property.title}">
                </div>
                <div class="modal-details">
                    <h2>${property.title}</h2>
                    <p class="modal-location">📍 ${property.location}</p>
                    
                    <div class="modal-pricing">
                        <div class="price-block">
                            <span>Fair Price</span>
                            <h3>₹${property.fairPrice.toLocaleString()}</h3>
                        </div>
                        <div class="price-block">
                            <span>Market Price</span>
                            <h3>₹${property.originalPrice.toLocaleString()}</h3>
                        </div>
                        <div class="price-block highlight">
                            <span>You Save</span>
                            <h3>₹${(property.originalPrice - property.fairPrice).toLocaleString()}</h3>
                        </div>
                    </div>
                    
                    <div class="modal-specs">
                        <p><strong>Property Type:</strong> ${property.type}</p>
                        <p><strong>Size:</strong> ${property.size}</p>
                        <p><strong>Rating:</strong> ⭐ ${property.rating} (${property.reviews} reviews)</p>
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn btn-primary btn-large" onclick="initiateInquiry('${propertyId}')">Inquire Now</button>
                        <button class="btn btn-secondary" onclick="toggleFavorite('${propertyId}')">❤️ Save Property</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// ===== 8. PROPERTY SEARCH & FILTER =====
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
}

function performSearch() {
    const propertyType = document.getElementById('propertyType')?.value || '';
    const minPrice = parseFloat(document.getElementById('minPrice')?.value || 0);
    const maxPrice = parseFloat(document.getElementById('maxPrice')?.value || Infinity);
    const location = document.getElementById('location')?.value.toLowerCase() || '';
    
    const filtered = state.properties.filter(prop => {
        return (!propertyType || prop.type === propertyType) &&
               prop.fairPrice >= minPrice &&
               prop.fairPrice <= maxPrice &&
               (!location || prop.location.toLowerCase().includes(location));
    });
    
    state.properties = filtered.length > 0 ? filtered : state.properties;
    renderProperties();
    
    if (filtered.length === 0) {
        showNotification('No properties match your criteria');
    }
}

// ===== 9. SORTING =====
function sortProperties(sortBy) {
    if (sortBy === 'price-low') {
        state.properties.sort((a, b) => a.fairPrice - b.fairPrice);
    } else if (sortBy === 'price-high') {
        state.properties.sort((a, b) => b.fairPrice - a.fairPrice);
    } else if (sortBy === 'rating') {
        state.properties.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
        state.properties.reverse();
    }
    renderProperties();
}

// ===== 10. NEWSLETTER SUBSCRIPTION =====
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address');
            return;
        }
        
        // Store subscription
        const subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('subscribers', JSON.stringify(subscribers));
        }
        
        form.reset();
        showNotification('✅ Successfully subscribed! Check your email for updates.');
    });
}

// ===== 11. FAQ ACCORDION =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all others
                faqItems.forEach(i => i.classList.remove('active'));
                
                // Open this one if it wasn't open
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        }
    });
}

// ===== 12. LIVE CHAT WIDGET =====
function initChatWidget() {
    const chatButton = document.getElementById('chatButton');
    const chatWidget = document.getElementById('chatWidget');
    
    if (!chatButton || !chatWidget) return;
    
    chatButton.addEventListener('click', () => {
        chatWidget.classList.toggle('active');
        if (chatWidget.classList.contains('active') && state.chatMessages.length === 0) {
            addChatMessage('bot', 'Hi! 👋 Welcome to LandHub support. How can I help you today?');
        }
    });
    
    const sendBtn = document.getElementById('chatSendBtn');
    const chatInput = document.getElementById('chatInput');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendChatMessage);
    }
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addChatMessage('user', message);
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const responses = [
            'Great question! Let me help you with that.',
            'I understand. Can you tell me more details?',
            'That\'s a common question. You can find more info in our FAQ section.',
            'For more specific assistance, please contact our team at support@landhub.com',
            'Is there anything else I can help you with? 😊'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addChatMessage('bot', randomResponse);
    }, 500);
}

function addChatMessage(sender, text) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    state.chatMessages.push({ sender, text });
    
    const messageEl = document.createElement('div');
    messageEl.className = `chat-message ${sender}`;
    messageEl.textContent = text;
    messagesContainer.appendChild(messageEl);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// ===== 13. MOBILE MENU =====
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    
    if (!hamburger || !nav) return;
    
    hamburger.addEventListener('click', () => {
        nav.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// ===== 14. SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// ===== 15. USER PREFERENCES MODAL =====
function openUserPreferencesModal() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content preferences-modal">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            <h2>🎯 Set Your Preferences</h2>
            <form onsubmit="saveUserPreferences(event)">
                <div class="form-group">
                    <label>Property Type</label>
                    <select id="prefType">
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>Agricultural</option>
                        <option>Investment</option>
                    </select>
                </div>
                
                <div class="form-group">
                    <label>Budget Range (₹)</label>
                    <input type="number" id="prefMinBudget" placeholder="Min Budget" min="0">
                    <input type="number" id="prefMaxBudget" placeholder="Max Budget" min="0">
                </div>
                
                <div class="form-group">
                    <label>Preferred Locations</label>
                    <input type="text" id="prefLocations" placeholder="e.g., Downtown, Suburbs">
                </div>
                
                <div class="form-group">
                    <label>
                        <input type="checkbox" id="prefNotifications">
                        Receive notifications about new listings
                    </label>
                </div>
                
                <button type="submit" class="btn btn-primary btn-large">Save Preferences</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
}

function saveUserPreferences(e) {
    e.preventDefault();
    state.userPreferences = {
        type: document.getElementById('prefType').value,
        minBudget: document.getElementById('prefMinBudget').value,
        maxBudget: document.getElementById('prefMaxBudget').value,
        locations: document.getElementById('prefLocations').value,
        notifications: document.getElementById('prefNotifications').checked
    };
    localStorage.setItem('userPreferences', JSON.stringify(state.userPreferences));
    document.querySelector('.modal').remove();
    showNotification('✅ Preferences saved successfully!');
}

// ===== 16. INQUIRY SUBMISSION =====
function initiateInquiry(propertyId) {
    const property = state.properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">✕</button>
            <h2>Inquire About: ${property.title}</h2>
            <form onsubmit="submitInquiry(event, '${propertyId}')">
                <div class="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="Full Name" required>
                </div>
                <div class="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="your@email.com" required>
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+1-XXX-XXXX" required>
                </div>
                <div class="form-group">
                    <label>Message</label>
                    <textarea placeholder="Tell us more about your interest..." required></textarea>
                </div>
                <button type="submit" class="btn btn-primary btn-large">Send Inquiry</button>
            </form>
        </div>
    `;
    document.body.appendChild(modal);
}

function submitInquiry(e, propertyId) {
    e.preventDefault();
    const form = e.target;
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const phone = form.querySelector('input[type="tel"]').value;
    const message = form.querySelector('textarea').value;
    
    const inquiry = {
        propertyId,
        name,
        email,
        phone,
        message,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage (in production, send to server)
    const inquiries = JSON.parse(localStorage.getItem('inquiries')) || [];
    inquiries.push(inquiry);
    localStorage.setItem('inquiries', JSON.stringify(inquiries));
    
    document.querySelector('.modal').remove();
    showNotification('✅ Inquiry sent successfully! We\'ll contact you soon.');
}

// ===== UTILITY FUNCTIONS =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Filter properties by type
function filterByType(type) {
    if (type === 'all') {
        loadSampleProperties();
    } else {
        state.properties = state.properties.filter(p => p.type === type);
    }
    renderProperties();
}

// Reset all filters
function resetFilters() {
    document.getElementById('propertyType').value = '';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('location').value = '';
    loadSampleProperties();
}
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});