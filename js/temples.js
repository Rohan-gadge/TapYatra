// Temples Page JavaScript

// Temple data for filtering and display
const templesData = [
    {
        id: 'golden-temple',
        name: 'Golden Temple (Harmandir Sahib)',
        location: 'Amritsar, Punjab, India',
        region: 'north',
        deity: 'sikh',
        category: 'pilgrimage',
        rating: 4.9,
        description: 'The holiest Gurdwara of Sikhism, known for its stunning golden architecture and spiritual serenity.',
        tags: ['Most Sacred', 'Architecture', 'Pilgrimage'],
        image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 31.6200, lng: 74.8765 },
        timings: '24 Hours',
        entry: 'Free',
        facilities: ['Free Langar', 'Accommodation', 'Parking'],
        bestTime: 'October to March'
    },
    {
        id: 'kashi-vishwanath',
        name: 'Kashi Vishwanath Temple',
        location: 'Varanasi, Uttar Pradesh, India',
        region: 'north',
        deity: 'shiva',
        category: 'ancient',
        rating: 4.8,
        description: 'One of the twelve Jyotirlingas dedicated to Lord Shiva, located in the spiritual capital of India.',
        tags: ['Jyotirlinga', 'Ancient', 'Lord Shiva'],
        image: 'https://images.unsplash.com/photo-1605106715994-18d3fecffb98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 25.3109, lng: 83.0107 },
        timings: '3:00 AM - 11:00 PM',
        entry: 'Free',
        facilities: ['Prasad Counter', 'Book Store', 'Shoe Stand'],
        bestTime: 'October to March'
    },
    {
        id: 'meenakshi-temple',
        name: 'Meenakshi Amman Temple',
        location: 'Madurai, Tamil Nadu, India',
        region: 'south',
        deity: 'devi',
        category: 'architectural',
        rating: 4.9,
        description: 'A historic Hindu temple with stunning Dravidian architecture and colorful gopurams.',
        tags: ['Architecture Marvel', 'Goddess Devi', 'Dravidian'],
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 9.9195, lng: 78.1193 },
        timings: '5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM',
        entry: 'Free (Special Darshan: ₹50)',
        facilities: ['Audio Guide', 'Museum', 'Photography'],
        bestTime: 'October to April'
    },
    {
        id: 'jagannath-puri',
        name: 'Jagannath Temple',
        location: 'Puri, Odisha, India',
        region: 'east',
        deity: 'vishnu',
        category: 'pilgrimage',
        rating: 4.7,
        description: 'Famous for the annual Rath Yatra, one of the Char Dham pilgrimage sites.',
        tags: ['Char Dham', 'Lord Vishnu', 'Rath Yatra'],
        image: 'https://images.unsplash.com/photo-1541553135279-91cc0b0e3c38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 19.8047, lng: 85.8314 },
        timings: '5:00 AM - 12:00 PM, 6:30 PM - 9:00 PM',
        entry: 'Free',
        facilities: ['Prasad', 'Mahaprasad', 'Accommodation'],
        bestTime: 'October to February'
    },
    {
        id: 'tirupati-balaji',
        name: 'Tirupati Balaji Temple',
        location: 'Tirumala, Andhra Pradesh, India',
        region: 'south',
        deity: 'vishnu',
        category: 'popular',
        rating: 4.8,
        description: 'One of the richest temples in the world, dedicated to Lord Venkateswara.',
        tags: ['Most Visited', 'Lord Vishnu', 'Richest Temple'],
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 13.6833, lng: 79.3500 },
        timings: '2:30 AM - 1:00 AM',
        entry: 'Free (Special Darshan: ₹300-₹10,000)',
        facilities: ['Online Booking', 'Accommodation', 'Food Courts'],
        bestTime: 'September to February'
    },
    {
        id: 'somnath-temple',
        name: 'Somnath Temple',
        location: 'Somnath, Gujarat, India',
        region: 'west',
        deity: 'shiva',
        category: 'ancient',
        rating: 4.6,
        description: 'First among the twelve Jyotirlinga shrines of Shiva, rebuilt multiple times.',
        tags: ['First Jyotirlinga', 'Lord Shiva', 'Historical'],
        image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 20.8880, lng: 70.4017 },
        timings: '6:00 AM - 9:00 PM',
        entry: 'Free',
        facilities: ['Sound and Light Show', 'Museum', 'Beach View'],
        bestTime: 'October to March'
    }
];

