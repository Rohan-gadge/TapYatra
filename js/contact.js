// Contact Page JavaScript

// Form validation and submission
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmission);
        
        // Real-time validation
        const formFields = contactForm.querySelectorAll('input, select, textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => clearFieldError(field));
        });
    }
}

function handleFormSubmission(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate all fields
    if (!validateForm(form)) {
        if (window.TapYatra && window.TapYatra.showNotification) {
            window.TapYatra.showNotification('Please fix the errors in the form', 'error');
        }
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const originalBtnText = submitBtn.innerHTML;
    
    if (window.TapYatra && window.TapYatra.showLoading) {
        window.TapYatra.showLoading(submitBtn);
    }
    
    // Simulate form submission
    setTimeout(() => {
        // Hide loading state
        if (window.TapYatra && window.TapYatra.hideLoading) {
            window.TapYatra.hideLoading(submitBtn, originalBtnText);
        }
        
        // Show success message
        showFormSuccess();
        
        // Reset form
        form.reset();
        clearAllErrors();
        
    }, 2000);
}

function validateForm(form) {
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const phone = form.querySelector('#phone');
    const subject = form.querySelector('#subject');
    const message = form.querySelector('#message');
    const privacy = form.querySelector('#privacy');
    
    let isValid = true;
    
    // Name validation
    if (!name.value.trim()) {
        showFieldError(name, 'Name is required');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showFieldError(name, 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Email validation
    if (!email.value.trim()) {
        showFieldError(email, 'Email is required');
        isValid = false;
    } else if (!validateEmail(email.value)) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Phone validation (optional but if provided, must be valid)
    if (phone.value.trim() && !validatePhone(phone.value)) {
        showFieldError(phone, 'Please enter a valid phone number');
        isValid = false;
    }
    
    // Subject validation
    if (!subject.value) {
        showFieldError(subject, 'Please select a subject');
        isValid = false;
    }
    
    // Message validation
    if (!message.value.trim()) {
        showFieldError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showFieldError(message, 'Message must be at least 10 characters');
        isValid = false;
    }
    
    // Privacy policy validation
    if (!privacy.checked) {
        showFieldError(privacy, 'You must agree to the Privacy Policy and Terms of Service');
        isValid = false;
    }
    
    return isValid;
}

function validateField(field) {
    const fieldId = field.id;
    const value = field.value.trim();
    
    clearFieldError(field);
    
    switch (fieldId) {
        case 'name':
            if (!value) {
                showFieldError(field, 'Name is required');
                return false;
            } else if (value.length < 2) {
                showFieldError(field, 'Name must be at least 2 characters');
                return false;
            }
            break;
            
        case 'email':
            if (!value) {
                showFieldError(field, 'Email is required');
                return false;
            } else if (!validateEmail(value)) {
                showFieldError(field, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'phone':
            if (value && !validatePhone(value)) {
                showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
            break;
            
        case 'subject':
            if (!value) {
                showFieldError(field, 'Please select a subject');
                return false;
            }
            break;
            
        case 'message':
            if (!value) {
                showFieldError(field, 'Message is required');
                return false;
            } else if (value.length < 10) {
                showFieldError(field, 'Message must be at least 10 characters');
                return false;
            }
            break;
            
        case 'privacy':
            if (!field.checked) {
                showFieldError(field, 'You must agree to the Privacy Policy and Terms of Service');
                return false;
            }
            break;
    }
    
    return true;
}

function showFieldError(field, message) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    field.classList.add('error');
}

function clearFieldError(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    field.classList.remove('error');
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
    
    const errorFields = document.querySelectorAll('.error');
    errorFields.forEach(field => {
        field.classList.remove('error');
    });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
    return phoneRegex.test(phone);
}

function showFormSuccess() {
    const formMessages = document.getElementById('form-messages');
    
    if (formMessages) {
        formMessages.innerHTML = `
            <div class="success-message">
                <div class="success-content">
                    <i class="fas fa-check-circle"></i>
                    <h3>Message Sent Successfully!</h3>
                    <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                    <button class="close-message" onclick="this.parentElement.parentElement.remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            const successMessage = formMessages.querySelector('.success-message');
            if (successMessage) {
                successMessage.remove();
            }
        }, 5000);
    }
    
    if (window.TapYatra && window.TapYatra.showNotification) {
        window.TapYatra.showNotification('Message sent successfully!', 'success');
    }
}

// FAQ and Quick Help Links
function initQuickHelp() {
    const faqLinks = document.querySelectorAll('.faq-link');
    
    faqLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const linkText = link.textContent.trim();
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`Opening ${linkText}...`, 'info');
            }
            
            // In a real app, these would navigate to respective pages
            console.log(`Navigate to: ${linkText}`);
        });
    });
}

// Social Media Links
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.querySelector('span').textContent;
            
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`Opening ${platform}...`, 'info');
            }
            
            // In a real app, these would open social media pages
            console.log(`Open ${platform} page`);
        });
    });
}

// Character counter for message field
function initCharacterCounter() {
    const messageField = document.getElementById('message');
    
    if (messageField) {
        // Create character counter
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.innerHTML = '<span id="char-count">0</span>/500 characters';
        
        messageField.parentNode.appendChild(counter);
        
        messageField.addEventListener('input', () => {
            const charCount = messageField.value.length;
            const charCountSpan = document.getElementById('char-count');
            
            if (charCountSpan) {
                charCountSpan.textContent = charCount;
                
                if (charCount > 450) {
                    counter.style.color = '#e74c3c';
                } else if (charCount > 400) {
                    counter.style.color = '#f39c12';
                } else {
                    counter.style.color = '#7f8c8d';
                }
            }
            
            // Limit to 500 characters
            if (charCount > 500) {
                messageField.value = messageField.value.substring(0, 500);
            }
        });
    }
}

// Auto-complete for common subjects
function initSubjectAutocomplete() {
    const subjectField = document.getElementById('subject');
    
    if (subjectField) {
        subjectField.addEventListener('change', () => {
            const messageField = document.getElementById('message');
            const selectedSubject = subjectField.value;
            
            // Pre-fill message with relevant template based on subject
            if (messageField && !messageField.value.trim()) {
                let template = '';
                
                switch (selectedSubject) {
                    case 'technical':
                        template = 'I am experiencing a technical issue with:\n\nDevice: \nBrowser: \nDescription of the problem: \n\nSteps I\'ve already tried: ';
                        break;
                    case 'feedback':
                        template = 'I would like to provide feedback about:\n\nWhat I liked: \n\nSuggestions for improvement: ';
                        break;
                    case 'partnership':
                        template = 'I am interested in partnering with TapYatra for:\n\nCompany/Organization: \nType of partnership: \nProposal details: ';
                        break;
                    case 'content':
                        template = 'I have a content suggestion:\n\nType of content: \nDetails: \nWhy this would be valuable: ';
                        break;
                    case 'general':
                        template = 'Hello TapYatra team,\n\nI have a question about: ';
                        break;
                }
                
                if (template) {
                    messageField.value = template;
                    messageField.focus();
                    // Trigger input event to update character counter
                    messageField.dispatchEvent(new Event('input'));
                }
            }
        });
    }
}

// Map interaction (placeholder)
function initMap() {
    const mapContainer = document.querySelector('.map-placeholder');
    
    if (mapContainer) {
        mapContainer.addEventListener('click', () => {
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification('Opening interactive map...', 'info');
            }
            
            // In a real app, this would initialize Google Maps or similar
            console.log('Initialize interactive map');
        });
    }
}

// Contact method preference
function initContactPreferences() {
    // Add contact method preference to form
    const formContainer = document.querySelector('.contact-form');
    
    if (formContainer) {
        const preferenceGroup = document.createElement('div');
        preferenceGroup.className = 'form-group';
        preferenceGroup.innerHTML = `
            <label>Preferred Contact Method</label>
            <div class="radio-group">
                <label class="radio-label">
                    <input type="radio" name="contact-preference" value="email" checked>
                    <span class="radio-custom"></span>
                    Email
                </label>
                <label class="radio-label">
                    <input type="radio" name="contact-preference" value="phone">
                    <span class="radio-custom"></span>
                    Phone
                </label>
                <label class="radio-label">
                    <input type="radio" name="contact-preference" value="both">
                    <span class="radio-custom"></span>
                    Either
                </label>
            </div>
        `;
        
        // Insert before the newsletter checkbox
        const newsletterGroup = formContainer.querySelector('.checkbox-group');
        if (newsletterGroup) {
            formContainer.insertBefore(preferenceGroup, newsletterGroup);
        }
    }
}

// Priority level for urgent inquiries
function initPriorityLevel() {
    const subjectField = document.getElementById('subject');
    
    if (subjectField) {
        // Add priority field after subject
        const priorityGroup = document.createElement('div');
        priorityGroup.className = 'form-group';
        priorityGroup.innerHTML = `
            <label for="priority">Priority Level</label>
            <select id="priority" name="priority">
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
            </select>
            <small class="field-help">Select "Urgent" only for critical issues requiring immediate attention</small>
        `;
        
        subjectField.parentNode.parentNode.insertBefore(priorityGroup, subjectField.parentNode.nextSibling);
        
        // Show warning for urgent priority
        const prioritySelect = priorityGroup.querySelector('#priority');
        prioritySelect.addEventListener('change', () => {
            if (prioritySelect.value === 'urgent') {
                if (window.TapYatra && window.TapYatra.showNotification) {
                    window.TapYatra.showNotification('For urgent technical issues, please call our support line directly.', 'warning');
                }
            }
        });
    }
}

// File attachment support
function initFileAttachment() {
    const messageGroup = document.querySelector('#message').parentNode;
    
    if (messageGroup) {
        const attachmentGroup = document.createElement('div');
        attachmentGroup.className = 'form-group';
        attachmentGroup.innerHTML = `
            <label for="attachment">Attach Files (Optional)</label>
            <div class="file-upload-area" id="file-upload-area">
                <input type="file" id="attachment" name="attachment" multiple accept=".jpg,.jpeg,.png,.pdf,.doc,.docx">
                <div class="file-upload-content">
                    <i class="fas fa-cloud-upload-alt"></i>
                    <p>Click to select files or drag and drop</p>
                    <small>Max 5MB per file. Supported: JPG, PNG, PDF, DOC</small>
                </div>
            </div>
            <div class="uploaded-files" id="uploaded-files"></div>
        `;
        
        messageGroup.parentNode.insertBefore(attachmentGroup, messageGroup.nextSibling);
        
        // Handle file uploads
        const fileInput = document.getElementById('attachment');
        const uploadArea = document.getElementById('file-upload-area');
        const uploadedFiles = document.getElementById('uploaded-files');
        
        fileInput.addEventListener('change', handleFileSelect);
        
        // Drag and drop functionality
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            fileInput.files = e.dataTransfer.files;
            handleFileSelect({ target: fileInput });
        });
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    const uploadedFiles = document.getElementById('uploaded-files');
    
    uploadedFiles.innerHTML = '';
    
    Array.from(files).forEach((file, index) => {
        const fileSize = (file.size / 1024 / 1024).toFixed(2);
        
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            if (window.TapYatra && window.TapYatra.showNotification) {
                window.TapYatra.showNotification(`File "${file.name}" is too large. Maximum size is 5MB.`, 'error');
            }
            return;
        }
        
        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <div class="file-info">
                <i class="fas fa-file"></i>
                <span class="file-name">${file.name}</span>
                <span class="file-size">${fileSize} MB</span>
            </div>
            <button type="button" class="remove-file" data-index="${index}">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        uploadedFiles.appendChild(fileItem);
        
        // Remove file functionality
        fileItem.querySelector('.remove-file').addEventListener('click', () => {
            fileItem.remove();
            // In a real app, you'd also remove from the FileList
        });
    });
}

// Response time indicator
function initResponseTimeIndicator() {
    const submitBtn = document.querySelector('.submit-btn');
    
    if (submitBtn) {
        const responseInfo = document.createElement('div');
        responseInfo.className = 'response-time-info';
        responseInfo.innerHTML = `
            <i class="fas fa-info-circle"></i>
            <span>We typically respond within 24 hours during business days</span>
        `;
        
        submitBtn.parentNode.insertBefore(responseInfo, submitBtn);
    }
}

// Initialize all contact page functionality
function initContactPage() {
    initContactForm();
    initQuickHelp();
    initSocialLinks();
    initCharacterCounter();
    initSubjectAutocomplete();
    initMap();
    initContactPreferences();
    initPriorityLevel();
    initFileAttachment();
    initResponseTimeIndicator();
    
    console.log('Contact page initialized successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initContactPage);

// Export for global access
window.ContactPage = {
    validateForm,
    showFormSuccess,
    clearAllErrors,
    validateEmail,
    validatePhone
};