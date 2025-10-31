// Tickets Page JavaScript

let currentBookingMode = 'trains';
let passengerCounts = {
    adults: 1,
    children: 0
};

// Tab functionality
function initBookingTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const bookingForms = document.querySelectorAll('.booking-form');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and forms
            tabButtons.forEach(btn => btn.classList.remove('active'));
            bookingForms.forEach(form => form.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding form
            button.classList.add('active');
            const targetForm = document.getElementById(tabId);
            if (targetForm) {
                targetForm.classList.add('active');
            }
            
            currentBookingMode = tabId;
        });
    });
}

// Form submissions
function initFormSubmissions() {
    const forms = document.querySelectorAll('.ticket-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmission(form);
        });
    });
}

function handleFormSubmission(form) {
    const formType = form.id.replace('-form', '');
    
    if (!validateBookingForm(form)) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please fill all required fields', 'error');
        }
        return;
    }
    
    const submitBtn = form.querySelector('.search-btn');
    const originalText = submitBtn.innerHTML;
    
    if (window.TapYatra && window.TapYatra.showLoading) {
        window.TapYatra.showLoading(submitBtn);
    }
    
    // Simulate search
    setTimeout(() => {
        if (window.TapYatra && window.TapYatra.hideLoading) {
            window.TapYatra.hideLoading(submitBtn, originalText);
        }
        
        showSearchResults(formType, getFormData(form));
    }, 2000);
}

