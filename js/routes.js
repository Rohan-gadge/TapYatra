// Routes Page JavaScript

let currentRoute = null;
let waypoints = [];
let selectedTravelMode = 'driving';

// Route planner initialization
function initRoutePlanner() {
    const startLocation = document.getElementById('start-location');
    const endLocation = document.getElementById('end-location');
    const currentLocationBtn = document.getElementById('current-location');
    const addWaypointBtn = document.getElementById('add-waypoint');
    const planRouteBtn = document.getElementById('plan-route');
    
    // Current location functionality
    if (currentLocationBtn) {
        currentLocationBtn.addEventListener('click', getCurrentLocation);
    }
    
    // Add waypoint functionality
    if (addWaypointBtn) {
        addWaypointBtn.addEventListener('click', addWaypoint);
    }
    
    // Plan route functionality
    if (planRouteBtn) {
        planRouteBtn.addEventListener('click', planRoute);
    }
    
    // Travel mode selection
    initTravelModes();
    
    // Route preferences
    initRoutePreferences();
    
    // Location input autocomplete
    initLocationAutocomplete();
}

function getCurrentLocation() {
    const startLocationInput = document.getElementById('start-location');
    
    if (navigator.geolocation) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Getting your location...', 'info');
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                
                // Reverse geocoding simulation (in real app, use Google Maps API)
                const locationName = `Current Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`;
                
                if (startLocationInput) {
                    startLocationInput.value = locationName;
                }
                
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Current location detected!', 'success');
                }
            },
            (error) => {
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Unable to get location. Please enter manually.', 'warning');
                }
            }
        );
    } else {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Geolocation not supported by this browser', 'error');
        }
    }
}

