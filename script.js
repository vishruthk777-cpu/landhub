// ===== LandHub Frontend - API Integration & Interactivity =====
const API_URL = 'http://localhost:5500/api';

// ===== LOCATION DATA WITH DETAILS =====
const locationDetails = {
    downtown: {
        name: 'Downtown District',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '10001-10080',
        coordinates: [40.7128, -74.0060],
        address: '34th to 59th Street, Manhattan',
        propertyCount: 5,
        avgPrice: '$150,000',
        description: 'Urban commercial and residential hub with excellent connectivity'
    },
    suburban: {
        name: 'Suburban Area',
        city: 'Queens',
        state: 'NY',
        country: 'USA',
        zipcode: '11375-11385',
        coordinates: [40.7589, -73.9855],
        address: 'Forest Hills to Elmhurst',
        propertyCount: 8,
        avgPrice: '$200,000',
        description: 'Family-friendly residential neighborhood'
    },
    rural: {
        name: 'Rural Region',
        city: 'Dutchess County',
        state: 'NY',
        country: 'USA',
        zipcode: '12601-12699',
        coordinates: [40.8448, -74.3052],
        address: 'Poughkeepsie Area',
        propertyCount: 12,
        avgPrice: '$100,000',
        description: 'Agricultural and farm land areas with spacious properties'
    },
    tech: {
        name: 'Tech Hub',
        city: 'San Jose',
        state: 'CA',
        country: 'USA',
        zipcode: '95101-95199',
        coordinates: [37.3886, -122.0822],
        address: 'Silicon Valley District',
        propertyCount: 6,
        avgPrice: '$500,000',
        description: 'IT parks and modern office spaces in tech corridor'
    },
    coastal: {
        name: 'Coastal Area',
        city: 'Miami Beach',
        state: 'FL',
        country: 'USA',
        zipcode: '33101-33199',
        coordinates: [40.5731, -73.9712],
        address: 'Beachfront South Beach',
        propertyCount: 4,
        avgPrice: '$350,000',
        description: 'Premium beachfront and waterfront properties'
    },
    elite: {
        name: 'Elite Community',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipcode: '10021-10028',
        coordinates: [40.7282, -74.0076],
        address: 'Upper East Side, Manhattan',
        propertyCount: 3,
        avgPrice: '$1,200,000',
        description: 'Luxury residential enclave with premium amenities'
    }
// ===== USER INTEREST & PREFERENCE SYSTEM =====
const userInterests = {
    propertyTypes: [],
    budgetRange: { min: 0, max: Infinity },
    locations: [],
    amenities: [],
    investmentGoals: [],
    lifestylePreferences: []
};

// Save user interests to localStorage
function saveUserInterests() {
    localStorage.setItem('landHubUserInterests', JSON.stringify(userInterests));
}

// Load user interests from localStorage
function loadUserInterests() {
    const saved = localStorage.getItem('landHubUserInterests');
    if (saved) {
        Object.assign(userInterests, JSON.parse(saved));
    }
}

// ===== FEATURE 1: ADVANCED SEARCH FUNCTIONALITY =====
function performAdvancedSearch() {
    const propertyType = document.getElementById('propertyType').value;
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const minArea = parseFloat(document.getElementById('minArea').value) || 0;
    const maxArea = parseFloat(document.getElementById('maxArea').value) || Infinity;
    const location = document.getElementById('location').value.toLowerCase();
    
    const results = properties.filter(p => {
        const typeMatch = !propertyType || p.type === propertyType;
        const priceMatch = p.price >= minPrice && p.price <= maxPrice;
        const areaMatch = p.area >= minArea && p.area <= maxArea;
        const locationMatch = !location || p.location.toLowerCase().includes(location);
        return typeMatch && priceMatch && areaMatch && locationMatch;
    });
    
    displayProperties(results);
    showNotification(`Found ${results.length} properties matching your criteria!`);
}

function resetAdvancedSearch() {
    document.getElementById('advancedSearchForm').reset();
    displayProperties(properties);
}

// ===== FEATURE 2: FEATURED PROPERTIES SHOWCASE =====
const properties = [
    {
        id: 1,
        title: 'Luxurious Downtown Penthouse',
        location: 'New York, NY',
        price: 2500000,
        area: 5000,
        type: 'residential',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
        description: 'Premium penthouse with panoramic city views',
        beds: 4,
        baths: 3,
        featured: true,
        rating: 4.8
    },
    {
        id: 2,
        title: 'Commercial Tech Park Space',
        location: 'San Jose, CA',
        price: 1200000,
        area: 8000,
        type: 'commercial',
        image: 'https://images.unsplash.com/photo-1486526146332-3e59f4b89c01?w=400&h=300&fit=crop',
        description: 'Modern tech office with high-speed connectivity',
        beds: 0,
        baths: 4,
        featured: true,
        rating: 4.6
    },
    {
        id: 3,
        title: 'Sprawling Agricultural Estate',
        location: 'Dutchess County, NY',
        price: 450000,
        area: 25000,
        type: 'agricultural',
        image: 'https://images.unsplash.com/photo-1500382017468-f049863256f0?w=400&h=300&fit=crop',
        description: 'Beautiful farmland with irrigation systems',
        beds: 0,
        baths: 2,
        featured: true,
        rating: 4.7
    },
    {
        id: 4,
        title: 'Suburban Family Home',
        location: 'Queens, NY',
        price: 650000,
        area: 3500,
        type: 'residential',
        image: 'https://images.unsplash.com/photo-1570129477492-45ec003313f0?w=400&h=300&fit=crop',
        description: 'Perfect family home near good schools',
        beds: 5,
        baths: 3,
        featured: false,
        rating: 4.5
    },
    {
        id: 5,
        title: 'Beachfront Luxury Villa',
        location: 'Miami Beach, FL',
        price: 3800000,
        area: 6500,
        type: 'residential',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c52e8f?w=400&h=300&fit=crop',
        description: 'Exclusive waterfront property with private beach access',
        beds: 6,
        baths: 5,
        featured: true,
        rating: 4.9
    },
    {
        id: 6,
        title: 'Industrial Warehouse Complex',
        location: 'Los Angeles, CA',
        price: 1800000,
        area: 15000,
        type: 'commercial',
        image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop',
        description: 'State-of-the-art logistics facility',
        beds: 0,
        baths: 2,
        featured: false,
        rating: 4.4
    }
];

function displayProperties(propertiesToShow = properties) {
    const container = document.getElementById('propertiesGrid');
    if (!container) return;
    
    if (propertiesToShow.length === 0) {
        document.getElementById('emptyState').style.display = 'block';
        container.innerHTML = '';
        return;
    }
    
    document.getElementById('emptyState').style.display = 'none';
    
    container.innerHTML = propertiesToShow.map(property => `
        <div class="property-card ${property.featured ? 'recommended' : ''}">
            <div class="property-image-container">
                <img src="${property.image}" alt="${property.title}" class="property-image" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(property.title)}'">
                <button class="favorite-btn" onclick="toggleFavorite(${property.id})" title="Add to favorites">
                    <span id="fav-${property.id}">🤍</span>
                </button>
                <div class="image-gallery-indicator">📷 8 Photos</div>
                <label class="comparison-checkbox-label">
                    <input type="checkbox" onchange="toggleComparison(${property.id})">
                    Compare
                </label>
                <div class="property-badge">${property.featured ? '🌟 Featured' : '✨ New'}</div>
            </div>
            <div class="property-info">
                <h3>${property.title}</h3>
                <div class="location">📍 ${property.location}</div>
                <div class="price-tag">₹${(property.price / 100000).toFixed(1)}L</div>
                <div class="location-details">
                    <div>${property.beds > 0 ? `🛏️ ${property.beds} Beds` : '🏢 Commercial'}</div>
                    <div>🚿 ${property.baths} Baths</div>
                    <div>📐 ${(property.area / 1000).toFixed(1)}K Sq.Ft</div>
                </div>
                <p class="property-description">${property.description}</p>
                <div class="property-details">
                    <span>⭐ ${property.rating}/5</span>
                    <span>✓ Verified</span>
                </div>
                <div class="property-actions">
                    <button class="property-btn" onclick="viewPropertyDetails(${property.id})">View Details</button>
                    <button class="property-btn-secondary" onclick="contactSeller(${property.id})">Contact Seller</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== FEATURE 3: LIVE STATISTICS SECTION =====
const liveStats = {
    activeListings: 2847,
    totalUsers: 54320,
    successfulTransactions: 12450,
    moneySaved: '$847.5M'
};

function displayLiveStatistics() {
    const statsElement = document.querySelector('.stats-container');
    if (!statsElement) {
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            const statsHTML = `
                <div class="stats-container">
                    <div class="stat-item">
                        <div class="stat-number">${liveStats.activeListings.toLocaleString()}</div>
                        <div class="stat-label">Active Listings</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${liveStats.totalUsers.toLocaleString()}</div>
                        <div class="stat-label">Happy Users</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${liveStats.successfulTransactions.toLocaleString()}</div>
                        <div class="stat-label">Transactions</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">${liveStats.moneySaved}</div>
                        <div class="stat-label">Money Saved</div>
                    </div>
                </div>
            `;
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = statsHTML;
            heroSection.appendChild(tempDiv.firstElementChild);
        }
    }
}

// ===== FEATURE 4: ENHANCED USER REVIEWS & RATINGS =====
const reviews = [
    { id: 1, author: 'Rajesh Kumar', rating: 5, text: 'Saved ₹50,000 by avoiding agent commissions!', date: '2 days ago', verified: true },
    { id: 2, author: 'Priya Singh', rating: 5, text: 'Transparent pricing with no hidden fees!', date: '1 week ago', verified: true },
    { id: 3, author: 'Amit Patel', rating: 5, text: 'Best real estate experience ever!', date: '10 days ago', verified: true },
    { id: 4, author: 'Sharma Ji', rating: 4, text: 'Great platform, quick payment!', date: '2 weeks ago', verified: true },
    { id: 5, author: 'Vikram Desai', rating: 5, text: 'Bought at 20% below market rate!', date: '3 weeks ago', verified: true },
    { id: 6, author: 'Neha Gupta', rating: 5, text: 'Fair pricing algorithm works perfectly!', date: '1 month ago', verified: true }
];

function displayReviews() {
    const reviewsContainer = document.querySelector('.testimonials-grid');
    if (!reviewsContainer) return;
    
    reviewsContainer.innerHTML = reviews.map(review => `
        <div class="review-card testimonial-card">
            <div class="review-header">
                <div class="review-stars">${'⭐'.repeat(review.rating)}</div>
                ${review.verified ? '<span class="verified-badge">✓ Verified</span>' : ''}
            </div>
            <p class="testimonial-text">"${review.text}"</p>
            <p class="testimonial-author">— ${review.author}</p>
            <p class="review-date">${review.date}</p>
        </div>
    `).join('');
}

// ===== FEATURE 5: NEWSLETTER SUBSCRIPTION =====
function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    localStorage.setItem('newsletterEmail', email);
    showNotification('✓ Successfully subscribed to our newsletter!');
    event.target.reset();
}

// ===== FEATURE 6: INTERACTIVE MAP PREVIEW =====
function initializeMapPreviews() {
    const mapElements = document.querySelectorAll('.location-map');
    mapElements.forEach((element, index) => {
        const location = Object.values(locationDetails)[index];
        if (location && window.L) {
            try {
                const map = L.map(element).setView(location.coordinates, 12);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
                L.marker(location.coordinates).addTo(map).bindPopup(location.name);
            } catch (e) {
                element.innerHTML = `<p style="padding: 20px; text-align: center; color: var(--text-secondary);">Map loading...</p>`;
            }
        }
    });
}

// ===== FEATURE 7: FAQ SECTION =====
const faqs = [
    { question: 'How does LandHub ensure fair pricing?', answer: 'Our AI-powered algorithm analyzes 50+ market factors including location, property type, condition, and comparable sales to suggest fair market prices that benefit both buyers and sellers.' },
    { question: 'What are the commission rates?', answer: 'LandHub charges only 2-5% commission compared to traditional brokers who charge 25-30%. This means more profit for sellers and better prices for buyers.' },
    { question: 'How long does a transaction take?', answer: 'Most transactions complete in 15-45 days with our streamlined process, legal support, and direct buyer-seller connection.' },
    { question: 'Are properties verified?', answer: 'Yes, every property listing is verified for authenticity, legal compliance, title clearance, and true market value before appearing on our platform.' },
    { question: 'Is there legal support?', answer: 'Absolutely! We provide complete legal support, documentation assistance, title verification, and expert guidance throughout the transaction.' },
    { question: 'Can I compare properties?', answer: 'Yes! Our comparison tool lets you select up to 3 properties and compare details side-by-side including price, area, amenities, and neighborhood scores.' }
];

function displayFAQ() {
    const faqContainer = document.querySelector('.faq-container');
    if (!faqContainer) return;
    
    faqContainer.innerHTML = `
        <div class="faq-grid">
            ${faqs.map((faq, index) => `
                <div class="faq-item">
                    <button class="faq-question" onclick="toggleFAQ(${index})">
                        <span>${faq.question}</span>
                        <span class="faq-icon">+</span>
                    </button>
                    <div class="faq-answer" id="faq-${index}">
                        <p>${faq.answer}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function toggleFAQ(index) {
    const answer = document.getElementById(`faq-${index}`);
    if (!answer) return;
    
    const isOpen = answer.classList.contains('active');
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('active'));
    document.querySelectorAll('.faq-icon').forEach(icon => icon.textContent = '+');
    
    if (!isOpen) {
        answer.classList.add('active');
        event.target.closest('.faq-question').querySelector('.faq-icon').textContent = '−';
    }
}

// ===== FEATURE 8: COMMUNITY & MARKET STATISTICS =====
function displayCommunityStats() {
    const statsData = {
        onlineNow: 342,
        activeToday: 1250,
        newListingsToday: 38,
        avgPropertyViews: 450,
        verifiedSellers: 2340,
        satisfactionRate: 98.5
    };
    
    const statsHTML = `
        <div class="community-stats-grid">
            <div class="community-stat">
                <div class="stat-emoji">👥</div>
                <div class="stat-value">${statsData.onlineNow}</div>
                <div class="stat-text">Online Now</div>
            </div>
            <div class="community-stat">
                <div class="stat-emoji">📊</div>
                <div class="stat-value">${statsData.activeToday}</div>
                <div class="stat-text">Active Today</div>
            </div>
            <div class="community-stat">
                <div class="stat-emoji">📌</div>
                <div class="stat-value">${statsData.newListingsToday}</div>
                <div class="stat-text">New Listings</div>
            </div>
            <div class="community-stat">
                <div class="stat-emoji">👁️</div>
                <div class="stat-value">${statsData.avgPropertyViews}</div>
                <div class="stat-text">Avg Views/Prop</div>
            </div>
            <div class="community-stat">
                <div class="stat-emoji">✓</div>
                <div class="stat-value">${statsData.verifiedSellers}</div>
                <div class="stat-text">Verified Sellers</div>
            </div>
            <div class="community-stat">
                <div class="stat-emoji">⭐</div>
                <div class="stat-value">${statsData.satisfactionRate}%</div>
                <div class="stat-text">Satisfaction</div>
            </div>
        </div>
    `;
    
    const container = document.querySelector('.community-section');
    if (container) container.innerHTML = statsHTML;
}

// ===== FEATURE 9: CHAT/SUPPORT WIDGET =====
function initiateSupportChat() {
    const chatWidget = document.getElementById('supportChatWidget');
    if (!chatWidget) {
        const widget = document.createElement('div');
        widget.id = 'supportChatWidget';
        widget.className = 'chat-widget';
        widget.innerHTML = `
            <div class="chat-header">
                <h4>💬 LandHub Support</h4>
                <button class="chat-close" onclick="closeChatWidget()">×</button>
            </div>
            <div class="chat-messages" id="chatMessages">
                <div class="chat-message bot">
                    <p>Hello! 👋 How can we help you today?</p>
                </div>
            </div>
            <div class="chat-input-area">
                <input type="text" id="chatInput" placeholder="Type your question..." onkeypress="handleChatMessage(event)">
                <button onclick="sendChatMessage()">Send</button>
            </div>
        `;
        document.body.appendChild(widget);
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    if (!input.value.trim()) return;
    
    const message = input.value;
    const messagesDiv = document.getElementById('chatMessages');
    
    messagesDiv.innerHTML += `<div class="chat-message user"><p>${message}</p></div>`;
    
    const responses = [
        'Great question! Our team is here to help.',
        'Thank you for reaching out!',
        'For more information, please visit our FAQ section.',
        'Would you like to schedule a consultation?',
        'Our experts are available 24/7 to assist you.'
    ];
    
    setTimeout(() => {
        messagesDiv.innerHTML += `
            <div class="chat-message bot">
                <p>${responses[Math.floor(Math.random() * responses.length)]}</p>
            </div>
        `;
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 500);
    
    input.value = '';
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function handleChatMessage(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

function closeChatWidget() {
    const widget = document.getElementById('supportChatWidget');
    if (widget) widget.remove();
}

// ===== FEATURE 10: ADVANCED PROPERTY FILTERS =====
function filterByType(type) {
    let filtered = properties;
    
    if (type !== 'all') {
        filtered = properties.filter(p => p.type === type);
    }
    
    displayProperties(filtered);
    
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.classList.remove('active');
    });
    event.target.classList.add('active');
}

function switchView(viewType) {
    const container = document.querySelector('.properties-container');
    const grid = document.getElementById('propertiesGrid');
    
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (viewType === 'list') {
        grid.parentElement.classList.add('properties-list');
        grid.classList.add('properties-list');
    } else {
        grid.parentElement.classList.remove('properties-list');
        grid.classList.remove('properties-list');
    }
}

function sortProperties(sortType) {
    let sorted = [...properties];
    
    switch(sortType) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            sorted.sort((a, b) => b.id - a.id);
            break;
        case 'popular':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    displayProperties(sorted);
}

// ===== FAVORITES & COMPARISON SYSTEM =====
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let comparisons = JSON.parse(localStorage.getItem('comparisons')) || [];

function toggleFavorite(propertyId) {
    const btn = document.getElementById(`fav-${propertyId}`);
    if (favorites.includes(propertyId)) {
        favorites = favorites.filter(id => id !== propertyId);
        btn.textContent = '🤍';
    } else {
        favorites.push(propertyId);
        btn.textContent = '❤️';
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    document.getElementById('favCount').textContent = `(${favorites.length})`;
    showNotification(btn.textContent === '❤️' ? '❤️ Added to favorites!' : '💔 Removed from favorites');
}

function toggleComparison(propertyId) {
    if (comparisons.includes(propertyId)) {
        comparisons = comparisons.filter(id => id !== propertyId);
    } else {
        if (comparisons.length >= 3) {
            showNotification('⚠️ You can compare up to 3 properties', 'warning');
            return;
        }
        comparisons.push(propertyId);
    }
    localStorage.setItem('comparisons', JSON.stringify(comparisons));
    document.getElementById('compareCount').textContent = `(${comparisons.length})`;
    document.getElementById('comparisonPanel').style.display = comparisons.length > 0 ? 'flex' : 'none';
}

function toggleComparisonMode() {
    document.getElementById('comparisonPanel').style.display = 
        document.getElementById('comparisonPanel').style.display === 'flex' ? 'none' : 'flex';
}

function closeComparisonMode() {
    comparisons = [];
    localStorage.setItem('comparisons', JSON.stringify(comparisons));
    document.getElementById('comparisonPanel').style.display = 'none';
    document.getElementById('compareCount').textContent = '(0)';
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
}

function showFavorites() {
    const favoriteProperties = properties.filter(p => favorites.includes(p.id));
    if (favoriteProperties.length === 0) {
        showNotification('No favorites yet! ❤️ Add some properties to compare later.');
        return;
    }
    displayProperties(favoriteProperties);
    showNotification(`Showing ${favoriteProperties.length} favorite properties`);
}

function viewComparison() {
    const comparisonProps = properties.filter(p => comparisons.includes(p.id));
    if (comparisonProps.length === 0) return;
    
    let comparisonHTML = '<div class="comparison-results active"><div class="comparison-table-container"><table class="comparison-table"><thead><tr><th>Feature</th>';
    
    comparisonProps.forEach(p => {
        comparisonHTML += `<th>${p.title}</th>`;
    });
    
    comparisonHTML += '</tr></thead><tbody>';
    
    const features = ['Price', 'Area', 'Beds', 'Baths', 'Rating', 'Type'];
    features.forEach(feature => {
        comparisonHTML += `<tr><td class="criteria-label">${feature}</td>`;
        comparisonProps.forEach(p => {
            let value = '';
            switch(feature) {
                case 'Price': value = `₹${(p.price / 100000).toFixed(1)}L`; break;
                case 'Area': value = `${(p.area / 1000).toFixed(1)}K Sq.Ft`; break;
                case 'Beds': value = p.beds > 0 ? p.beds : 'N/A'; break;
                case 'Baths': value = p.baths; break;
                case 'Rating': value = `${p.rating}/5 ⭐`; break;
                case 'Type': value = p.type.charAt(0).toUpperCase() + p.type.slice(1); break;
            }
            comparisonHTML += `<td>${value}</td>`;
        });
        comparisonHTML += '</tr>';
    });
    
    comparisonHTML += '</tbody></table></div></div>';
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
            <h2>Property Comparison</h2>
            ${comparisonHTML}
        </div>
    `;
    document.body.appendChild(modal);
}

function viewPropertyDetails(propertyId) {
    const property = properties.find(p => p.id === propertyId);
    if (!property) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 700px;">
            <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
            <img src="${property.image}" alt="${property.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 12px; margin-bottom: 20px;">
            <h2>${property.title}</h2>
            <p style="color: var(--text-secondary); margin: 10px 0;">📍 ${property.location}</p>
            <h3 style="color: var(--primary-color); margin: 20px 0;">₹${(property.price / 100000).toFixed(1)}L</h3>
            <p>${property.description}</p>
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin: 20px 0;">
                <div><strong>${property.beds > 0 ? property.beds : 'N/A'}</strong><br>Bedrooms</div>
                <div><strong>${property.baths}</strong><br>Bathrooms</div>
                <div><strong>${(property.area / 1000).toFixed(1)}K</strong><br>Sq.Ft</div>
                <div><strong>${property.rating}/5</strong><br>Rating</div>
            </div>
            <button class="property-btn" onclick="this.closest('.modal-overlay').remove(); contactSeller(${propertyId})">Contact Seller</button>
        </div>
    `;
    document.body.appendChild(modal);
}

function contactSeller(propertyId) {
    showNotification('📧 Your request has been sent to the seller! They will contact you within 24 hours.');
}

function resetFilters() {
    displayProperties(properties);
    showNotification('✓ Filters reset');
}

// ===== UTILITIES =====
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification show ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== CALCULATIONS =====
function calculateCosts() {
    const price = parseFloat(document.getElementById('propertyPrice').value);
    const brokerRate = parseFloat(document.getElementById('brokerCommission').value);
    
    const brokerCost = price * (brokerRate / 100);
    const landHubCost = price * 0.05;
    const savings = brokerCost - landHubCost;
    
    document.getElementById('costResults').style.display = 'block';
    document.getElementById('brokerCost').textContent = `₹${brokerCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    document.getElementById('landHubCost').textContent = `₹${landHubCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    document.getElementById('yourSavings').textContent = `₹${savings.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function calculateMortgage() {
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const rate = parseFloat(document.getElementById('interestRate').value) / 12 / 100;
    const tenure = parseInt(document.getElementById('loanTenure').value) * 12;
    
    const emi = principal * rate * Math.pow(1 + rate, tenure) / (Math.pow(1 + rate, tenure) - 1);
    const totalPayable = emi * tenure;
    const totalInterest = totalPayable - principal;
    
    document.getElementById('mortgageResults').style.display = 'block';
    document.getElementById('monthlyEMI').textContent = `₹${emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    document.getElementById('totalPayable').textContent = `₹${totalPayable.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
    document.getElementById('totalInterest').textContent = `₹${totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function bookConsultation(type) {
    showNotification(`📅 Consultation booked for ${type}! An expert will contact you soon.`);
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    loadUserInterests();
    displayProperties();
    displayReviews();
    displayLiveStatistics();
    displayCommunityStats();
    initializeMapPreviews();
    
    document.getElementById('favCount').textContent = `(${favorites.length})`;
    document.getElementById('compareCount').textContent = `(${comparisons.length})`;
    
    // Initialize chat widget button
    const chatButton = document.createElement('button');
    chatButton.className = 'floating-chat-btn';
    chatButton.innerHTML = '💬';
    chatButton.onclick = initiateSupportChat;
    chatButton.title = 'Open Support Chat';
    document.body.appendChild(chatButton);
    
    // Mobile menu toggle
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }
    
    // Dark mode
    const darkModeToggle = document.getElementById('darkModeToggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) document.body.classList.add('dark-mode');
    
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
        });
    }
    
    // User preferences modal
    const preferencesButtons = document.querySelectorAll('[onclick="openUserPreferencesModal()"]');
    preferencesButtons.forEach(btn => {
        btn.addEventListener('click', openUserPreferencesModal);
    });
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});

// ===== USER PREFERENCES MODAL =====
function openUserPreferencesModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content modern-modal" style="max-width: 500px;">
            <div class="modal-header">
                <h2>🎯 Set Your Property Preferences</h2>
                <p>Help us find properties that match your goals</p>
                <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
            </div>
            <div class="modal-body">
                <form class="preferences-form">
                    <div class="preference-section">
                        <h3>💰 Budget Range</h3>
                        <div class="budget-inputs">
                            <input type="number" placeholder="Min (₹)" id="minBudget" value="100000">
                            <span>-</span>
                            <input type="number" placeholder="Max (₹)" id="maxBudget" value="5000000">
                        </div>
                    </div>
                    
                    <div class="preference-section">
                        <h3>🏠 Property Types</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox" value="residential"> Residential</label>
                            <label><input type="checkbox" value="commercial"> Commercial</label>
                            <label><input type="checkbox" value="agricultural"> Agricultural</label>
                            <label><input type="checkbox" value="industrial"> Industrial</label>
                        </div>
                    </div>
                    
                    <div class="preference-section">
                        <h3>📍 Preferred Locations</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox"> New York</label>
                            <label><input type="checkbox"> California</label>
                            <label><input type="checkbox"> Florida</label>
                            <label><input type="checkbox"> Texas</label>
                        </div>
                    </div>
                    
                    <div class="preference-section">
                        <h3>🎯 Investment Goals</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox"> Personal Residence</label>
                            <label><input type="checkbox"> Investment/Rental</label>
                            <label><input type="checkbox"> Business Use</label>
                            <label><input type="checkbox"> Farming/Agriculture</label>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                <button class="btn-primary" onclick="savePreferences(this)">Save Preferences</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function savePreferences(button) {
    const form = button.closest('.preferences-form');
    const minBudget = parseFloat(form.querySelector('#minBudget').value);
    const maxBudget = parseFloat(form.querySelector('#maxBudget').value);
    const types = Array.from(form.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
    
    userInterests.budgetRange = { min: minBudget, max: maxBudget };
    userInterests.propertyTypes = types;
    saveUserInterests();
    
    showNotification('✓ Preferences saved! Now seeing recommended properties.');
    button.closest('.modal-overlay').remove();
}

// Set user interest
function setUserInterest(category, value, isMultiple = true) {
    if (isMultiple && Array.isArray(userInterests[category])) {
        const index = userInterests[category].indexOf(value);
        if (index > -1) {
            userInterests[category].splice(index, 1);
        } else {
            userInterests[category].push(value);
        }
    } else {
        userInterests[category] = value;
    }
    saveUserInterests();
    showNotification(`✨ Your ${category} updated!`);
    generateSmartRecommendations();
}

// Generate recommendations based on user interests
function generateSmartRecommendations() {
    const properties = document.querySelectorAll('.property-card');
    let matchingProperties = [];

    properties.forEach(prop => {
        let score = 0;
        
        // Check property type match
        const propType = prop.querySelector('.property-details span:last-child')?.textContent;
        if (userInterests.propertyTypes.length > 0) {
            userInterests.propertyTypes.forEach(type => {
                if (propType?.includes(type)) score += 30;
            });
        }
        
        // Check location match
        const propLocation = prop.querySelector('.location')?.textContent;
        if (userInterests.locations.length > 0) {
            userInterests.locations.forEach(loc => {
                if (propLocation?.includes(loc)) score += 30;
            });
        }
        
        // Check budget range match
        const priceText = prop.querySelector('.fair-price')?.textContent;
        const price = parseFloat(priceText?.replace(/[^\d.-]/g, ''));
        if (userInterests.budgetRange.min && userInterests.budgetRange.max) {
            if (price >= userInterests.budgetRange.min && price <= userInterests.budgetRange.max) {
                score += 40;
            }
        }
        
        if (score > 0) {
            matchingProperties.push({ prop, score });
        }
    });

    // Sort by match score
    matchingProperties.sort((a, b) => b.score - a.score);

    // Mark recommended properties
    properties.forEach(prop => prop.classList.remove('recommended'));
    matchingProperties.slice(0, 6).forEach(item => {
        item.prop.classList.add('recommended');
    });

    if (matchingProperties.length > 0) {
        showNotification(`🎯 Found ${matchingProperties.length} properties matching your interests!`);
    }
}

// ===== USER PREFERENCES MODAL =====
function openUserPreferencesModal() {
    const modal = `
        <div class="modal-overlay" onclick="closeModal()" id="preferencesModal">
            <div class="modal-content modern-modal" onclick="event.stopPropagation()">
                <div class="modal-header">
                    <h2>🎯 Your Real Estate Preferences</h2>
                    <p>Tell us what you're looking for - we'll find perfect matches!</p>
                    <button class="modal-close" onclick="closeModal()">✕</button>
                </div>

                <div class="modal-body preferences-form">
                    <!-- Budget Range -->
                    <div class="preference-section">
                        <h3>💰 Budget Range</h3>
                        <div class="budget-inputs">
                            <input type="number" id="budgetMin" placeholder="Min ($)" value="${userInterests.budgetRange.min || 0}">
                            <span>to</span>
                            <input type="number" id="budgetMax" placeholder="Max ($)" value="${userInterests.budgetRange.max || 10000000}">
                        </div>
                        <button class="btn-small" onclick="updateBudgetPreference()">Set Budget</button>
                    </div>

                    <!-- Property Types -->
                    <div class="preference-section">
                        <h3>🏠 Property Types</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox" value="Residential" onchange="setUserInterest('propertyTypes', this.value)" ${userInterests.propertyTypes.includes('Residential') ? 'checked' : ''}> Residential</label>
                            <label><input type="checkbox" value="Commercial" onchange="setUserInterest('propertyTypes', this.value)" ${userInterests.propertyTypes.includes('Commercial') ? 'checked' : ''}> Commercial</label>
                            <label><input type="checkbox" value="Agricultural" onchange="setUserInterest('propertyTypes', this.value)" ${userInterests.propertyTypes.includes('Agricultural') ? 'checked' : ''}> Agricultural</label>
                            <label><input type="checkbox" value="Investment" onchange="setUserInterest('propertyTypes', this.value)" ${userInterests.propertyTypes.includes('Investment') ? 'checked' : ''}> Investment</label>
                        </div>
                    </div>

                    <!-- Locations -->
                    <div class="preference-section">
                        <h3>📍 Preferred Locations</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox" value="Downtown" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Downtown') ? 'checked' : ''}> Downtown District</label>
                            <label><input type="checkbox" value="Suburban" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Suburban') ? 'checked' : ''}> Suburban Area</label>
                            <label><input type="checkbox" value="Rural" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Rural') ? 'checked' : ''}> Rural Region</label>
                            <label><input type="checkbox" value="Tech" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Tech') ? 'checked' : ''}> Tech Hub</label>
                            <label><input type="checkbox" value="Coastal" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Coastal') ? 'checked' : ''}> Coastal Area</label>
                            <label><input type="checkbox" value="Elite" onchange="setUserInterest('locations', this.value)" ${userInterests.locations.includes('Elite') ? 'checked' : ''}> Elite Community</label>
                        </div>
                    </div>

                    <!-- Investment Goals -->
                    <div class="preference-section">
                        <h3>🎯 Investment Goals</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox" value="Personal Use" onchange="setUserInterest('investmentGoals', this.value)" ${userInterests.investmentGoals.includes('Personal Use') ? 'checked' : ''}> Personal Use</label>
                            <label><input type="checkbox" value="Rental Income" onchange="setUserInterest('investmentGoals', this.value)" ${userInterests.investmentGoals.includes('Rental Income') ? 'checked' : ''}> Rental Income</label>
                            <label><input type="checkbox" value="Long-term Investment" onchange="setUserInterest('investmentGoals', this.value)" ${userInterests.investmentGoals.includes('Long-term Investment') ? 'checked' : ''}> Long-term Investment</label>
                            <label><input type="checkbox" value="Short-term Flip" onchange="setUserInterest('investmentGoals', this.value)" ${userInterests.investmentGoals.includes('Short-term Flip') ? 'checked' : ''}> Short-term Flip</label>
                        </div>
                    </div>

                    <!-- Amenities -->
                    <div class="preference-section">
                        <h3>✨ Key Amenities</h3>
                        <div class="checkbox-group">
                            <label><input type="checkbox" value="Schools" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Schools') ? 'checked' : ''}> Good Schools</label>
                            <label><input type="checkbox" value="Shopping" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Shopping') ? 'checked' : ''}> Shopping Malls</label>
                            <label><input type="checkbox" value="Hospitals" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Hospitals') ? 'checked' : ''}> Hospitals</label>
                            <label><input type="checkbox" value="Parks" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Parks') ? 'checked' : ''}> Parks & Recreation</label>
                            <label><input type="checkbox" value="Transport" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Transport') ? 'checked' : ''}> Public Transport</label>
                            <label><input type="checkbox" value="Restaurants" onchange="setUserInterest('amenities', this.value)" ${userInterests.amenities.includes('Restaurants') ? 'checked' : ''}> Dining & Entertainment</label>
                        </div>
                    </div>
                </div>

                <div class="modal-footer">
                    <button class="btn-secondary" onclick="closeModal()">Close</button>
                    <button class="btn-primary" onclick="generateSmartRecommendations(); closeModal();">Find Matches 🎯</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modal);
    document.getElementById('preferencesModal').style.display = 'flex';
}

function updateBudgetPreference() {
    const min = parseFloat(document.getElementById('budgetMin').value) || 0;
    const max = parseFloat(document.getElementById('budgetMax').value) || Infinity;
    userInterests.budgetRange = { min, max };
    saveUserInterests();
    showNotification(`💰 Budget range updated: $${min.toLocaleString()} - $${max.toLocaleString()}`);
}

function closeModal() {
    const modal = document.getElementById('preferencesModal');
    if (modal) modal.remove();
}

// Load interests on page load
loadUserInterests();

const darkModeToggle = document.getElementById('darkModeToggle');
const htmlElement = document.documentElement;

// Initialize dark mode from localStorage
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

// Close mobile menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            e.preventDefault();
            targetSection.scrollIntoView({ behavior: 'smooth' });
            updateActiveLink(link);
        }
    });
});

// ===== Active Link Highlighting on Scroll =====
function updateActiveLink(link) {
    navLinks.forEach(navLink => navLink.classList.remove('active'));
    link.classList.add('active');
}

window.addEventListener('scroll', () => {
    let currentSection = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// ===== Smooth Scrolling for All Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== Hero Buttons - Buy/Sell Land =====
const buyBtn = document.querySelector('.cta-btn.primary');
const sellBtn = document.querySelector('.cta-btn.secondary');

buyBtn.addEventListener('click', () => {
    showAlert('🔍 Browse Properties', 'Browse our featured fair-priced properties and find your perfect investment!\n\nCompare prices and save thousands on your purchase.\n\nScroll down to see Featured Properties with real images!', () => {
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });
});

sellBtn.addEventListener('click', () => {
    showAlert('📢 List Your Property', 'Ready to sell your property at a FAIR PRICE?\n\n💰 Low Commission: Only 2-5% vs 25-30% with brokers\n📍 Wider Reach: Get offers from thousands of buyers\n⚡ Quick Process: Sell in days, not months\n\n📧 Email: support@landhub.com\n📞 Phone: +1 (800) LAND-HUB\n\nOur agents will value your property fairly and contact you within 24 hours!', null);
});

// ===== NEW FEATURE: Property Favorites System =====
let favorites = JSON.parse(localStorage.getItem('landHubFavorites')) || [];
let comparisonMode = false;
let selectedForComparison = new Set();

function toggleFavorite(propertyId) {
    if (favorites.includes(propertyId)) {
        favorites = favorites.filter(id => id !== propertyId);
    } else {
        favorites.push(propertyId);
    }
    localStorage.setItem('landHubFavorites', JSON.stringify(favorites));
    updateFavoriteCount();
    updateFavoriteButtons();
    showNotification(`Property ${favorites.includes(propertyId) ? 'added to' : 'removed from'} favorites`);
}

function updateFavoriteCount() {
    const favCount = document.getElementById('favCount');
    if (favCount) {
        favCount.textContent = `(${favorites.length})`;
    }
}

function updateFavoriteButtons() {
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        const propId = btn.dataset.propertyId;
        if (favorites.includes(propId)) {
            btn.classList.add('active');
            btn.textContent = '❤️';
        } else {
            btn.classList.remove('active');
            btn.textContent = '🤍';
        }
    });
}

function showFavorites() {
    if (favorites.length === 0) {
        showAlert('❤️ No Favorites Yet', 'Start adding your favorite properties to view them here!', null);
        return;
    }
    const favList = favorites.join(', ');
    showAlert('❤️ Your Favorite Properties', `You have ${favorites.length} favorite properties saved.\n\nProperty IDs: ${favList}\n\nView your favorites in the properties section!`, null);
}

// ===== NEW FEATURE: Comparison Mode =====
function toggleComparisonMode() {
    comparisonMode = !comparisonMode;
    const panel = document.getElementById('comparisonPanel');
    const compareBtn = document.getElementById('compareBtn');
    
    if (comparisonMode) {
        panel.style.display = 'flex';
        compareBtn.classList.add('active');
        document.querySelectorAll('.property-card').forEach(card => {
            card.classList.add('comparison-enabled');
        });
        showNotification('✨ Comparison mode activated! Select properties to compare');
    } else {
        closeComparisonMode();
    }
}

function closeComparisonMode() {
    comparisonMode = false;
    selectedForComparison.clear();
    const panel = document.getElementById('comparisonPanel');
    const compareBtn = document.getElementById('compareBtn');
    
    panel.style.display = 'none';
    compareBtn.classList.remove('active');
    document.querySelectorAll('.property-card').forEach(card => {
        card.classList.remove('comparison-enabled');
        card.querySelector('.comparison-checkbox').checked = false;
    });
    updateComparisonCount();
}

function togglePropertyForComparison(propertyId, event) {
    event.stopPropagation();
    if (selectedForComparison.has(propertyId)) {
        selectedForComparison.delete(propertyId);
    } else {
        if (selectedForComparison.size < 3) {
            selectedForComparison.add(propertyId);
        } else {
            showNotification('⚠️ You can compare up to 3 properties');
            return;
        }
    }
    updateComparisonCount();
}

function updateComparisonCount() {
    const compareCount = document.getElementById('compareCount');
    const selectedCount = document.getElementById('selectedCount');
    const viewBtn = document.getElementById('viewCompareBtn');
    
    if (compareCount) compareCount.textContent = `(${selectedForComparison.size})`;
    if (selectedCount) selectedCount.textContent = `${selectedForComparison.size} properties selected`;
    if (viewBtn && selectedForComparison.size > 1) {
        viewBtn.style.display = 'inline-block';
    } else if (viewBtn) {
        viewBtn.style.display = 'none';
    }
}

function viewComparison() {
    if (selectedForComparison.size < 2) {
        showNotification('⚠️ Select at least 2 properties to compare');
        return;
    }
    const propIds = Array.from(selectedForComparison).join(', ');
    showAlert('📊 Property Comparison', `Comparing ${selectedForComparison.size} properties:\n${propIds}\n\nDetailed comparison table loading...`, () => {
        document.getElementById('neighborhood-comparison-section').scrollIntoView({ behavior: 'smooth' });
    });
}

// ===== NEW FEATURE: View Toggle (Grid/List) =====
function switchView(viewType) {
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    const container = document.getElementById('propertiesContainer');
    const grid = document.getElementById('propertiesGrid');
    
    document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
    
    if (viewType === 'grid') {
        gridBtn.classList.add('active');
        grid.className = 'properties-grid';
        container.className = 'properties-container grid-view';
    } else {
        listBtn.classList.add('active');
        grid.className = 'properties-list';
        container.className = 'properties-container list-view';
    }
}

// ===== NEW FEATURE: Sort Properties =====
function sortProperties(sortBy) {
    const cards = Array.from(document.querySelectorAll('.property-card'));
    const grid = document.getElementById('propertiesGrid');
    
    cards.sort((a, b) => {
        switch(sortBy) {
            case 'price-low':
                const priceA = parseFloat(a.querySelector('.fair-price').textContent.replace(/[^\d.-]/g, ''));
                const priceB = parseFloat(b.querySelector('.fair-price').textContent.replace(/[^\d.-]/g, ''));
                return priceA - priceB;
            case 'price-high':
                const priceA2 = parseFloat(a.querySelector('.fair-price').textContent.replace(/[^\d.-]/g, ''));
                const priceB2 = parseFloat(b.querySelector('.fair-price').textContent.replace(/[^\d.-]/g, ''));
                return priceB2 - priceA2;
            case 'newest':
                return cards.indexOf(b) - cards.indexOf(a);
            default:
                return 0;
        }
    });
    
    grid.innerHTML = '';
    cards.forEach(card => grid.appendChild(card));
    showNotification(`📊 Properties sorted by ${sortBy.replace('-', ' ')}`);
}

// ===== NEW FEATURE: Filter by Type =====
function filterByType(type) {
    const cards = document.querySelectorAll('.property-card');
    let visibleCount = 0;
    
    // Update active filter tag
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.classList.remove('active');
        if (tag.dataset.filter === type) {
            tag.classList.add('active');
        }
    });
    
    cards.forEach(card => {
        if (type === 'all') {
            card.style.display = 'block';
            visibleCount++;
        } else {
            const cardType = card.querySelector('.property-details span:last-child')?.textContent.toLowerCase() || '';
            if (cardType.includes(type)) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        }
    });
    
    const emptyState = document.getElementById('emptyState');
    if (visibleCount === 0 && emptyState) {
        emptyState.style.display = 'block';
    } else if (emptyState) {
        emptyState.style.display = 'none';
    }
    
    showNotification(`📍 Showing ${visibleCount} properties`);
}

