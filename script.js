// ---------------- GLOBAL FLAG ----------------
let hasInteracted = false;

// ---------------- DISPOSABLE EMAILS ----------------
const disposableDomains = [
  'tempmail.com', 'temp-mail.org', '10minutemail.com', 'guerrillamail.com',
  'mailinator.com', 'maildrop.cc', 'spam4.me', 'trashmail.com', 'yopmail.com',
  'throwaway.email', 'fakeinbox.com', 'mailnesia.com', 'temp-mail.io'
];

// ---------------- LOCATION DATA ----------------
const locationData = {
  'United States': {
    'California': ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento'],
    'Texas': ['Houston', 'Dallas', 'Austin', 'San Antonio'],
    'New York': ['New York City', 'Buffalo', 'Rochester', 'Albany'],
    'Florida': ['Miami', 'Orlando', 'Tampa', 'Jacksonville']
  },
  'Canada': {
    'Ontario': ['Toronto', 'Ottawa', 'Hamilton', 'London'],
    'British Columbia': ['Vancouver', 'Victoria', 'Surrey', 'Kelowna'],
    'Quebec': ['Montreal', 'Quebec City', 'Gatineau', 'Sherbrooke']
  },
  'United Kingdom': {
    'England': ['London', 'Manchester', 'Birmingham', 'Leeds'],
    'Scotland': ['Edinburgh', 'Glasgow', 'Aberdeen', 'Dundee'],
    'Wales': ['Cardiff', 'Swansea', 'Newport', 'Caerphilly']
  },
  'Australia': {
    'New South Wales': ['Sydney', 'Newcastle', 'Wollongong', 'Central Coast'],
    'Victoria': ['Melbourne', 'Geelong', 'Ballarat', 'Bendigo'],
    'Queensland': ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Townsville']
  }
};

// ---------------- ELEMENTS ----------------
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const countrySelect = document.getElementById('country');
const stateSelect = document.getElementById('state');
const citySelect = document.getElementById('city');

// ---------------- COUNTRY → STATE ----------------
countrySelect.addEventListener('change', function () {
  hasInteracted = true;
  stateSelect.innerHTML = '<option value="">Select State</option>';
  citySelect.innerHTML = '<option value="">Select City</option>';

  if (this.value && locationData[this.value]) {
    Object.keys(locationData[this.value]).forEach(state => {
      const option = document.createElement('option');
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
  }
  validateForm();
});

// ---------------- STATE → CITY ----------------
stateSelect.addEventListener('change', function () {
  hasInteracted = true;
  citySelect.innerHTML = '<option value="">Select City</option>';

  const country = countrySelect.value;
  if (country && this.value && locationData[country][this.value]) {
    locationData[country][this.value].forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
    });
  }
  validateForm();
});

// ---------------- PASSWORD STRENGTH ----------------
document.getElementById('password').addEventListener('input', function () {
  hasInteracted = true;

  const password = this.value;
  const strengthBar = this.parentElement.querySelector('.strength-bar');
  const strengthText = this.parentElement.querySelector('.strength-text');

  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strengthBar) strengthBar.className = 'strength-bar';
  if (strengthText) strengthText.className = 'strength-text';

  if (!password) {
    if (strengthBar) strengthBar.style.width = '0%';
    if (strengthText) strengthText.textContent = '';
  } else if (strength <= 1) {
    if (strengthBar) strengthBar.classList.add('weak');
    if (strengthText) {
      strengthText.classList.add('weak');
      strengthText.textContent = 'Weak password';
    }
  } else if (strength <= 2) {
    if (strengthBar) strengthBar.classList.add('medium');
    if (strengthText) {
      strengthText.classList.add('medium');
      strengthText.textContent = 'Medium strength';
    }
  } else {
    if (strengthBar) strengthBar.classList.add('strong');
    if (strengthText) {
      strengthText.classList.add('strong');
      strengthText.textContent = 'Strong password';
    }
  }

  validateForm();
});