function addWaypoint() {
    const waypointsContainer = document.getElementById('waypoints-container');
    const waypointCount = waypointsContainer.querySelectorAll('.waypoint').length;
    
    if (waypointCount >= 5) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Maximum 5 waypoints allowed', 'warning');
        }
        return;
    }
    
    const waypointDiv = document.createElement('div');
    waypointDiv.className = 'input-group waypoint';
    waypointDiv.innerHTML = `
        <label>
            <i class="fas fa-plus-circle waypoint-icon"></i>
            Temple/Destination ${waypointCount + 1}
        </label>
        <input type="text" class="waypoint-input" placeholder="Add temple or destination">
        <button class="remove-waypoint" type="button">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    waypointsContainer.appendChild(waypointDiv);
    
    // Add remove functionality
    const removeBtn = waypointDiv.querySelector('.remove-waypoint');
    removeBtn.addEventListener('click', () => {
        waypointDiv.remove();
        updateWaypointLabels();
    });
    
    // Add autocomplete to new waypoint
    initLocationAutocomplete(waypointDiv.querySelector('.waypoint-input'));
    
    updateWaypointLabels();
}

function updateWaypointLabels() {
    const waypoints = document.querySelectorAll('.waypoint');
    waypoints.forEach((waypoint, index) => {
        const label = waypoint.querySelector('label');
        label.innerHTML = `
            <i class="fas fa-plus-circle waypoint-icon"></i>
            Temple/Destination ${index + 1}
        `;
        
        const removeBtn = waypoint.querySelector('.remove-waypoint');
        removeBtn.style.display = waypoints.length > 1 ? 'block' : 'none';
    });
}

function initTravelModes() {
    const modeButtons = document.querySelectorAll('.mode-btn');
    
    modeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            modeButtons.forEach(b => b.classList.remove('active'));
            
            // Add active to clicked button
            btn.classList.add('active');
            
            // Update selected travel mode
            selectedTravelMode = btn.getAttribute('data-mode');
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`Travel mode: ${selectedTravelMode}`, 'info');
            }
        });
    });
}

function initRoutePreferences() {
    const preferences = document.querySelectorAll('.preferences input[type="checkbox"]');
    
    preferences.forEach(pref => {
        pref.addEventListener('change', () => {
            const prefName = pref.id.replace('-', ' ').replace('avoid-', '').replace('shortest-', '');
            const action = pref.checked ? 'enabled' : 'disabled';
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`${prefName} ${action}`, 'info');
            }
        });
    });
}

function initLocationAutocomplete(inputElement = null) {
    const inputs = inputElement ? [inputElement] : document.querySelectorAll('input[type="text"]');
    
    // Sample temple suggestions
    const templeSuggestions = [
        'Golden Temple, Amritsar',
        'Kashi Vishwanath, Varanasi',
        'Meenakshi Temple, Madurai',
        'Tirupati Balaji, Tirupati',
        'Jagannath Temple, Puri',
        'Siddhivinayak Temple, Mumbai',
        'Akshardham Temple, Delhi',
        'Somnath Temple, Gujarat',
        'Kedarnath Temple, Uttarakhand',
        'Badrinath Temple, Uttarakhand',
        'Gangotri Temple, Uttarakhand',
        'Yamunotri Temple, Uttarakhand'
    ];
    
    inputs.forEach(input => {
        if (input && (input.id?.includes('location') || input.classList.contains('waypoint-input'))) {
            input.addEventListener('input', (e) => {
                const value = e.target.value.toLowerCase();
                
                if (value.length > 2) {
                    const suggestions = templeSuggestions.filter(temple => 
                        temple.toLowerCase().includes(value)
                    );
                    
                    showSuggestions(input, suggestions);
                }
            });
            
            input.addEventListener('blur', () => {
                // Hide suggestions after a delay
                setTimeout(() => hideSuggestions(input), 150);
            });
        }
    });
}

function showSuggestions(input, suggestions) {
    hideSuggestions(input); // Remove existing suggestions
    
    if (suggestions.length === 0) return;
    
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'location-suggestions';
    
    suggestions.slice(0, 5).forEach(suggestion => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.textContent = suggestion;
        
        suggestionItem.addEventListener('click', () => {
            input.value = suggestion;
            hideSuggestions(input);
        });
        
        suggestionsDiv.appendChild(suggestionItem);
    });
    
    input.parentNode.appendChild(suggestionsDiv);
}

function hideSuggestions(input) {
    const existingSuggestions = input.parentNode.querySelector('.location-suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }
}

function planRoute() {
    const startLocation = document.getElementById('start-location').value.trim();
    const endLocation = document.getElementById('end-location').value.trim();
    const waypointInputs = document.querySelectorAll('.waypoint-input');
    
    // Validate inputs
    if (!startLocation) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please enter a starting location', 'error');
        }
        return;
    }
    
    const waypointValues = Array.from(waypointInputs)
        .map(input => input.value.trim())
        .filter(value => value.length > 0);
    
    if (waypointValues.length === 0) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please add at least one destination', 'error');
        }
        return;
    }
    
    // Show loading
    const planBtn = document.getElementById('plan-route');
    const originalBtnText = planBtn.innerHTML;
    
    if (window.TapYatra && window.TapYatra.showLoading) {
        window.TapYatra.showLoading(planBtn);
    }
    
    // Simulate route planning
    setTimeout(() => {
        // Hide loading
        if (window.TapYatra && window.TapYatra.hideLoading) {
            window.TapYatra.hideLoading(planBtn, originalBtnText);
        }
        
        // Show route on map
        displayRoute(startLocation, waypointValues, endLocation);
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Route planned successfully!', 'success');
        }
    }, 2000);
}

function displayRoute(start, waypoints, end) {
    const mapContainer = document.getElementById('route-map');
    const routeInfo = document.getElementById('route-info');
    
    // Clear existing map
    mapContainer.innerHTML = `
        <div class="route-display">
            <div class="route-header">
                <h3>Your Spiritual Journey Route</h3>
                <button class="route-action-btn" onclick="printRoute()">
                    <i class="fas fa-print"></i> Print
                </button>
            </div>
            <div class="route-steps">
                <div class="route-step start">
                    <div class="step-marker">
                        <i class="fas fa-play"></i>
                    </div>
                    <div class="step-info">
                        <h4>Start</h4>
                        <p>${start}</p>
                    </div>
                </div>
                ${waypoints.map((waypoint, index) => `
                    <div class="route-step waypoint">
                        <div class="step-marker">
                            ${index + 1}
                        </div>
                        <div class="step-info">
                            <h4>Stop ${index + 1}</h4>
                            <p>${waypoint}</p>
                            <small>Estimated visit: 2 hours</small>
                        </div>
                    </div>
                `).join('')}
                ${end ? `
                    <div class="route-step end">
                        <div class="step-marker">
                            <i class="fas fa-flag-checkered"></i>
                        </div>
                        <div class="step-info">
                            <h4>End</h4>
                            <p>${end}</p>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    // Show route info
    if (routeInfo) {
        const totalDistance = Math.floor(Math.random() * 500) + 100; // Random distance for demo
        const totalTime = Math.floor(totalDistance / 50) + Math.floor(Math.random() * 5); // Estimate time
        const fuelCost = Math.floor(totalDistance * 0.8); // Estimate fuel cost
        
        document.getElementById('total-distance').textContent = `${totalDistance} km`;
        document.getElementById('total-time').textContent = `${totalTime} hrs`;
        document.getElementById('fuel-cost').textContent = `₹${fuelCost}`;
        
        routeInfo.style.display = 'block';
    }
    
    currentRoute = {
        start,
        waypoints,
        end,
        distance: totalDistance,
        time: totalTime,
        mode: selectedTravelMode
    };
}

// Suggested routes functionality
function initSuggestedRoutes() {
    const useRouteButtons = document.querySelectorAll('.use-route-btn');
    
    useRouteButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const routeCard = btn.closest('.route-card');
            const routeTitle = routeCard.querySelector('h3').textContent;
            
            usePredefinedRoute(routeTitle);
        });
    });
}

function usePredefinedRoute(routeTitle) {
    // Predefined route data
    const routes = {
        'Char Dham Yatra': {
            start: 'Delhi',
            waypoints: ['Yamunotri', 'Gangotri', 'Kedarnath', 'Badrinath'],
            end: 'Delhi'
        },
        'South India Temple Circuit': {
            start: 'Chennai',
            waypoints: ['Kanchipuram', 'Tirupati', 'Madurai', 'Rameswaram', 'Thanjavur', 'Chidambaram'],
            end: 'Chennai'
        },
        'Golden Triangle Spiritual': {
            start: 'Delhi',
            waypoints: ['Mathura', 'Agra', 'Fatehpur Sikri', 'Jaipur', 'Pushkar'],
            end: 'Delhi'
        },
        'Jyotirlinga Trail': {
            start: 'Mumbai',
            waypoints: ['Somnath', 'Mallikarjuna', 'Mahakaleshwar', 'Omkareshwar', 'Kedarnath', 'Bhimashankar'],
            end: 'Mumbai'
        }
    };
    
    const route = routes[routeTitle];
    if (route) {
        // Fill the form with predefined route
        document.getElementById('start-location').value = route.start;
        document.getElementById('end-location').value = route.end || '';
        
        // Clear existing waypoints
        const waypointsContainer = document.getElementById('waypoints-container');
        waypointsContainer.innerHTML = '';
        
        // Add waypoints
        route.waypoints.forEach((waypoint, index) => {
            if (index === 0) {
                // Use the first waypoint field
                const waypointDiv = document.createElement('div');
                waypointDiv.className = 'input-group waypoint';
                waypointDiv.innerHTML = `
                    <label>
                        <i class="fas fa-plus-circle waypoint-icon"></i>
                        Temple/Destination 1
                    </label>
                    <input type="text" class="waypoint-input" value="${waypoint}">
                    <button class="remove-waypoint" style="display: none">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                waypointsContainer.appendChild(waypointDiv);
            } else {
                addWaypoint();
                const lastWaypoint = waypointsContainer.lastElementChild.querySelector('.waypoint-input');
                lastWaypoint.value = waypoint;
            }
        });
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification(`${routeTitle} route loaded!`, 'success');
        }
        
        // Scroll to route planner
        document.querySelector('.route-planner').scrollIntoView({ behavior: 'smooth' });
    }
}