function resetFilters() {
    filterByType('all');
    document.getElementById('sortBy').value = '';
    showNotification('✨ Filters reset');
}

// ===== NEW FEATURE: Notification System =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== Initialize Favorites Count =====
document.addEventListener('DOMContentLoaded', function() {
    updateFavoriteCount();
});

// ===== NEW FEATURE: Investment Calculator =====
async function loadAndDisplayProperties() {
    try {
        const response = await fetch(`${API_URL}/properties`);
        const result = await response.json();

        if (result.success && result.data.length > 0) {
            const propertiesGrid = document.querySelector('.properties-grid');
            if (propertiesGrid) {
                propertiesGrid.innerHTML = ''; // Clear existing
                result.data.forEach(property => {
                    const propertyCard = createPropertyCard(property);
                    propertiesGrid.appendChild(propertyCard);
                });
            }
        }
    } catch (error) {
        console.error('Error loading properties:', error);
    }
}

// Create property card element with backend data
function createPropertyCard(property) {
    const savings = property.originalPrice - property.fairPrice;
    const mainImage = property.images && property.images.length > 0 ? property.images[0] : 'https://via.placeholder.com/500x400?text=No+Image';
    const isFavorite = favorites.includes(property.id);
    
    const card = document.createElement('div');
    card.className = 'property-card';
    card.setAttribute('data-property-id', property.id);
    
    const checkboxHTML = comparisonMode ? `
        <label class="comparison-checkbox-label">
            <input type="checkbox" class="comparison-checkbox" onclick="togglePropertyForComparison('${property.id}', event)">
            <span>Compare</span>
        </label>
    ` : '';
    
    card.innerHTML = `
        <div class="property-image-container">
            <img src="${mainImage}" alt="${property.title}" class="property-image" style="width: 100%; height: 250px; object-fit: cover;">
            <div class="image-gallery-indicator">${property.images ? property.images.length : 1} 📸</div>
            
            <!-- Favorite Button -->
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                    data-property-id="${property.id}"
                    onclick="toggleFavorite('${property.id}'); event.stopPropagation();"
                    title="Add to favorites">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
            
            <!-- Comparison Checkbox (appears in comparison mode) -->
            ${checkboxHTML}
        </div>
        
        <div class="property-info">
            <div class="price-badge">
                <span class="original-price">$${property.originalPrice}</span>
                <span class="fair-price">$${property.fairPrice}</span>
            </div>
            <h3>${property.title}</h3>
            <p class="location">📍 ${property.location}</p>
            <p class="location-details">
                <strong>${locationDetails[property.location]?.city}, ${locationDetails[property.location]?.state}</strong><br>
                <span style="font-size: 0.85rem; color: var(--text-secondary);">
                    ${locationDetails[property.location]?.address}<br>
                    ZIP: ${locationDetails[property.location]?.zipcode}
                </span>
            </p>
            <div class="property-details">
                <span>📐 ${property.size}</span>
                <span>🏢 ${property.type}</span>
            </div>
            <p class="savings">💰 You save: $${savings}</p>
            <p class="property-description">${property.description}</p>
            
            <div class="property-actions">
                <button class="property-btn" onclick="showPropertyDetails('${property.id}')">View Details</button>
                <button class="property-btn-secondary" onclick="contactSeller('${property.id}')" title="Contact seller">📞 Contact</button>
            </div>
        </div>
    `;
    return card;
}