// ---------------- INTERACTION LISTENERS ----------------
document.querySelectorAll('input, select').forEach(field => {
  field.addEventListener('input', () => {
    hasInteracted = true;
    validateForm();
  });
  field.addEventListener('change', () => {
    hasInteracted = true;
    validateForm();
  });
});

// ---------------- VALIDATION ----------------
function validateForm() {
  let isValid = true;

  const firstNameField = document.getElementById('firstName');
  const lastNameField = document.getElementById('lastName');
  const emailField = document.getElementById('email');
  const phoneField = document.getElementById('phone');
  const passwordField = document.getElementById('password');
  const confirmPasswordField = document.getElementById('confirmPassword');
  const termsCheckbox = document.getElementById('termsCheckbox');
  const gender = document.querySelector('input[name="gender"]:checked');

  const firstName = firstNameField.value.trim();
  const lastName = lastNameField.value.trim();
  const email = emailField.value.trim();
  const phone = phoneField.value.trim();
  const password = passwordField.value;
  const confirmPassword = confirmPasswordField.value;
  const terms = termsCheckbox.checked;

  // Helper
  const showError = (field, message) => {
    const error = field?.parentElement?.querySelector('.error-message');
    if (error) {
      error.textContent = message;
      error.classList.add('show');
    }
    field?.classList.add('error');
    isValid = false;
  };

  const clearError = (field) => {
    const error = field?.parentElement?.querySelector('.error-message');
    if (error) error.classList.remove('show');
    field?.classList.remove('error');
  };

  if (!firstName && hasInteracted) showError(firstNameField, 'First name is required');
  else clearError(firstNameField);

  if (!lastName && hasInteracted) showError(lastNameField, 'Last name is required');
  else clearError(lastNameField);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email && hasInteracted) showError(emailField, 'Email is required');
  else if (email && !emailRegex.test(email) && hasInteracted)
    showError(emailField, 'Please enter a valid email');
  else if (email) {
    const domain = email.split('@')[1].toLowerCase();
    if (disposableDomains.includes(domain))
      showError(emailField, 'Disposable email domains are not allowed');
    else clearError(emailField);
  }

  const phoneRegex = /^\+?[0-9\s\-\(\)]{8,}$/;
  if (!phone && hasInteracted) showError(phoneField, 'Phone number is required');
  else if (phone && !phoneRegex.test(phone) && hasInteracted)
    showError(phoneField, 'Please enter a valid phone number');
  else clearError(phoneField);

  if (!password && hasInteracted) showError(passwordField, 'Password is required');
  else if (password.length < 8 && hasInteracted)
    showError(passwordField, 'Password must be at least 8 characters');
  else clearError(passwordField);

  if (!confirmPassword && hasInteracted)
    showError(confirmPasswordField, 'Please confirm your password');
  else if (password !== confirmPassword && hasInteracted)
    showError(confirmPasswordField, 'Passwords do not match');
  else clearError(confirmPasswordField);

  const genderError = document
    .getElementById('genderGroup')
    ?.querySelector('.error-message');
  if (!gender && hasInteracted) {
    if (genderError) genderError.classList.add('show');
    isValid = false;
  } else if (genderError) genderError.classList.remove('show');

  const termsError = termsCheckbox.parentElement?.querySelector('.error-message');
  if (!terms && hasInteracted) {
    if (termsError) termsError.classList.add('show');
    isValid = false;
  } else if (termsError) termsError.classList.remove('show');

  submitBtn.disabled = !isValid;
  return isValid;
}

// ---------------- SUBMIT ----------------
form.addEventListener('submit', function (e) {
  e.preventDefault();
  hasInteracted = true;

  if (validateForm()) {
    form.style.display = 'none';
    document.getElementById('successContainer').style.display = 'block';
  }
});

// Initial call
validateForm();
