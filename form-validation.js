// Form Validation Script
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const outputContainer = document.getElementById('outputContainer');
    const outputTable = document.getElementById('outputTable');

    // Validation functions
    function validateFullName() {
        const fullName = document.getElementById('fullName');
        const error = document.getElementById('fullNameError');
        const value = fullName.value.trim();
        
        if (value === '') {
            showError(fullName, error, 'Please enter your full name');
            return false;
        } else if (value.length < 3) {
            showError(fullName, error, 'Name must be at least 3 characters long');
            return false;
        } else {
            clearError(fullName, error);
            return true;
        }
    }

    function validateEmail() {
        const email = document.getElementById('email');
        const error = document.getElementById('emailError');
        const value = email.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value === '') {
            showError(email, error, 'Please enter your email address');
            return false;
        } else if (!emailPattern.test(value)) {
            showError(email, error, 'Please enter a valid email address');
            return false;
        } else {
            clearError(email, error);
            return true;
        }
    }

    function validatePhone() {
        const phone = document.getElementById('phone');
        const error = document.getElementById('phoneError');
        const value = phone.value.trim();
        const phonePattern = /^[0-9\-\+\(\)\s]{10,}$/;
        
        if (value === '') {
            showError(phone, error, 'Please enter your phone number');
            return false;
        } else if (!phonePattern.test(value)) {
            showError(phone, error, 'Please enter a valid phone number (at least 10 digits)');
            return false;
        } else {
            clearError(phone, error);
            return true;
        }
    }

    function validateInquiryType() {
        const inquiryType = document.getElementById('inquiryType');
        const error = document.getElementById('inquiryTypeError');
        
        if (inquiryType.value === '') {
            showError(inquiryType, error, 'Please select a type of inquiry');
            return false;
        } else {
            clearError(inquiryType, error);
            return true;
        }
    }

    function validateContactMethod() {
        const radios = document.getElementsByName('contactMethod');
        const error = document.getElementById('contactMethodError');
        let isChecked = false;
        
        for (let radio of radios) {
            if (radio.checked) {
                isChecked = true;
                break;
            }
        }
        
        if (!isChecked) {
            showError(null, error, 'Please select a preferred contact method');
            return false;
        } else {
            clearError(null, error);
            return true;
        }
    }

    function validateMessage() {
        const message = document.getElementById('message');
        const error = document.getElementById('messageError');
        const value = message.value.trim();
        
        if (value === '') {
            showError(message, error, 'Please enter your message');
            return false;
        } else if (value.length < 10) {
            showError(message, error, 'Message must be at least 10 characters long');
            return false;
        } else {
            clearError(message, error);
            return true;
        }
    }

    // Helper functions
    function showError(field, errorElement, message) {
        if (field) {
            field.classList.add('error');
        }
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function clearError(field, errorElement) {
        if (field) {
            field.classList.remove('error');
        }
        errorElement.style.display = 'none';
    }

    // Real-time validation
    document.getElementById('fullName').addEventListener('blur', validateFullName);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('phone').addEventListener('blur', validatePhone);
    document.getElementById('inquiryType').addEventListener('change', validateInquiryType);
    document.getElementById('message').addEventListener('blur', validateMessage);

    // Contact method validation
    const contactRadios = document.getElementsByName('contactMethod');
    contactRadios.forEach(radio => {
        radio.addEventListener('change', validateContactMethod);
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isFullNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isInquiryTypeValid = validateInquiryType();
        const isContactMethodValid = validateContactMethod();
        const isMessageValid = validateMessage();
        
        if (isFullNameValid && isEmailValid && isPhoneValid && 
            isInquiryTypeValid && isContactMethodValid && isMessageValid) {
            
            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                organization: document.getElementById('organization').value.trim(),
                inquiryType: document.getElementById('inquiryType').value,
                contactMethod: document.querySelector('input[name="contactMethod"]:checked').value,
                interests: Array.from(document.querySelectorAll('input[name="interests"]:checked'))
                    .map(checkbox => checkbox.value),
                message: document.getElementById('message').value.trim(),
                submissionTime: new Date().toLocaleString()
            };
            
            // Display output
            displayOutput(formData);
            
            // Reset form
            form.reset();
            
            // Show success message and scroll to output
            showSuccessAndScroll();
        } else {
            // Show alert for incomplete form
            showValidationAlert();
        }
    });

    // Display form data in output table
    function displayOutput(data) {
        outputTable.innerHTML = `
            <tr>
                <th>Full Name</th>
                <td>${escapeHtml(data.fullName)}</td>
            </tr>
            <tr>
                <th>Email Address</th>
                <td>${escapeHtml(data.email)}</td>
            </tr>
            <tr>
                <th>Phone Number</th>
                <td>${escapeHtml(data.phone)}</td>
            </tr>
            <tr>
                <th>Organization</th>
                <td>${escapeHtml(data.organization) || 'Not provided'}</td>
            </tr>
            <tr>
                <th>Type of Inquiry</th>
                <td>${getInquiryTypeLabel(data.inquiryType)}</td>
            </tr>
            <tr>
                <th>Preferred Contact Method</th>
                <td>${getContactMethodLabel(data.contactMethod)}</td>
            </tr>
            <tr>
                <th>Areas of Interest</th>
                <td>${data.interests.length > 0 ? data.interests.map(getInterestLabel).join(', ') : 'None selected'}</td>
            </tr>
            <tr>
                <th>Message</th>
                <td>${escapeHtml(data.message)}</td>
            </tr>
            <tr>
                <th>Submission Time</th>
                <td>${escapeHtml(data.submissionTime)}</td>
            </tr>
        `;
    }

    // Show success message and scroll to output - FIXED VERSION
    function showSuccessAndScroll() {
        // Show output container immediately
        outputContainer.style.display = 'block';
        
        // Add animation classes
        outputContainer.classList.add('show');
        
        // Show success alert
        alert('✅ Form submitted successfully! Thank you for getting in touch. I will respond to your inquiry as soon as possible.');
        
        // Scroll to output container after a short delay to ensure it's rendered
        setTimeout(() => {
            outputContainer.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start'
            });
        }, 100);
    }

    // Show validation alert
    function showValidationAlert() {
        alert('❌ Please fill in all required fields correctly before submitting the form.');
        
        // Scroll to first error
        const firstError = document.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center'
            });
            firstError.focus();
        }
    }

    // Helper functions for labels
    function getInquiryTypeLabel(value) {
        const labels = {
            'job': 'Job Opportunity',
            'internship': 'Internship',
            'collaboration': 'Collaboration',
            'consultation': 'Consultation',
            'other': 'Other'
        };
        return labels[value] || value;
    }

    function getContactMethodLabel(value) {
        const labels = {
            'email': 'Email',
            'phone': 'Phone Call',
            'whatsapp': 'WhatsApp'
        };
        return labels[value] || value;
    }

    function getInterestLabel(value) {
        const labels = {
            'web-development': 'Web Development',
            'frontend': 'Frontend Development',
            'backend': 'Backend Development',
            'full-stack': 'Full Stack Development',
            'ui-ux': 'UI/UX Design'
        };
        return labels[value] || value;
    }

    // Security: Escape HTML to prevent XSS
    function escapeHtml(unsafe) {
        if (typeof unsafe !== 'string') return unsafe;
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Form reset functionality
    form.addEventListener('reset', function() {
        // Clear all error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.style.display = 'none';
        });
        
        // Remove error classes from inputs
        const errorInputs = document.querySelectorAll('.error');
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
        
        // Hide output container
        outputContainer.style.display = 'none';
        outputContainer.classList.remove('show');
        
        // Scroll to top of form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    console.log('Form validation script loaded successfully!');
});