// Route saving and sharing
function initRouteSaving() {
    // Add save route button to route info
    const routeInfo = document.getElementById('route-info');
    
    if (routeInfo) {
        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn save-route-btn';
        saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Save Route';
        saveBtn.style.display = 'none';
        
        saveBtn.addEventListener('click', saveCurrentRoute);
        
        const routeSummary = routeInfo.querySelector('.route-summary');
        if (routeSummary) {
            routeSummary.appendChild(saveBtn);
        }
        
        // Show save button when route is displayed
        const observer = new MutationObserver(() => {
            if (routeInfo.style.display === 'block') {
                saveBtn.style.display = 'inline-block';
            } else {
                saveBtn.style.display = 'none';
            }
        });
        observer.observe(routeInfo, { attributes: true, attributeFilter: ['style'] });
    }
}

function saveCurrentRoute() {
    if (!currentRoute) return;
    
    const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
    
    const routeToSave = {
        id: Date.now(),
        name: `Route to ${currentRoute.waypoints[0]}`,
        ...currentRoute,
        savedAt: new Date().toISOString()
    };
    
    savedRoutes.push(routeToSave);
    localStorage.setItem('savedRoutes', JSON.stringify(savedRoutes));
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Route saved successfully!', 'success');
    }
}

function loadSavedRoutes() {
    const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
    
    if (savedRoutes.length > 0) {
        // Create saved routes section
        const savedRoutesSection = document.createElement('section');
        savedRoutesSection.className = 'saved-routes';
        savedRoutesSection.innerHTML = `
            <div class="container">
                <h2>Your Saved Routes</h2>
                <div class="saved-routes-grid">
                    ${savedRoutes.map(route => `
                        <div class="saved-route-card">
                            <h3>${route.name}</h3>
                            <p><i class="fas fa-route"></i> ${route.distance} km • ${route.time} hrs</p>
                            <p><i class="fas fa-calendar"></i> Saved on ${new Date(route.savedAt).toLocaleDateString()}</p>
                            <div class="route-actions">
                                <button class="btn-small" onclick="loadSavedRoute(${route.id})">Load Route</button>
                                <button class="btn-small btn-outline" onclick="deleteSavedRoute(${route.id})">Delete</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Insert after route planner
        const routePlanner = document.querySelector('.route-planner');
        if (routePlanner) {
            routePlanner.parentNode.insertBefore(savedRoutesSection, routePlanner.nextSibling);
        }
    }
}