// Additional temples for load more functionality
const additionalTemples = [
    {
        id: 'kedarnath',
        name: 'Kedarnath Temple',
        location: 'Kedarnath, Uttarakhand, India',
        region: 'north',
        deity: 'shiva',
        category: 'pilgrimage',
        rating: 4.9,
        description: 'One of the twelve Jyotirlingas, located in the Himalayas at an altitude of 3,583 meters.',
        tags: ['Char Dham', 'Jyotirlinga', 'Himalayan'],
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 30.7346, lng: 79.0669 },
        timings: 'May to October (Seasonal)',
        entry: 'Free',
        facilities: ['Helicopter Service', 'Medical Aid', 'Pony Service'],
        bestTime: 'May to June, September to October'
    },
    {
        id: 'siddhivinayak',
        name: 'Siddhivinayak Temple',
        location: 'Mumbai, Maharashtra, India',
        region: 'west',
        deity: 'ganesha',
        category: 'popular',
        rating: 4.5,
        description: 'One of the most famous Ganesha temples in India, visited by millions of devotees.',
        tags: ['Lord Ganesha', 'Mumbai Icon', 'Most Visited'],
        image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
        coordinates: { lat: 19.0176, lng: 72.8310 },
        timings: '5:30 AM - 11:40 PM',
        entry: 'Free (VIP Darshan: ₹21)',
        facilities: ['Online Booking', 'Prasad Counter', 'Parking'],
        bestTime: 'Throughout the year'
    }
];

let currentTemples = [...templesData];
let allTemples = [...templesData, ...additionalTemples];
let displayedTemples = 6;

// Initialize Temples Page
function initTemplesPage() {
    initSearch();
    initFilters();
    initTempleGrid();
    initLoadMore();
    initFavorites();
    initViewDetails();
    initDirections();
    
    console.log('Temples page initialized successfully!');
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('temple-search');
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchInput) {
        let searchTimeout;
        
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                performTempleSearch(e.target.value);
            }, 300); // Debounce search
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performTempleSearch(e.target.value);
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput ? searchInput.value : '';
            performTempleSearch(query);
        });
    }
}

function performTempleSearch(query) {
    if (!query.trim()) {
        currentTemples = [...templesData];
        renderTemples();
        return;
    }
    
    const searchTerm = query.toLowerCase();
    currentTemples = allTemples.filter(temple => 
        temple.name.toLowerCase().includes(searchTerm) ||
        temple.location.toLowerCase().includes(searchTerm) ||
        temple.description.toLowerCase().includes(searchTerm) ||
        temple.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    renderTemples();
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Found ${currentTemples.length} temples matching "${query}"`, 'info');
    }
}

// Filter Functionality
function initFilters() {
    const locationFilter = document.getElementById('location-filter');
    const deityFilter = document.getElementById('deity-filter');
    const categoryFilter = document.getElementById('category-filter');
    
    [locationFilter, deityFilter, categoryFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function applyFilters() {
    const locationValue = document.getElementById('location-filter')?.value || '';
    const deityValue = document.getElementById('deity-filter')?.value || '';
    const categoryValue = document.getElementById('category-filter')?.value || '';
    
    currentTemples = allTemples.filter(temple => {
        const matchesLocation = !locationValue || temple.region === locationValue;
        const matchesDeity = !deityValue || temple.deity === deityValue;
        const matchesCategory = !categoryValue || temple.category === categoryValue;
        
        return matchesLocation && matchesDeity && matchesCategory;
    });
    
    renderTemples();
    
    const activeFiltersCount = [locationValue, deityValue, categoryValue].filter(v => v).length;
    if (activeFiltersCount > 0 && window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Applied ${activeFiltersCount} filter(s). Showing ${currentTemples.length} temples.`, 'info');
    }
}