// New function: Contact Seller
function contactSeller(propertyId) {
    showAlert('📞 Contact Seller', 
        `Property ID: ${propertyId}\n\n` +
        `Seller Contact Options:\n\n` +
        `📧 Email: seller@landhub.com\n` +
        `📞 Phone: +1 (800) LAND-HUB\n` +
        `💬 WhatsApp: Available 24/7\n` +
        `🕐 Call Timing: 9 AM - 9 PM\n\n` +
        `Message us with this Property ID to get quick responses!`,
        () => {
            showNotification('✉️ Seller contact info copied to clipboard');
        }
    );

// Show property details with images
function showPropertyDetails(propertyId) {
    fetch(`${API_URL}/properties/${propertyId}`)
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                const property = result.data;
                const savings = property.originalPrice - property.fairPrice;
                const imageGallery = property.images && property.images.length > 0 
                    ? `\n📸 Images: ${property.images.length} photos available`
                    : '';
                
                const locDetails = locationDetails[property.location];
                
                const message = `
📍 ${property.title}

🌍 LOCATION DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Area: ${locDetails?.name} | ${locDetails?.city}, ${locDetails?.state}
Address: ${locDetails?.address}
ZIP Code: ${locDetails?.zipcode}
Country: ${locDetails?.country}
Coordinates: [${locDetails?.coordinates[0]}, ${locDetails?.coordinates[1]}]

💰 PRICING DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Original Price: $${property.originalPrice}
Fair Price: $${property.fairPrice}
You Save: $${savings} (${Math.round(savings/property.originalPrice*100)}% off!)${imageGallery}

📊 PROPERTY DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Size: ${property.size}
Type: ${property.type}
Description: ${property.description}

📍 NEARBY AMENITIES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${property.amenities.map(a => `   ✓ ${a}`).join('\n')}

👤 SELLER INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name: ${property.seller.name}
Email: ${property.seller.email}
Phone: ${property.seller.phone}

✅ WHY LANDHUB FAIR PRICE?
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ No hidden charges
✓ Market-based AI valuation
✓ Direct seller connection
✓ Legal support included
✓ Fast closing process
✓ Transparent pricing

👉 Ready to schedule a viewing?
Contact the seller using the information above!`;
                
                showAlert('Property Details - Complete Information', message, null);
            }
        })
        .catch(error => console.error('Error loading property details:', error));
}