function loadSavedRoute(routeId) {
    const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
    const route = savedRoutes.find(r => r.id === routeId);
    
    if (route) {
        // Load route into form
        document.getElementById('start-location').value = route.start;
        document.getElementById('end-location').value = route.end || '';
        
        // Clear and reload waypoints
        const waypointsContainer = document.getElementById('waypoints-container');
        waypointsContainer.innerHTML = '';
        
        route.waypoints.forEach((waypoint, index) => {
            if (index === 0) {
                const waypointDiv = document.createElement('div');
                waypointDiv.className = 'input-group waypoint';
                waypointDiv.innerHTML = `
                    <label>
                        <i class="fas fa-plus-circle waypoint-icon"></i>
                        Temple/Destination 1
                    </label>
                    <input type="text" class="waypoint-input" value="${waypoint}">
                    <button class="remove-waypoint" style="display: none">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                waypointsContainer.appendChild(waypointDiv);
            } else {
                addWaypoint();
                const lastWaypoint = waypointsContainer.lastElementChild.querySelector('.waypoint-input');
                lastWaypoint.value = waypoint;
            }
        });
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Saved route loaded!', 'success');
        }
        
        // Scroll to route planner
        document.querySelector('.route-planner').scrollIntoView({ behavior: 'smooth' });
    }
}

function deleteSavedRoute(routeId) {
    if (confirm('Are you sure you want to delete this saved route?')) {
        const savedRoutes = JSON.parse(localStorage.getItem('savedRoutes') || '[]');
        const updatedRoutes = savedRoutes.filter(r => r.id !== routeId);
        localStorage.setItem('savedRoutes', JSON.stringify(updatedRoutes));
        
        // Reload the page to refresh saved routes
        location.reload();
    }
}

// Print route functionality
function printRoute() {
    if (!currentRoute) return;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>TapYatra - Route Plan</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .route-step { margin: 15px 0; padding: 10px; border-left: 3px solid #ff6b35; }
                    .step-number { font-weight: bold; color: #ff6b35; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>TapYatra - Spiritual Journey Route</h1>
                    <p>Total Distance: ${currentRoute.distance} km | Estimated Time: ${currentRoute.time} hours</p>
                </div>
                <div class="route-step">
                    <div class="step-number">Start:</div>
                    <div>${currentRoute.start}</div>
                </div>
                ${currentRoute.waypoints.map((waypoint, index) => `
                    <div class="route-step">
                        <div class="step-number">Stop ${index + 1}:</div>
                        <div>${waypoint}</div>
                    </div>
                `).join('')}
                ${currentRoute.end ? `
                    <div class="route-step">
                        <div class="step-number">End:</div>
                        <div>${currentRoute.end}</div>
                    </div>
                ` : ''}
                <div style="margin-top: 30px; text-align: center; color: #666;">
                    <p>Generated by TapYatra - Your Divine Journey Companion</p>
                </div>
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Initialize everything
function initRoutesPage() {
    initRoutePlanner();
    initSuggestedRoutes();
    initRouteSaving();
    loadSavedRoutes();
    
    console.log('Routes page initialized successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initRoutesPage);

// Export for global access
window.RoutesPage = {
    planRoute,
    displayRoute,
    usePredefinedRoute,
    saveCurrentRoute,
    loadSavedRoute,
    deleteSavedRoute,
    printRoute
};