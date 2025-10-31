// Events Page JavaScript

let currentCalendarMonth = new Date().getMonth();
let currentCalendarYear = new Date().getFullYear();

// Tab functionality
function initEventTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            button.classList.add('active');
            const targetContent = document.getElementById(`${tabId}-tab`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
            
            // Initialize calendar if calendar tab is selected
            if (tabId === 'calendar') {
                updateCalendar();
            }
        });
    });
}

// Event filters
function initEventFilters() {
    const templeFilter = document.getElementById('temple-filter');
    const locationFilter = document.getElementById('location-filter');
    const categoryFilter = document.getElementById('category-filter');
    const dateFilter = document.getElementById('date-filter');
    
    [templeFilter, locationFilter, categoryFilter, dateFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function applyFilters() {
    const temple = document.getElementById('temple-filter')?.value || '';
    const location = document.getElementById('location-filter')?.value || '';
    const category = document.getElementById('category-filter')?.value || '';
    const date = document.getElementById('date-filter')?.value || '';
    
    const eventCards = document.querySelectorAll('.event-card');
    
    eventCards.forEach(card => {
        let shouldShow = true;
        
        // For demo purposes, we'll show all events
        // In a real app, you'd filter based on actual event data
        if (date) {
            // Simple date filtering example
            const eventDateElement = card.querySelector('.event-date .day');
            if (eventDateElement) {
                const eventDay = eventDateElement.textContent;
                const selectedDate = new Date(date);
                const selectedDay = selectedDate.getDate().toString();
                
                shouldShow = eventDay === selectedDay;
            }
        }
        
        card.style.display = shouldShow ? 'block' : 'none';
    });
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Filters applied successfully!', 'info');
    }
}

// Event card interactions
function initEventCards() {
    // Event detail buttons
    document.querySelectorAll('.btn-small').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const eventCard = btn.closest('.event-card');
            const eventTitle = eventCard.querySelector('h3')?.textContent || 'Event';
            
            if (btn.textContent.trim() === 'Details') {
                showEventDetails(eventTitle, eventCard);
            } else if (btn.textContent.trim() === 'Remind Me') {
                addEventReminder(eventTitle);
            } else if (btn.textContent.trim() === 'View Photos') {
                viewEventPhotos(eventTitle);
            } else if (btn.textContent.trim() === 'Event Report') {
                viewEventReport(eventTitle);
            }
        });
    });
    
    // Share buttons
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const eventCard = btn.closest('.event-card, .featured-event');
            const eventTitle = eventCard.querySelector('h2, h3')?.textContent || 'Event';
            shareEvent(eventTitle);
        });
    });
    
    // Add to calendar buttons
    document.querySelectorAll('.btn-outline').forEach(btn => {
        if (btn.textContent.includes('Add to Calendar')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const eventCard = btn.closest('.featured-event');
                const eventTitle = eventCard.querySelector('h2')?.textContent || 'Event';
                addToCalendar(eventTitle);
            });
        }
    });
}

function showEventDetails(eventTitle, eventCard) {
    const modal = createEventModal(eventTitle, eventCard);
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    const modalOverlay = modal.querySelector('.modal-overlay');
    
    [closeBtn, modalOverlay].forEach(element => {
        if (element) {
            element.addEventListener('click', (e) => {
                if (e.target === element) {
                    modal.remove();
                }
            });
        }
    });
    
    // Prevent modal content clicks from closing modal
    modal.querySelector('.modal-content').addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function createEventModal(eventTitle, eventCard) {
    const modal = document.createElement('div');
    modal.className = 'event-modal';
    
    const location = eventCard.querySelector('.location p')?.textContent || 'Location not specified';
    const time = eventCard.querySelector('.time, .event-time')?.textContent || 'Time not specified';
    const description = eventCard.querySelector('.description')?.textContent || 'No description available';
    const category = eventCard.querySelector('.category')?.textContent || 'Event';
    
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${eventTitle}</h2>
                    <button class="close-modal">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="event-detail-info">
                        <div class="detail-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${location}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-clock"></i>
                            <span>${time}</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-tag"></i>
                            <span>${category}</span>
                        </div>
                    </div>
                    <div class="event-description">
                        <h3>About this Event</h3>
                        <p>${description}</p>
                        <p>Join us for this spiritual gathering where devotees come together to celebrate and connect with the divine. This event includes traditional ceremonies, community participation, and spiritual discourse.</p>
                    </div>
                    <div class="event-actions">
                        <button class="btn" onclick="addEventReminder('${eventTitle}')">
                            <i class="fas fa-bell"></i> Remind Me
                        </button>
                        <button class="btn btn-outline" onclick="shareEvent('${eventTitle}')">
                            <i class="fas fa-share-alt"></i> Share Event
                        </button>
                        <button class="btn btn-outline" onclick="addToCalendar('${eventTitle}')">
                            <i class="fas fa-calendar-plus"></i> Add to Calendar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return modal;
}

function addEventReminder(eventTitle) {
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Reminder set for ${eventTitle}`, 'success');
    }
    
    // In a real app, this would set up actual notifications
    console.log(`Setting reminder for: ${eventTitle}`);
}

function shareEvent(eventTitle) {
    if (navigator.share) {
        navigator.share({
            title: `${eventTitle} - TapYatra`,
            text: `Join us for ${eventTitle}`,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        const url = `${window.location.origin}${window.location.pathname}#${eventTitle.toLowerCase().replace(/\s+/g, '-')}`;
        navigator.clipboard.writeText(url).then(() => {
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification('Event link copied to clipboard!', 'success');
            }
        });
    }
}