function validateBookingForm(form) {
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

function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

function showSearchResults(type, formData) {
    const resultsModal = createSearchResultsModal(type, formData);
    document.body.appendChild(resultsModal);
    
    // Close modal functionality
    const closeBtn = resultsModal.querySelector('.close-modal');
    const modalOverlay = resultsModal.querySelector('.modal-overlay');
    
    [closeBtn, modalOverlay].forEach(element => {
        element.addEventListener('click', (e) => {
            if (e.target === element) {
                resultsModal.remove();
            }
        });
    });
}

function createSearchResultsModal(type, formData) {
    const modal = document.createElement('div');
    modal.className = 'search-results-modal';
    
    const results = generateMockResults(type, formData);
    
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${type.charAt(0).toUpperCase() + type.slice(1)} Search Results</h2>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="search-filters">
                        <select class="filter-select">
                            <option value="price">Sort by Price</option>
                            <option value="time">Sort by Time</option>
                            <option value="duration">Sort by Duration</option>
                        </select>
                        <div class="filter-tags">
                            <span class="filter-tag">Non-stop</span>
                            <span class="filter-tag">Morning</span>
                            <span class="filter-tag">AC</span>
                        </div>
                    </div>
                    <div class="results-list">
                        ${results.map(result => createResultCard(type, result)).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

function generateMockResults(type, formData) {
    const baseResults = {
        trains: [
            {
                name: 'Shatabdi Express',
                number: '12001',
                departure: '06:00',
                arrival: '14:30',
                duration: '8h 30m',
                price: '₹1,250',
                class: 'AC Chair Car',
                availability: 'Available'
            },
            {
                name: 'Rajdhani Express',
                number: '12951',
                departure: '17:55',
                arrival: '08:10+1',
                duration: '14h 15m',
                price: '₹2,100',
                class: 'AC 3 Tier',
                availability: 'RAC 5'
            },
            {
                name: 'Express Local',
                number: '15003',
                departure: '22:45',
                arrival: '11:20+1',
                duration: '12h 35m',
                price: '₹450',
                class: 'Sleeper',
                availability: 'Available'
            }
        ],
        buses: [
            {
                name: 'AC Volvo Sleeper',
                operator: 'RedBus Travels',
                departure: '22:00',
                arrival: '06:00+1',
                duration: '8h 0m',
                price: '₹800',
                type: 'AC Sleeper',
                availability: '12 Seats Available'
            },
            {
                name: 'Semi Sleeper',
                operator: 'Sharma Travels',
                departure: '23:30',
                arrival: '07:30+1',
                duration: '8h 0m',
                price: '₹650',
                type: 'Semi Sleeper',
                availability: '8 Seats Available'
            },
            {
                name: 'AC Seater',
                operator: 'Punjab Roadways',
                departure: '06:30',
                arrival: '14:30',
                duration: '8h 0m',
                price: '₹500',
                type: 'AC Seater',
                availability: '15 Seats Available'
            }
        ],
        flights: [
            {
                airline: 'IndiGo',
                flight: '6E 2142',
                departure: '06:05',
                arrival: '07:35',
                duration: '1h 30m',
                price: '₹4,500',
                type: 'Non-stop',
                availability: 'Available'
            },
            {
                airline: 'Air India',
                flight: 'AI 403',
                departure: '13:25',
                arrival: '15:10',
                duration: '1h 45m',
                price: '₹5,200',
                type: 'Non-stop',
                availability: 'Available'
            },
            {
                airline: 'SpiceJet',
                flight: 'SG 8194',
                departure: '19:30',
                arrival: '21:15',
                duration: '1h 45m',
                price: '₹3,800',
                type: '1 Stop',
                availability: 'Few Seats Left'
            }
        ],
        hotels: [
            {
                name: 'Divine Residency',
                rating: 4.2,
                location: 'Near Temple',
                price: '₹2,500',
                type: 'Deluxe Room',
                amenities: ['Free WiFi', 'AC', 'Breakfast'],
                availability: 'Available'
            },
            {
                name: 'Spiritual Suites',
                rating: 4.7,
                location: '500m from Temple',
                price: '₹3,800',
                type: 'Premium Suite',
                amenities: ['Free WiFi', 'AC', 'Breakfast', 'Spa'],
                availability: 'Available'
            },
            {
                name: 'Pilgrim Lodge',
                rating: 3.8,
                location: '1km from Temple',
                price: '₹1,200',
                type: 'Standard Room',
                amenities: ['Free WiFi', 'Fan', 'Room Service'],
                availability: 'Available'
            }
        ]
    };
    
    return baseResults[type] || [];
}

function createResultCard(type, result) {
    switch (type) {
        case 'trains':
            return `
                <div class="result-card">
                    <div class="result-header">
                        <h3>${result.name} (${result.number})</h3>
                        <span class="availability ${result.availability.includes('Available') ? 'available' : 'limited'}">${result.availability}</span>
                    </div>
                    <div class="result-details">
                        <div class="time-info">
                            <span class="departure">${result.departure}</span>
                            <span class="duration">${result.duration}</span>
                            <span class="arrival">${result.arrival}</span>
                        </div>
                        <div class="class-info">${result.class}</div>
                    </div>
                    <div class="result-footer">
                        <div class="price">${result.price}</div>
                        <button class="btn book-btn" onclick="bookTicket('${type}', '${result.name}')">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
        
        case 'buses':
            return `
                <div class="result-card">
                    <div class="result-header">
                        <h3>${result.name}</h3>
                        <span class="operator">${result.operator}</span>
                    </div>
                    <div class="result-details">
                        <div class="time-info">
                            <span class="departure">${result.departure}</span>
                            <span class="duration">${result.duration}</span>
                            <span class="arrival">${result.arrival}</span>
                        </div>
                        <div class="type-info">${result.type}</div>
                    </div>
                    <div class="result-footer">
                        <div class="availability-price">
                            <span class="availability">${result.availability}</span>
                            <span class="price">${result.price}</span>
                        </div>
                        <button class="btn book-btn" onclick="bookTicket('${type}', '${result.name}')">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
        
        case 'flights':
            return `
                <div class="result-card">
                    <div class="result-header">
                        <h3>${result.airline} ${result.flight}</h3>
                        <span class="flight-type">${result.type}</span>
                    </div>
                    <div class="result-details">
                        <div class="time-info">
                            <span class="departure">${result.departure}</span>
                            <span class="duration">${result.duration}</span>
                            <span class="arrival">${result.arrival}</span>
                        </div>
                    </div>
                    <div class="result-footer">
                        <div class="price">${result.price}</div>
                        <button class="btn book-btn" onclick="bookTicket('${type}', '${result.airline}')">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
        
        case 'hotels':
            return `
                <div class="result-card">
                    <div class="result-header">
                        <h3>${result.name}</h3>
                        <div class="rating">
                            <span class="stars">${'★'.repeat(Math.floor(result.rating))}</span>
                            <span class="rating-number">${result.rating}</span>
                        </div>
                    </div>
                    <div class="result-details">
                        <div class="location-info">
                            <i class="fas fa-map-marker-alt"></i>
                            ${result.location}
                        </div>
                        <div class="room-type">${result.type}</div>
                        <div class="amenities">
                            ${result.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
                        </div>
                    </div>
                    <div class="result-footer">
                        <div class="price">${result.price}<small>/night</small></div>
                        <button class="btn book-btn" onclick="bookTicket('${type}', '${result.name}')">
                            Book Now
                        </button>
                    </div>
                </div>
            `;
        
        default:
            return '';
    }
}

// Swap cities functionality
function initSwapCities() {
    const swapButtons = document.querySelectorAll('.swap-btn');
    
    swapButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const formRow = btn.closest('.form-row');
            const inputs = formRow.querySelectorAll('input[type="text"]');
            
            if (inputs.length >= 2) {
                const temp = inputs[0].value;
                inputs[0].value = inputs[1].value;
                inputs[1].value = temp;
                
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Locations swapped!', 'info');
                }
            }
        });
    });
}

// City suggestions
function initCitySuggestions() {
    const suggestions = document.querySelectorAll('.suggestion');
    
    suggestions.forEach(suggestion => {
        suggestion.addEventListener('click', () => {
            const city = suggestion.getAttribute('data-city');
            const input = suggestion.closest('.form-group').querySelector('input');
            
            if (input) {
                input.value = city;
                input.focus();
            }
        });
    });
}

// Passenger counters
function initPassengerCounters() {
    const counterButtons = document.querySelectorAll('.counter-btn');
    
    counterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const isPlus = btn.classList.contains('plus');
            const countSpan = btn.parentElement.querySelector('.count');
            const passengerType = btn.closest('.passenger-type, .guest-type');
            const typeId = countSpan.id;
            
            let currentCount = parseInt(countSpan.textContent);
            
            if (isPlus) {
                if (currentCount < 9) {
                    currentCount++;
                }
            } else {
                if (currentCount > 0) {
                    currentCount--;
                }
                
                // Ensure at least 1 adult
                if (typeId.includes('adults') && currentCount < 1) {
                    currentCount = 1;
                }
            }
            
            countSpan.textContent = currentCount;
            
            // Update global passenger counts
            if (typeId.includes('adults')) {
                passengerCounts.adults = currentCount;
            } else if (typeId.includes('children')) {
                passengerCounts.children = currentCount;
            }
        });
    });
}

// Quick booking from popular destinations
function initQuickBooking() {
    const quickButtons = document.querySelectorAll('.quick-btn');
    
    quickButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const destination = btn.getAttribute('data-destination');
            const bookingType = btn.querySelector('i').classList.contains('fa-train') ? 'trains' :
                              btn.querySelector('i').classList.contains('fa-plane') ? 'flights' : 'hotels';
            
            // Switch to appropriate tab
            const tabBtn = document.querySelector(`.tab-btn[data-tab="${bookingType}"]`);
            if (tabBtn) {
                tabBtn.click();
            }
            
            // Fill destination
            setTimeout(() => {
                const activeForm = document.querySelector('.booking-form.active');
                if (activeForm) {
                    const toInput = activeForm.querySelector('input[id$="-to"], input[id$="-destination"]');
                    if (toInput) {
                        toInput.value = destination;
                        toInput.focus();
                    }
                }
            }, 100);
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`Quick booking to ${destination}`, 'info');
            }
        });
    });
}

// Radio button functionality
function initRadioButtons() {
    const radioInputs = document.querySelectorAll('input[type="radio"]');
    
    radioInputs.forEach(radio => {
        radio.addEventListener('change', () => {
            const travelType = radio.value;
            const returnDateField = radio.closest('form').querySelector('input[id*="return"]');
            
            if (returnDateField) {
                if (travelType === 'roundtrip') {
                    returnDateField.required = true;
                    returnDateField.parentElement.style.opacity = '1';
                } else {
                    returnDateField.required = false;
                    returnDateField.parentElement.style.opacity = '0.6';
                    returnDateField.value = '';
                }
            }
        });
    });
}

// Date validation
function initDateValidation() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    
    dateInputs.forEach(input => {
        // Set minimum date to today
        input.min = today;
        
        input.addEventListener('change', () => {
            const selectedDate = new Date(input.value);
            const todayDate = new Date(today);
            
            if (selectedDate < todayDate) {
                input.value = today;
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('Cannot select past dates', 'error');
                }
            }
            
            // Validate return date
            if (input.id.includes('return')) {
                const departureInput = input.closest('form').querySelector('input[id*="departure"], input[id*="checkin"]');
                if (departureInput && departureInput.value) {
                    const departureDate = new Date(departureInput.value);
                    if (selectedDate <= departureDate) {
                        if (window.TapYatra && window.TapYatra.showNotification) {
                            window.TapYatra.showNotification('Return date must be after departure date', 'error');
                        }
                        input.value = '';
                    }
                }
            }
        });
    });
}

// Booking function
function bookTicket(type, name) {
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Booking ${name}...`, 'info');
    }
    
    // Close the search results modal
    const modal = document.querySelector('.search-results-modal');
    if (modal) {
        modal.remove();
    }
    
    // Show booking confirmation
    setTimeout(() => {
        showBookingConfirmation(type, name);
    }, 1500);
}

function showBookingConfirmation(type, name) {
    const confirmationModal = document.createElement('div');
    confirmationModal.className = 'booking-confirmation-modal';
    
    confirmationModal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="confirmation-header">
                    <div class="success-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h2>Booking Confirmed!</h2>
                </div>
                <div class="confirmation-body">
                    <p>Your ${type} booking for <strong>${name}</strong> has been confirmed.</p>
                    <div class="booking-details">
                        <div class="detail-item">
                            <strong>Booking ID:</strong> TY${Date.now().toString().slice(-6)}
                        </div>
                        <div class="detail-item">
                            <strong>Booking Date:</strong> ${new Date().toLocaleDateString()}
                        </div>
                        <div class="detail-item">
                            <strong>Payment Status:</strong> <span class="status-paid">Paid</span>
                        </div>
                    </div>
                    <p class="confirmation-note">
                        <i class="fas fa-info-circle"></i>
                        A confirmation email has been sent to your registered email address.
                    </p>
                </div>
                <div class="confirmation-actions">
                    <button class="btn" onclick="downloadTicket()">
                        <i class="fas fa-download"></i> Download Ticket
                    </button>
                    <button class="btn btn-outline" onclick="this.closest('.booking-confirmation-modal').remove()">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(confirmationModal);
    
    // Auto close after 10 seconds
    setTimeout(() => {
        if (confirmationModal.parentNode) {
            confirmationModal.remove();
        }
    }, 10000);
}

function downloadTicket() {
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Ticket downloaded successfully!', 'success');
    }
    
    // In a real app, this would generate and download a PDF ticket
    console.log('Downloading ticket...');
}

// Form auto-fill for returning users
function initAutoFill() {
    // Load saved user preferences
    const savedPreferences = JSON.parse(localStorage.getItem('userBookingPreferences') || '{}');
    
    if (Object.keys(savedPreferences).length > 0) {
        // Auto-fill common fields
        if (savedPreferences.defaultFrom) {
            document.querySelectorAll('input[id$="-from"]').forEach(input => {
                if (!input.value) input.value = savedPreferences.defaultFrom;
            });
        }
        
        if (savedPreferences.preferredClass) {
            document.querySelectorAll('select[id$="-class"]').forEach(select => {
                select.value = savedPreferences.preferredClass;
            });
        }
    }
    
    // Save preferences when user books
    document.addEventListener('booking-completed', (e) => {
        const preferences = {
            defaultFrom: e.detail.from,
            preferredClass: e.detail.class,
            lastBookingDate: new Date().toISOString()
        };
        
        localStorage.setItem('userBookingPreferences', JSON.stringify(preferences));
    });
}

// Price alerts
function initPriceAlerts() {
    // Add price alert buttons to forms
    const forms = document.querySelectorAll('.booking-form');
    
    forms.forEach(form => {
        const alertBtn = document.createElement('button');
        alertBtn.type = 'button';
        alertBtn.className = 'btn btn-outline price-alert-btn';
        alertBtn.innerHTML = '<i class="fas fa-bell"></i> Set Price Alert';
        
        alertBtn.addEventListener('click', () => {
            setPriceAlert(form);
        });
        
        const submitBtn = form.querySelector('.search-btn');
        if (submitBtn) {
            submitBtn.parentNode.insertBefore(alertBtn, submitBtn.nextSibling);
        }
    });
}

function setPriceAlert(form) {
    const formData = getFormData(form);
    
    if (!formData.from || !formData.to) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please enter from and to locations first', 'error');
        }
        return;
    }
    
    const alertModal = document.createElement('div');
    alertModal.className = 'price-alert-modal';
    
    alertModal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Set Price Alert</h3>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <p>Get notified when prices drop for your route:</p>
                    <div class="route-info">
                        <strong>${formData.from}</strong> → <strong>${formData.to}</strong>
                    </div>
                    <div class="form-group">
                        <label for="alert-price">Alert me when price drops below:</label>
                        <input type="number" id="alert-price" placeholder="Enter amount in ₹">
                    </div>
                    <div class="form-group">
                        <label for="alert-email">Email for notifications:</label>
                        <input type="email" id="alert-email" placeholder="your@email.com">
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn" onclick="confirmPriceAlert()">
                        Set Alert
                    </button>
                    <button class="btn btn-outline" onclick="this.closest('.price-alert-modal').remove()">
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(alertModal);
    
    // Close modal functionality
    const closeBtn = alertModal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => alertModal.remove());
}