// Temple Grid Rendering
function initTempleGrid() {
    renderTemples();
}

function renderTemples() {
    const templeGrid = document.getElementById('temple-grid');
    if (!templeGrid) return;
    
    // Show loading state
    templeGrid.innerHTML = '<div class="loading-grid">Loading temples...</div>';
    
    setTimeout(() => {
        if (currentTemples.length === 0) {
            templeGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h3>No temples found</h3>
                    <p>Try adjusting your search or filter criteria</p>
                    <button class="btn" onclick="clearAllFilters()">Clear All Filters</button>
                </div>
            `;
            return;
        }
        
        const templesToShow = currentTemples.slice(0, displayedTemples);
        templeGrid.innerHTML = templesToShow.map(temple => createTempleCard(temple)).join('');
        
        // Update load more button visibility
        updateLoadMoreButton();
        
        // Re-initialize event listeners for new cards
        initCardEventListeners();
        
    }, 500);
}

function createTempleCard(temple) {
    const isFavorited = isTempleFavorited(temple.id);
    const heartClass = isFavorited ? 'fas' : 'far';
    const favoriteClass = isFavorited ? 'favorited' : '';
    
    return `
        <div class="temple-card-detailed" data-temple="${temple.id}">
            <div class="temple-image">
                <img src="${temple.image}" alt="${temple.name}" loading="lazy" />
                <div class="temple-overlay">
                    <button class="view-details-btn" data-temple-id="${temple.id}">
                        View Details
                    </button>
                </div>
                <div class="temple-rating-overlay">
                    <i class="fas fa-star"></i>
                    <span>${temple.rating}</span>
                </div>
            </div>
            <div class="temple-content">
                <div class="temple-header">
                    <h3>${temple.name}</h3>
                    <div class="temple-rating">
                        <i class="fas fa-star"></i>
                        <span>${temple.rating}</span>
                    </div>
                </div>
                <p class="temple-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${temple.location}
                </p>
                <p class="temple-description">
                    ${temple.description}
                </p>
                <div class="temple-info">
                    <div class="temple-info-item">
                        <i class="fas fa-clock"></i>
                        <span>${temple.timings}</span>
                    </div>
                    <div class="temple-info-item">
                        <i class="fas fa-ticket-alt"></i>
                        <span>${temple.entry}</span>
                    </div>
                </div>
                <div class="temple-tags">
                    ${temple.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="temple-actions">
                    <button class="btn-action directions-btn" data-temple-id="${temple.id}">
                        <i class="fas fa-directions"></i>
                        Get Directions
                    </button>
                    <button class="btn-action events-btn" data-temple-id="${temple.id}">
                        <i class="fas fa-calendar"></i>
                        View Events
                    </button>
                    <button class="btn-action favorite-btn ${favoriteClass}" data-temple-id="${temple.id}">
                        <i class="${heartClass} fa-heart"></i>
                    </button>
                    <button class="btn-action share-btn" data-temple-id="${temple.id}">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function initCardEventListeners() {
    // View Details buttons
    document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templeId = btn.getAttribute('data-temple-id');
            showTempleDetails(templeId);
        });
    });
    
    // Directions buttons
    document.querySelectorAll('.directions-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templeId = btn.getAttribute('data-temple-id');
            getDirections(templeId);
        });
    });
    
    // Events buttons
    document.querySelectorAll('.events-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templeId = btn.getAttribute('data-temple-id');
            viewTempleEvents(templeId);
        });
    });
    
    // Favorite buttons
    document.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templeId = btn.getAttribute('data-temple-id');
            toggleFavorite(templeId, btn);
        });
    });
    
    // Share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const templeId = btn.getAttribute('data-temple-id');
            shareTemple(templeId);
        });
    });
    
    // Temple card click
    document.querySelectorAll('.temple-card-detailed').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.temple-actions')) {
                const templeId = card.getAttribute('data-temple');
                showTempleDetails(templeId);
            }
        });
    });
}