// ===== Custom Alert Function =====
function showAlert(title, message, callback) {
    const fullMessage = `${title}\n\n${message}`;
    alert(fullMessage);
    if (callback) callback();
}

// ===== Location Card Interactions =====
const locationCards = document.querySelectorAll('.location-card');
locationCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 40px rgba(99, 102, 241, 0.25)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'var(--shadow)';
    });
});

// ===== Scroll Animation for Elements =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe property cards after they are loaded
window.addEventListener('load', () => {
    const propertyCards = document.querySelectorAll('.property-card');
    propertyCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
});

// Observe feature items
const featureItems = document.querySelectorAll('.solution-item');
featureItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.animationDelay = `${index * 0.1}s`;
    observer.observe(item);
});

// ===== NEIGHBORHOOD RESEARCH HANDLER =====

// Handle neighborhood search form submission
function handleNeighborhoodSearch(event) {
    event.preventDefault();
    
    const filters = {
        minScore: document.querySelector('#minScore').value ? parseFloat(document.querySelector('#minScore').value) : null,
        maxCrimeRate: document.querySelector('#maxCrimeRate').value ? parseFloat(document.querySelector('#maxCrimeRate').value) : null,
        minAirQuality: document.querySelector('#minAirQuality').value ? parseInt(document.querySelector('#minAirQuality').value) : null,
        schoolRating: document.querySelector('#schoolRating').value ? parseFloat(document.querySelector('#schoolRating').value) : null,
        waterAvailability: document.querySelector('#waterAvailability').value || null
    };
    
    // Remove null values
    Object.keys(filters).forEach(key => filters[key] === null && delete filters[key]);
    
    console.log('🔍 Searching neighborhoods with filters:', filters);
    searchNeighborhoods(filters);
    
    return false;
}