function addToCalendar(eventTitle) {
    // Create a simple calendar event (ICS format would be ideal)
    const now = new Date();
    const eventDate = new Date(now.getTime() + 24 * 60 * 60 * 1000); // Tomorrow for demo
    
    const eventDetails = {
        title: eventTitle,
        start: eventDate,
        description: `Join us for ${eventTitle} at TapYatra`
    };
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`${eventTitle} added to calendar!`, 'success');
    }
    
    console.log('Calendar event:', eventDetails);
}

function viewEventPhotos(eventTitle) {
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Opening photo gallery for ${eventTitle}`, 'info');
    }
    
    // In a real app, this would open a photo gallery
    console.log(`View photos for: ${eventTitle}`);
}

function viewEventReport(eventTitle) {
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification(`Opening event report for ${eventTitle}`, 'info');
    }
    
    // In a real app, this would show event statistics and report
    console.log(`View report for: ${eventTitle}`);
}

// Calendar functionality
function initCalendar() {
    const prevBtn = document.getElementById('prev-month');
    const nextBtn = document.getElementById('next-month');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentCalendarMonth--;
            if (currentCalendarMonth < 0) {
                currentCalendarMonth = 11;
                currentCalendarYear--;
            }
            updateCalendar();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentCalendarMonth++;
            if (currentCalendarMonth > 11) {
                currentCalendarMonth = 0;
                currentCalendarYear++;
            }
            updateCalendar();
        });
    }
    
    // Calendar day clicks
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('calendar-day') && e.target.classList.contains('has-event')) {
            const day = e.target.textContent.trim();
            showDayEvents(day);
        }
    });
}

function updateCalendar() {
    const monthYearElement = document.getElementById('calendar-month-year');
    const calendarGrid = document.querySelector('.calendar-grid');
    
    if (!monthYearElement || !calendarGrid) return;
    
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    monthYearElement.textContent = `${monthNames[currentCalendarMonth]} ${currentCalendarYear}`;
    
    // Clear existing days (keep headers)
    const dayElements = calendarGrid.querySelectorAll('.calendar-day');
    dayElements.forEach(day => day.remove());
    
    // Generate calendar days
    const firstDay = new Date(currentCalendarYear, currentCalendarMonth, 1);
    const lastDay = new Date(currentCalendarYear, currentCalendarMonth + 1, 0);
    const startingDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Mark certain days as having events (demo)
        if ([15, 18, 22, 25].includes(day) && currentCalendarMonth === 11) {
            dayElement.classList.add('has-event');
            const eventDot = document.createElement('div');
            eventDot.className = 'event-dot';
            dayElement.appendChild(eventDot);
        }
        
        // Highlight today
        const today = new Date();
        if (day === today.getDate() && 
            currentCalendarMonth === today.getMonth() && 
            currentCalendarYear === today.getFullYear()) {
            dayElement.classList.add('today');
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

function showDayEvents(day) {
    // Sample events for demo
    const events = {
        '15': ['Gita Jayanti Celebration - ISKCON Delhi'],
        '18': ['Margashirsha Purnima - Various Temples'],
        '22': ['Winter Solstice Celebration - Konark Sun Temple'],
        '25': ['Christmas Prayer Service - St. Thomas Cathedral']
    };
    
    const dayEvents = events[day] || [];
    
    if (dayEvents.length > 0) {
        const eventsList = dayEvents.map(event => `<li>${event}</li>`).join('');
        
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification(`Events on ${day}th: ${dayEvents.join(', ')}`, 'info');
        }
    } else {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification(`No events scheduled for ${day}th`, 'info');
        }
    }
}

// Event search functionality
function initEventSearch() {
    const searchInput = document.querySelector('.search-container input');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const eventCards = document.querySelectorAll('.event-card, .featured-event');
            
            eventCards.forEach(card => {
                const title = card.querySelector('h2, h3')?.textContent.toLowerCase() || '';
                const location = card.querySelector('.location, .event-location')?.textContent.toLowerCase() || '';
                const description = card.querySelector('.description, .event-description')?.textContent.toLowerCase() || '';
                
                const matches = title.includes(searchTerm) || 
                               location.includes(searchTerm) || 
                               description.includes(searchTerm);
                
                card.style.display = matches ? 'block' : 'none';
            });
        });
    }
}

// Notification settings for events
function initEventNotifications() {
    // Add notification preferences
    const eventsHeader = document.querySelector('.events-header');
    
    if (eventsHeader) {
        const notificationToggle = document.createElement('div');
        notificationToggle.className = 'notification-toggle';
        notificationToggle.innerHTML = `
            <label class="toggle-label">
                <input type="checkbox" id="event-notifications" checked>
                <span class="toggle-slider"></span>
                Enable event notifications
            </label>
        `;
        
        eventsHeader.appendChild(notificationToggle);
        
        const checkbox = notificationToggle.querySelector('#event-notifications');
        checkbox.addEventListener('change', (e) => {
            const isEnabled = e.target.checked;
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(
                    `Event notifications ${isEnabled ? 'enabled' : 'disabled'}`, 
                    isEnabled ? 'success' : 'info'
                );
            }
            
            // Store preference
            if (window.TapYatra && window.TapYatra.StorageUtils) {
                window.TapYatra.StorageUtils.set('eventNotifications', isEnabled);
            }
        });
        
        // Load saved preference
        if (window.TapYatra && window.TapYatra.StorageUtils) {
            const savedPreference = window.TapYatra.StorageUtils.get('eventNotifications');
            if (savedPreference !== null) {
                checkbox.checked = savedPreference;
            }
        }
    }
}

// Export events to calendar
function initExportCalendar() {
    const exportBtn = document.createElement('button');
    exportBtn.className = 'btn export-calendar-btn';
    exportBtn.innerHTML = '<i class="fas fa-download"></i> Export Calendar';
    
    const eventsControls = document.querySelector('.events-controls .container');
    if (eventsControls) {
        eventsControls.appendChild(exportBtn);
        
        exportBtn.addEventListener('click', () => {
            exportEventsToCalendar();
        });
    }
}

function exportEventsToCalendar() {
    // Create ICS file content
    const events = [
        {
            title: 'Gita Jayanti Celebration',
            start: '20241215T060000Z',
            end: '20241215T220000Z',
            location: 'ISKCON Temple, Delhi',
            description: 'Grand celebration of the birth of Bhagavad Gita'
        },
        {
            title: 'Margashirsha Purnima',
            start: '20241218T000000Z',
            end: '20241218T235900Z',
            location: 'Various Temples Nationwide',
            description: 'Sacred full moon day with special significance'
        }
    ];
    
    let icsContent = 'BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//TapYatra//Events//EN\n';
    
    events.forEach(event => {
        icsContent += `BEGIN:VEVENT\n`;
        icsContent += `SUMMARY:${event.title}\n`;
        icsContent += `DTSTART:${event.start}\n`;
        icsContent += `DTEND:${event.end}\n`;
        icsContent += `LOCATION:${event.location}\n`;
        icsContent += `DESCRIPTION:${event.description}\n`;
        icsContent += `END:VEVENT\n`;
    });
    
    icsContent += 'END:VCALENDAR';
    
    // Create and download file
    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tapyatra-events.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Calendar file downloaded!', 'success');
    }
}

// Initialize everything
function initEventsPage() {
    initEventTabs();
    initEventFilters();
    initEventCards();
    initCalendar();
    initEventSearch();
    initEventNotifications();
    initExportCalendar();
    
    // Initialize calendar view
    updateCalendar();
    
    console.log('Events page initialized successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initEventsPage);

// Export for global access
window.EventsPage = {
    showEventDetails,
    addEventReminder,
    shareEvent,
    addToCalendar,
    updateCalendar,
    exportEventsToCalendar
};