// Load More Functionality
function initLoadMore() {
    const loadMoreBtn = document.getElementById('load-more');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreTemples);
    }
}

function loadMoreTemples() {
    const loadMoreBtn = document.getElementById('load-more');
    
    if (loadMoreBtn && window.TapYatra && window.TapYatra.showLoading) {
        const originalText = loadMoreBtn.innerHTML;
        window.TapYatra.showLoading(loadMoreBtn);
        
        setTimeout(() => {
            displayedTemples += 6;
            renderTemples();
            
            if (window.TapYatra && window.TapYatra.hideLoading) {
                window.TapYatra.hideLoading(loadMoreBtn, originalText);
            }
        }, 1000);
    }
}

function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('load-more');
    const loadMoreSection = document.querySelector('.load-more-section');
    
    if (loadMoreSection) {
        if (currentTemples.length <= displayedTemples) {
            loadMoreSection.style.display = 'none';
        } else {
            loadMoreSection.style.display = 'block';
            if (loadMoreBtn) {
                const remaining = currentTemples.length - displayedTemples;
                loadMoreBtn.innerHTML = `
                    Load ${Math.min(6, remaining)} More Temples
                    <i class="fas fa-chevron-down"></i>
                `;
            }
        }
    }
}

// Temple Details Modal
function showTempleDetails(templeId) {
    const temple = allTemples.find(t => t.id === templeId);
    if (!temple) return;
    
    const modal = createTempleModal(temple);
    document.body.appendChild(modal);
    
    // Animate modal appearance
    setTimeout(() => modal.classList.add('active'), 10);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    [closeBtn, overlay].forEach(element => {
        if (element) {
            element.addEventListener('click', () => closeModal(modal));
        }
    });
    
    // Escape key to close
    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

function createTempleModal(temple) {
    const modal = document.createElement('div');
    modal.className = 'temple-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-header">
                <img src="${temple.image}" alt="${temple.name}" />
                <div class="modal-header-info">
                    <h2>${temple.name}</h2>
                    <p class="modal-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${temple.location}
                    </p>
                    <div class="modal-rating">
                        <div class="stars">
                            ${generateStars(temple.rating)}
                        </div>
                        <span>${temple.rating} (${Math.floor(Math.random() * 5000) + 1000} reviews)</span>
                    </div>
                </div>
            </div>
            <div class="modal-body">
                <div class="modal-section">
                    <h3>About</h3>
                    <p>${temple.description}</p>
                </div>
                <div class="modal-section">
                    <h3>Temple Information</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <i class="fas fa-clock"></i>
                            <div>
                                <strong>Timings</strong>
                                <span>${temple.timings}</span>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-ticket-alt"></i>
                            <div>
                                <strong>Entry Fee</strong>
                                <span>${temple.entry}</span>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-calendar-alt"></i>
                            <div>
                                <strong>Best Time to Visit</strong>
                                <span>${temple.bestTime}</span>
                            </div>
                        </div>
                        <div class="info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <strong>Coordinates</strong>
                                <span>${temple.coordinates.lat}, ${temple.coordinates.lng}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Facilities</h3>
                    <div class="facilities-list">
                        ${temple.facilities.map(facility => `
                            <div class="facility-item">
                                <i class="fas fa-check"></i>
                                <span>${facility}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="modal-section">
                    <h3>Tags</h3>
                    <div class="modal-tags">
                        ${temple.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn" onclick="getDirections('${temple.id}')">
                    <i class="fas fa-directions"></i>
                    Get Directions
                </button>
                <button class="btn btn-outline" onclick="viewTempleEvents('${temple.id}')">
                    <i class="fas fa-calendar"></i>
                    View Events
                </button>
                <button class="btn btn-outline" onclick="shareTemple('${temple.id}')">
                    <i class="fas fa-share-alt"></i>
                    Share
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let starsHtml = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        starsHtml += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += '<i class="far fa-star"></i>';
    }
    
    return starsHtml;
}

function closeModal(modal) {
    modal.classList.remove('active');
    setTimeout(() => {
        if (modal.parentNode) {
            modal.parentNode.removeChild(modal);
        }
    }, 300);
}

// Favorites System
function initFavorites() {
    // Initialize favorite buttons for existing cards
    initCardEventListeners();
}

function toggleFavorite(templeId, button) {
    const favorites = getFavorites();
    const icon = button.querySelector('i');
    
    if (favorites.includes(templeId)) {
        // Remove from favorites
        const updatedFavorites = favorites.filter(id => id !== templeId);
        saveFavorites(updatedFavorites);
        
        icon.classList.remove('fas');
        icon.classList.add('far');
        button.classList.remove('favorited');
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Removed from favorites', 'info');
        }
    } else {
        // Add to favorites
        favorites.push(templeId);
        saveFavorites(favorites);
        
        icon.classList.remove('far');
        icon.classList.add('fas');
        button.classList.add('favorited');
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Added to favorites!', 'success');
        }
    }
}

function getFavorites() {
    if (window.TapYatra && window.TapYatra.StorageUtils) {
        return window.TapYatra.StorageUtils.get('favoriteTemples') || [];
    }
    // Fallback to memory storage
    return window.favoriteTemples || [];
}

function saveFavorites(favorites) {
    if (window.TapYatra && window.TapYatra.StorageUtils) {
        window.TapYatra.StorageUtils.set('favoriteTemples', favorites);
    } else {
        // Fallback to memory storage
        window.favoriteTemples = favorites;
    }
}

function isTempleFavorited(templeId) {
    return getFavorites().includes(templeId);
}

// Directions Functionality
function getDirections(templeId) {
    const temple = allTemples.find(t => t.id === templeId);
    if (!temple) return;
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                const templeLat = temple.coordinates.lat;
                const templeLng = temple.coordinates.lng;
                
                // Open Google Maps with directions
                const url = `https://www.google.com/maps/dir/${userLat},${userLng}/${templeLat},${templeLng}`;
                window.open(url, '_blank');
                
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification(`Opening directions to ${temple.name}`, 'info');
                }
            },
            (error) => {
                // Fallback to temple location only
                const url = `https://www.google.com/maps/search/${temple.coordinates.lat},${temple.coordinates.lng}`;
                window.open(url, '_blank');
                
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification(`Opening ${temple.name} location`, 'info');
                }
            }
        );
    } else {
        // Fallback if geolocation is not supported
        const url = `https://www.google.com/maps/search/${temple.coordinates.lat},${temple.coordinates.lng}`;
        window.open(url, '_blank');
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification(`Opening ${temple.name} location`, 'info');
        }
    }
}

