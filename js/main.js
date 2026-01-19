import {validateForm} from './validation.js';
import {signup} from './api.js';

const form = document.querySelector('form');
const msgBox = document.getElementById('message');

let hideTimer= null;

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if(hideTimer) {
        clearTimeout(hideTimer);
    }

    const formData = {
        username:form.username.value.trim(),
        email:form.email.value.trim(),
        password:form.password.value.trim()
    };

    const validationResult = validateForm(formData);

    if (!validationResult.valid) {
        showMessage(validationResult.message, 'error');
        return;
    }
    try {
        const resonse = await signup(formData);
        showMessage("Account created successfully 🎉", "success");
        form.reset();
    } catch (error) {
        showMessage("Signup failed. Please try again.", "error");
    }
    hiderTimer = setTimeout(() => {
        hideMessage();
    },3000);
});

function showMessage(message, type) {
    msgBox.textContent = message;
    msgBox.className = `message ${type}`;
}

function hideMessage() {
    msgBox.className = "message hidden";
}