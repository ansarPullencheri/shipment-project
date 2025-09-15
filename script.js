// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('shippingForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');

    // Form field elements
    const fields = {
        dateTime: document.getElementById('dateTime'),
        awb: document.getElementById('awb'),
        itemType: document.getElementById('itemType'),
        itemName: document.getElementById('itemName'),
        itemValue: document.getElementById('itemValue'),
        riskCoverage: document.getElementById('riskCoverage'),
        weight: document.getElementById('weight'),
        numberOfPacks: document.getElementById('numberOfPacks'),
        length: document.getElementById('length'),
        width: document.getElementById('width'),
        height: document.getElementById('height'),
        mode: document.getElementById('mode'),
        paymentMode: document.getElementById('paymentMode')
    };

    // Error message elements
    const errorElements = {
        dateTime: document.getElementById('dateTimeError'),
        awb: document.getElementById('awbError'),
        itemType: document.getElementById('itemTypeError'),
        itemName: document.getElementById('itemNameError'),
        itemValue: document.getElementById('itemValueError'),
        riskCoverage: document.getElementById('riskCoverageError'),
        weight: document.getElementById('weightError'),
        numberOfPacks: document.getElementById('numberOfPacksError'),
        length: document.getElementById('lengthError'),
        width: document.getElementById('widthError'),
        height: document.getElementById('heightError'),
        mode: document.getElementById('modeError'),
        paymentMode: document.getElementById('paymentModeError')
    };

    // Validation rules
    const validationRules = {
        dateTime: {
            required: true,
            message: 'Date and time is required'
        },
        awb: {
            required: true,
            message: 'AWB number is required'
        },
        itemType: {
            required: true,
            message: 'Item type is required'
        },
        itemName: {
            required: true,
            message: 'Item name is required'
        },
        itemValue: {
            required: true,
            message: 'Item value is required'
        },
        riskCoverage: {
            required: true,
            message: 'Risk coverage is required'
        },
        weight: {
            required: true,
            message: 'Weight is required',
            pattern: /^\d+\.?\d*$/,
            patternMessage: 'Please enter a valid weight'
        },
        numberOfPacks: {
            required: true,
            message: 'Number of packs is required',
            pattern: /^\d+$/,
            patternMessage: 'Please enter a valid number'
        },
        length: {
            required: true,
            message: 'Length is required',
            pattern: /^\d+\.?\d*$/,
            patternMessage: 'Please enter a valid length'
        },
        width: {
            required: true,
            message: 'Width is required',
            pattern: /^\d+\.?\d*$/,
            patternMessage: 'Please enter a valid width'
        },
        height: {
            required: true,
            message: 'Height is required',
            pattern: /^\d+\.?\d*$/,
            patternMessage: 'Please enter a valid height'
        },
        mode: {
            required: true,
            message: 'Shipping mode is required'
        },
        paymentMode: {
            required: true,
            message: 'Payment mode is required'
        }
    };

    // Validate individual field
    function validateField(fieldName) {
        const field = fields[fieldName];
        const errorElement = errorElements[fieldName];
        const rule = validationRules[fieldName];
        let isValid = true;
        let errorMessage = '';

        // Clear previous error state
        field.classList.remove('error');
        errorElement.textContent = '';

        // Required validation
        if (rule.required && (!field.value || field.value.trim() === '')) {
            isValid = false;
            errorMessage = rule.message;
        }

        // Pattern validation
        if (isValid && rule.pattern && field.value && !rule.pattern.test(field.value)) {
            isValid = false;
            errorMessage = rule.patternMessage;
        }

        // Special validation for numeric fields
        if (isValid && ['weight', 'numberOfPacks', 'length', 'width', 'height'].includes(fieldName)) {
            const value = parseFloat(field.value);
            if (isNaN(value) || value <= 0) {
                isValid = false;
                errorMessage = 'Please enter a positive number';
            }
        }

        // Show error if validation failed
        if (!isValid) {
            field.classList.add('error');
            errorElement.textContent = errorMessage;
        }

        return isValid;
    }

    // Validate entire form
    function validateForm() {
        let isFormValid = true;
        
        // Validate all fields
        Object.keys(fields).forEach(fieldName => {
            const fieldValid = validateField(fieldName);
            if (!fieldValid) {
                isFormValid = false;
            }
        });

        return isFormValid;
    }

    // Add real-time validation listeners
    Object.keys(fields).forEach(fieldName => {
        const field = fields[fieldName];
        
        // Validate on blur
        field.addEventListener('blur', () => {
            validateField(fieldName);
        });

        // Clear error on input
        field.addEventListener('input', () => {
            const errorElement = errorElements[fieldName];
            if (errorElement.textContent) {
                field.classList.remove('error');
                errorElement.textContent = '';
            }
        });
    });

    // Show success toast
    function showSuccessToast() {
        successMessage.classList.add('show');
        
        // Hide after 4 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 4000);
    }

    // Reset form
    function resetForm() {
        form.reset();
        
        // Clear all error states
        Object.keys(fields).forEach(fieldName => {
            fields[fieldName].classList.remove('error');
            errorElements[fieldName].textContent = '';
        });
    }

    // Collect form data
    function collectFormData() {
        const formData = {};
        
        Object.keys(fields).forEach(fieldName => {
            formData[fieldName] = fields[fieldName].value;
        });

        return formData;
    }

    // Handle form submission
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            // Scroll to first error
            const firstError = document.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                });
                firstError.focus();
            }
            return;
        }

        // Disable submit button and show loading
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Collect form data
            const formData = collectFormData();
            
            // Log form data (in real app, send to server)
            console.log('Form submitted with data:', formData);

            // Show success message
            showSuccessToast();

            // Reset form
            resetForm();

        } catch (error) {
            console.error('Form submission error:', error);
            alert('An error occurred while submitting the form. Please try again.');
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit Shipping Details';
        }
    });

    // Set default date to today
    const today = new Date().toISOString().split('T')[0];
    fields.dateTime.value = today;

    // Add click handler to close success toast
    successMessage.addEventListener('click', () => {
        successMessage.classList.remove('show');
    });

    console.log('Shipping form initialized successfully');
});