// View Details
function initViewDetails() {
    // Handled in initCardEventListeners
}

// Events Functionality
function viewTempleEvents(templeId) {
    const temple = allTemples.find(t => t.id === templeId);
    if (!temple) return;
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Loading events for ${temple.name}...`, 'info');
    }
    
    // In a real app, this would navigate to events page with temple filter
    setTimeout(() => {
        window.location.href = `events.html?temple=${templeId}`;
    }, 1000);
}

// Share Functionality
function shareTemple(templeId) {
    const temple = allTemples.find(t => t.id === templeId);
    if (!temple) return;
    
    const shareData = {
        title: temple.name,
        text: `Check out ${temple.name} in ${temple.location}`,
        url: `${window.location.origin}/temples.html?temple=${templeId}`
    };
    
    if (navigator.share) {
        navigator.share(shareData).then(() => {
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification('Temple shared successfully!', 'success');
            }
        }).catch((error) => {
            console.log('Error sharing:', error);
            fallbackShare(shareData);
        });
    } else {
        fallbackShare(shareData);
    }
}

function fallbackShare(shareData) {
    // Copy to clipboard
    const textToShare = `${shareData.title}\n${shareData.text}\n${shareData.url}`;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToShare).then(() => {
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification('Temple details copied to clipboard!', 'success');
            }
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToShare;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Temple details copied to clipboard!', 'success');
        }
    }
}

// Clear All Filters
function clearAllFilters() {
    const filters = ['location-filter', 'deity-filter', 'category-filter'];
    
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.value = '';
        }
    });
    
    const searchInput = document.getElementById('temple-search');
    if (searchInput) {
        searchInput.value = '';
    }
    
    currentTemples = [...templesData];
    displayedTemples = 6;
    renderTemples();
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('All filters cleared', 'info');
    }
}

// Sort Functionality
function initSortOptions() {
    // Add sort dropdown to the page
    const filtersContainer = document.querySelector('.filter-options');
    if (filtersContainer) {
        const sortSelect = document.createElement('select');
        sortSelect.id = 'sort-filter';
        sortSelect.innerHTML = `
            <option value="">Sort by</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="rating-desc">Rating (High to Low)</option>
            <option value="rating-asc">Rating (Low to High)</option>
            <option value="location">Location</option>
        `;
        
        filtersContainer.appendChild(sortSelect);
        
        sortSelect.addEventListener('change', (e) => {
            sortTemples(e.target.value);
        });
    }
}

function sortTemples(sortBy) {
    if (!sortBy) return;
    
    currentTemples.sort((a, b) => {
        switch (sortBy) {
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'rating-desc':
                return b.rating - a.rating;
            case 'rating-asc':
                return a.rating - b.rating;
            case 'location':
                return a.location.localeCompare(b.location);
            default:
                return 0;
        }
    });
    
    renderTemples();
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Temples sorted by ${sortBy.replace('-', ' ')}`, 'info');
    }
}

