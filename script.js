document.getElementById('registrationForm').addEventListener('submit', function(e) {
    // Reset all error messages first
    const errorSpans = document.querySelectorAll('.error-msg');
    errorSpans.forEach(span => span.innerText = '');

    let isValid = true;

    // 1. Validate Name (Required)
    const name = document.getElementById('name').value.trim();
    if (name === '') {
        document.getElementById('nameError').innerText = 'Name is required.';
        isValid = false;
    }

    // 2. Validate Email (Format check using Regex)
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        document.getElementById('emailError').innerText = 'Email is required.';
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').innerText = 'Please enter a valid email format.';
        isValid = false;
    }

    // 3. Validate Password (Length check)
    const password = document.getElementById('password').value;
    if (password === '') {
        document.getElementById('passwordError').innerText = 'Password is required.';
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('passwordError').innerText = 'Password must be at least 6 characters.';
        isValid = false;
    }

    // 4. Validate Gender (Radio button selection)
    const genderMale = document.getElementById('male').checked;
    const genderFemale = document.getElementById('female').checked;
    if (!genderMale && !genderFemale) {
        document.getElementById('genderError').innerText = 'Please select a gender.';
        isValid = false;
    }

    // 5. Validate Course (Dropdown selection)
    const course = document.getElementById('course').value;
    if (course === '') {
        document.getElementById('courseError').innerText = 'Please select a course.';
        isValid = false;
    }

    // If validation fails, prevent the form from submitting to PHP
    if (!isValid) {
        e.preventDefault(); 
    }
});