function confirmPriceAlert() {
    const price = document.getElementById('alert-price').value;
    const email = document.getElementById('alert-email').value;
    
    if (!price || !email) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please fill all fields', 'error');
        }
        return;
    }
    
    // Save price alert
    const alerts = JSON.parse(localStorage.getItem('priceAlerts') || '[]');
    alerts.push({
        id: Date.now(),
        price: price,
        email: email,
        route: `${document.querySelector('.booking-form.active input[id$="-from"]').value} → ${document.querySelector('.booking-form.active input[id$="-to"]').value}`,
        createdAt: new Date().toISOString()
    });
    
    localStorage.setItem('priceAlerts', JSON.stringify(alerts));
    
    document.querySelector('.price-alert-modal').remove();
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Price alert set successfully!', 'success');
    }
}

// Initialize everything
function initTicketsPage() {
    initBookingTabs();
    initFormSubmissions();
    initSwapCities();
    initCitySuggestions();
    initPassengerCounters();
    initQuickBooking();
    initRadioButtons();
    initDateValidation();
    initAutoFill();
    initPriceAlerts();
    
    console.log('Tickets page initialized successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initTicketsPage);

// Export for global access
window.TicketsPage = {
    bookTicket,
    downloadTicket,
    setPriceAlert,
    confirmPriceAlert,
    showBookingConfirmation
};