// Quick Stats
function initQuickStats() {
    const statsContainer = document.createElement('div');
    statsContainer.className = 'temples-stats';
    statsContainer.innerHTML = `
        <div class="stats-grid">
            <div class="stat-item">
                <i class="fas fa-om"></i>
                <div class="stat-info">
                    <span class="stat-number">${allTemples.length}</span>
                    <span class="stat-label">Total Temples</span>
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-map-marker-alt"></i>
                <div class="stat-info">
                    <span class="stat-number">${getUniqueCount('region')}</span>
                    <span class="stat-label">Regions</span>
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-star"></i>
                <div class="stat-info">
                    <span class="stat-number">${getAverageRating()}</span>
                    <span class="stat-label">Avg Rating</span>
                </div>
            </div>
            <div class="stat-item">
                <i class="fas fa-heart"></i>
                <div class="stat-info">
                    <span class="stat-number">${getFavorites().length}</span>
                    <span class="stat-label">Favorites</span>
                </div>
            </div>
        </div>
    `;
    
    const searchSection = document.querySelector('.temple-search');
    if (searchSection) {
        searchSection.appendChild(statsContainer);
    }
}

function getUniqueCount(property) {
    const unique = [...new Set(allTemples.map(temple => temple[property]))];
    return unique.length;
}

function getAverageRating() {
    const total = allTemples.reduce((sum, temple) => sum + temple.rating, 0);
    return (total / allTemples.length).toFixed(1);
}