// ===== NEW FEATURE: Investment Calculator =====
function calculateCosts() {
    const propertyPrice = parseFloat(document.getElementById('propertyPrice').value) || 0;
    const brokerCommission = parseFloat(document.getElementById('brokerCommission').value) || 25;
    
    const brokerCost = propertyPrice * (brokerCommission / 100);
    const landHubCost = propertyPrice * 0.05;
    const savings = brokerCost - landHubCost;
    
    document.getElementById('brokerCost').textContent = `₹${brokerCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('landHubCost').textContent = `₹${landHubCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('yourSavings').textContent = `₹${savings.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    
    document.getElementById('costResults').style.display = 'block';
    
    showAlert('💰 Savings Calculated!', `By using LandHub instead of traditional brokers:\n\nTraditional Cost: ₹${brokerCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}\nLandHub Cost: ₹${landHubCost.toLocaleString('en-IN', {maximumFractionDigits: 0})}\n\nYou Save: ₹${savings.toLocaleString('en-IN', {maximumFractionDigits: 0})}`, null);
}

function calculateMortgage() {
    const loanAmount = parseFloat(document.getElementById('loanAmount').value) || 0;
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;
    const loanTenure = parseInt(document.getElementById('loanTenure').value) || 1;
    
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTenure * 12;
    
    let monthlyEMI;
    if (monthlyRate === 0) {
        monthlyEMI = loanAmount / numberOfPayments;
    } else {
        monthlyEMI = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                     (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }
    
    const totalPayable = monthlyEMI * numberOfPayments;
    const totalInterest = totalPayable - loanAmount;
    
    document.getElementById('monthlyEMI').textContent = `₹${monthlyEMI.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('totalPayable').textContent = `₹${totalPayable.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    document.getElementById('totalInterest').textContent = `₹${totalInterest.toLocaleString('en-IN', {maximumFractionDigits: 0})}`;
    
    document.getElementById('mortgageResults').style.display = 'block';
    
    showAlert('📊 Mortgage Calculated!', `Monthly EMI: ₹${monthlyEMI.toLocaleString('en-IN', {maximumFractionDigits: 0})}\nTotal Amount: ₹${totalPayable.toLocaleString('en-IN', {maximumFractionDigits: 0})}\nTotal Interest: ₹${totalInterest.toLocaleString('en-IN', {maximumFractionDigits: 0})}`, null);
}

// ===== NEW FEATURE: Expert Consultation Booking =====
function bookConsultation(type) {
    const consultationTypes = {
        'valuation': '🏠 Property Valuation',
        'legal': '⚖️ Legal Guidance',
        'investment': '📊 Investment Strategy',
        'neighborhood': '🏘️ Neighborhood Analysis'
    };
    
    showAlert(`Book ${consultationTypes[type]} Consultation`, 
        `We'll connect you with an expert for ${consultationTypes[type].toLowerCase()}.\n\nOur experts are available:\n✓ Monday - Friday: 9 AM - 6 PM\n✓ Saturday: 10 AM - 4 PM\n\nBook your free consultation today!\n\n📞 Call: +1 (800) LAND-HUB\n📧 Email: experts@landhub.com`, 
        () => window.location.href = 'signup.html');
}

// ===== NEW FEATURE: Advanced Property Search =====
function performAdvancedSearch() {
    const propertyType = document.getElementById('propertyType').value;
    const minPrice = document.getElementById('minPrice').value;
    const maxPrice = document.getElementById('maxPrice').value;
    const minArea = document.getElementById('minArea').value;
    const maxArea = document.getElementById('maxArea').value;
    const location = document.getElementById('location').value;
    
    let searchMessage = '🔍 Searching for properties with filters:\n\n';
    if (propertyType) searchMessage += `Property Type: ${propertyType}\n`;
    if (minPrice || maxPrice) searchMessage += `Price: ₹${minPrice || '0'} - ₹${maxPrice || '∞'}\n`;
    if (minArea || maxArea) searchMessage += `Area: ${minArea || '0'} - ${maxArea || '∞'} sq ft\n`;
    if (location) searchMessage += `Location: ${location}\n`;
    
    showAlert('Search Results', searchMessage + '\nShowing matching properties below...', () => {
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });
}

function resetAdvancedSearch() {
    document.getElementById('advancedSearchForm').reset();
    showAlert('Filters Reset', 'All search filters have been cleared.', null);
}

// ===== NEW FEATURE: Newsletter Signup =====
function subscribeNewsletter(event) {
    event.preventDefault();
    
    const email = event.target.querySelector('input[type="email"]').value;
    
    showAlert('✅ Subscription Confirmed', 
        `Thank you for subscribing to LandHub!\n\nWe'll send you:\n📧 Weekly property listings\n📊 Market insights & trends\n💡 Expert tips & advice\n🎯 Special offers\n\nCheck your email: ${email}`, 
        () => event.target.reset());
}

// ===== Page Load & Initialization =====
document.addEventListener('DOMContentLoaded', function() {
    loadAndDisplayProperties();
    checkAPIConnection();
});

// Check if backend API is running
async function checkAPIConnection() {
    try {
        const response = await fetch(`${API_URL}/health`);
        const result = await response.json();
        if (result.success) {
            console.log('✅ Backend API Connected');
            console.log(`📊 Properties: ${result.properties}, Neighborhoods: ${result.neighborhoods}, Users: ${result.users}, Inquiries: ${result.inquiries}`);
        }
    } catch (error) {
        console.warn('⚠️ Backend API not connected. Make sure to run: npm install && npm start');
    }
}

checkAPIConnection();

console.log('🏠 LandHub Frontend Loaded Successfully!');
console.log('📱 Features: Responsive Design, Smooth Scrolling, Interactive Navbar');
console.log('🗺️ Maps: Interactive location maps with property markers');
console.log('🏘️ Neighborhoods: Comprehensive research data with schools, safety, air quality');
console.log('💰 Calculator: Investment & Mortgage calculators for smart planning');
console.log('🎯 Expert Consultation: Book sessions with real estate experts');
console.log('🔍 Advanced Search: Find properties with detailed filters');
console.log('📧 Newsletter: Subscribe to market insights and property updates');
console.log('🔗 API: Connected to backend for real-time property and neighborhood data');

// ===== Smooth Page Load Animations =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});