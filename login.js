// Minimal frontend for Login / Signup using Express backend
const loginToggle = document.getElementById('login-toggle');
const signupToggle = document.getElementById('signup-toggle');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const loginMessage = document.getElementById('login-message');
const signupMessage = document.getElementById('signup-message');

if (loginToggle && signupToggle) {
    loginToggle.addEventListener('click', () => {
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
    });

    signupToggle.addEventListener('click', () => {
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
    });
}

// Helper to show message
function showMessage(el, text, ok = true) {
    if (!el) { if (!ok) alert(text); else console.log(text); return; }
    el.textContent = text;
    el.style.color = ok ? 'green' : 'red';
}

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('login-username').value.trim();
        const password = document.getElementById('login-password').value;

        if (!username || !password) return showMessage(loginMessage, 'Please fill in all fields', false);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (!res.ok) return showMessage(loginMessage, data.message || 'Login failed', false);

            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.user.username);
            showMessage(loginMessage, 'Login successful');
            setTimeout(() => window.location.href = '/', 800);
        } catch (err) {
            showMessage(loginMessage, 'Connection error', false);
        }
    });
}

if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('signup-username').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        // Only require fields present; server will perform full validation
        if (!username || !email || !password || !confirmPassword) return showMessage(signupMessage, 'Please fill in all fields', false);

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password, confirmPassword })
            });
            const data = await res.json();
            if (!res.ok) return showMessage(signupMessage, data.message || 'Signup failed', false);

            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.user.username);
            showMessage(signupMessage, 'Account created');
            setTimeout(() => window.location.href = '/', 800);
        } catch (err) {
            showMessage(signupMessage, 'Connection error', false);
        }
    });
}