// Recent Visits Tracking
function trackTempleVisit(templeId) {
    const recentVisits = getRecentVisits();
    
    // Remove if already exists
    const filteredVisits = recentVisits.filter(visit => visit.id !== templeId);
    
    // Add to beginning
    filteredVisits.unshift({
        id: templeId,
        timestamp: Date.now()
    });
    
    // Keep only last 10 visits
    const updatedVisits = filteredVisits.slice(0, 10);
    
    if (window.TapYatra && window.TapYatra.StorageUtils) {
        window.TapYatra.StorageUtils.set('recentTempleVisits', updatedVisits);
    } else {
        window.recentTempleVisits = updatedVisits;
    }
}

function getRecentVisits() {
    if (window.TapYatra && window.TapYatra.StorageUtils) {
        return window.TapYatra.StorageUtils.get('recentTempleVisits') || [];
    }
    return window.recentTempleVisits || [];
}

function showRecentVisits() {
    const recentVisits = getRecentVisits();
    if (recentVisits.length === 0) return;
    
    const recentSection = document.createElement('div');
    recentSection.className = 'recent-visits-section';
    recentSection.innerHTML = `
        <div class="container">
            <div class="section-header">
                <h2>Recently Viewed</h2>
                <button class="clear-recent" onclick="clearRecentVisits()">
                    <i class="fas fa-trash"></i>
                    Clear
                </button>
            </div>
            <div class="recent-visits-grid">
                ${recentVisits.slice(0, 4).map(visit => {
                    const temple = allTemples.find(t => t.id === visit.id);
                    if (!temple) return '';
                    
                    return `
                        <div class="recent-visit-card" onclick="showTempleDetails('${temple.id}')">
                            <img src="${temple.image}" alt="${temple.name}" />
                            <div class="recent-visit-info">
                                <h4>${temple.name}</h4>
                                <p>${temple.location}</p>
                                <span class="visit-time">${getTimeAgo(visit.timestamp)}</span>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
    
    const pageHeader = document.querySelector('.page-header');
    if (pageHeader) {
        pageHeader.insertAdjacentElement('afterend', recentSection);
    }
}

function getTimeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
}

function clearRecentVisits() {
    if (window.TapYatra && window.TapYatra.StorageUtils) {
        window.TapYatra.StorageUtils.remove('recentTempleVisits');
    } else {
        window.recentTempleVisits = [];
    }
    
    const recentSection = document.querySelector('.recent-visits-section');
    if (recentSection) {
        recentSection.remove();
    }
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Recent visits cleared', 'info');
    }
}

// Map View Toggle
function initMapView() {
    const mapToggle = document.createElement('button');
    mapToggle.className = 'map-toggle-btn';
    mapToggle.innerHTML = `
        <i class="fas fa-map"></i>
        <span>Map View</span>
    `;
    
    const searchBar = document.querySelector('.search-bar');
    if (searchBar) {
        searchBar.appendChild(mapToggle);
        
        mapToggle.addEventListener('click', toggleMapView);
    }
}

function toggleMapView() {
    const mapContainer = document.getElementById('temples-map-container');
    const gridContainer = document.querySelector('.temples-grid-section');
    const mapToggle = document.querySelector('.map-toggle-btn');
    
    if (mapContainer && mapContainer.style.display !== 'none') {
        // Switch to grid view
        mapContainer.style.display = 'none';
        gridContainer.style.display = 'block';
        mapToggle.innerHTML = `
            <i class="fas fa-map"></i>
            <span>Map View</span>
        `;
    } else {
        // Switch to map view
        if (!mapContainer) {
            createMapView();
        } else {
            mapContainer.style.display = 'block';
            gridContainer.style.display = 'none';
            mapToggle.innerHTML = `
                <i class="fas fa-th"></i>
                <span>Grid View</span>
            `;
        }
    }
}

function createMapView() {
    const mapContainer = document.createElement('section');
    mapContainer.id = 'temples-map-container';
    mapContainer.className = 'temples-map-section';
    mapContainer.innerHTML = `
        <div class="container">
            <div class="map-placeholder">
                <i class="fas fa-map-marked-alt"></i>
                <h3>Interactive Temple Map</h3>
                <p>Map view would show temple locations with markers</p>
                <div class="map-temples-list">
                    ${currentTemples.slice(0, 6).map(temple => `
                        <div class="map-temple-item" onclick="showTempleDetails('${temple.id}')">
                            <img src="${temple.image}" alt="${temple.name}" />
                            <div class="map-temple-info">
                                <h4>${temple.name}</h4>
                                <p>${temple.location}</p>
                                <span class="rating">★ ${temple.rating}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    const gridSection = document.querySelector('.temples-grid-section');
    if (gridSection) {
        gridSection.insertAdjacentElement('beforebegin', mapContainer);
        gridSection.style.display = 'none';
        
        const mapToggle = document.querySelector('.map-toggle-btn');
        if (mapToggle) {
            mapToggle.innerHTML = `
                <i class="fas fa-th"></i>
                <span>Grid View</span>
            `;
        }
    }
}

// Export/Save Temples List
function initExportFeature() {
    const exportBtn = document.createElement('button');
    exportBtn.className = 'export-btn';
    exportBtn.innerHTML = `
        <i class="fas fa-download"></i>
        <span>Export List</span>
    `;
    
    const filtersContainer = document.querySelector('.filter-options');
    if (filtersContainer) {
        filtersContainer.appendChild(exportBtn);
        
        exportBtn.addEventListener('click', exportTemplesList);
    }
}

function exportTemplesList() {
    const templesList = currentTemples.map(temple => ({
        name: temple.name,
        location: temple.location,
        rating: temple.rating,
        description: temple.description,
        timings: temple.timings,
        entry: temple.entry,
        tags: temple.tags.join(', ')
    }));
    
    const csvContent = convertToCSV(templesList);
    downloadCSV(csvContent, 'temples-list.csv');
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Temples list exported successfully!', 'success');
    }
}

function convertToCSV(data) {
    if (data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvHeaders = headers.join(',');
    
    const csvRows = data.map(row => 
        headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') 
                ? `"${value}"` 
                : value;
        }).join(',')
    );
    
    return [csvHeaders, ...csvRows].join('\n');
}

function downloadCSV(csvContent, filename) {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// URL Parameter Handling
function handleURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const templeId = urlParams.get('temple');
    const searchQuery = urlParams.get('search');
    const location = urlParams.get('location');
    const deity = urlParams.get('deity');
    
    if (templeId) {
        // Show specific temple details
        setTimeout(() => showTempleDetails(templeId), 500);
    }
    
    if (searchQuery) {
        const searchInput = document.getElementById('temple-search');
        if (searchInput) {
            searchInput.value = searchQuery;
            performTempleSearch(searchQuery);
        }
    }
    
    if (location) {
        const locationFilter = document.getElementById('location-filter');
        if (locationFilter) {
            locationFilter.value = location;
            applyFilters();
        }
    }
    
    if (deity) {
        const deityFilter = document.getElementById('deity-filter');
        if (deityFilter) {
            deityFilter.value = deity;
            applyFilters();
        }
    }
}

// Enhanced initialization with all features
function initTemplesPage() {
    initSearch();
    initFilters();
    initTempleGrid();
    initLoadMore();
    initFavorites();
    initViewDetails();
    initDirections();
    initSortOptions();
    initQuickStats();
    initMapView();
    initExportFeature();
    showRecentVisits();
    handleURLParameters();
    
    console.log('Temples page initialized successfully with all features!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initTemplesPage);

// Export functions for global access
window.TemplesPage = {
    showTempleDetails,
    getDirections,
    viewTempleEvents,
    shareTemple,
    toggleFavorite,
    clearAllFilters,
    trackTempleVisit,
    clearRecentVisits
};