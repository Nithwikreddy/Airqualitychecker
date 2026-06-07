const latInput = document.getElementById('latitude');
const lonInput = document.getElementById('longitude');
const checkBtn = document.getElementById('check-btn');
const profileBtn = document.getElementById('profile-btn');
const profileMenu = document.getElementById('profile-menu');
const profileUsername = document.getElementById('profile-username');
const logoutBtn = document.getElementById('logout-btn');
const authButtons = document.getElementById('auth-buttons');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const aqiList = document.querySelector('.aqi-list');
const aqiValue = document.querySelector('.aqivalue');
const covalue = document.querySelector('.covalue');
const pm25value = document.querySelector('.pm25value');
const pm10value = document.querySelector('.pm10value');
const no2value = document.querySelector('.no2value');
const o3value = document.querySelector('.o3value');
const so2value = document.querySelector('.so2value');

// Decode JWT to extract username
function decodeToken(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

// Check if user is logged in and update UI
function updateProfileUI() {
  const token = localStorage.getItem('token');
  if (token) {
    const decoded = decodeToken(token);
    if (decoded && decoded.username) {
      const firstLetter = decoded.username.charAt(0).toUpperCase();
      profileBtn.textContent = firstLetter;
      profileBtn.classList.add('logged-in');
      profileUsername.textContent = `@${decoded.username}`;
            // show profile button, hide auth buttons
            profileBtn.style.display = 'flex';
            if (authButtons) authButtons.style.display = 'none';
    }
        return;
  }
    // not logged in: show auth buttons and hide profile button
    if (authButtons) authButtons.style.display = 'flex';
    profileBtn.style.display = 'none';
    profileBtn.textContent = '👤 Profile';
    profileBtn.classList.remove('logged-in');
    profileUsername.textContent = '';
}

// Call on page load
updateProfileUI();

const hideResults = () => {
    aqiList.style.display = 'none';
};

latInput.addEventListener('input', hideResults);
lonInput.addEventListener('input', hideResults);

// Profile button click event - toggle menu if logged in
profileBtn.addEventListener('click', () => {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login.html';
    } else {
        if (profileMenu.style.display === 'none') {
            profileMenu.style.display = 'block';
        } else {
            profileMenu.style.display = 'none';
        }
    }
});

// Auth buttons navigation
if (loginBtn) loginBtn.addEventListener('click', () => { window.location.href = '/login.html#login'; });
if (signupBtn) signupBtn.addEventListener('click', () => { window.location.href = '/login.html#signup'; });

// Logout button click event
logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    profileMenu.style.display = 'none';
    updateProfileUI();
    window.location.href = '/';
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.profile-section')) {
        profileMenu.style.display = 'none';
    }
});

checkBtn.addEventListener('click', async () => {
    const lat = latInput.value;
    const lon = lonInput.value;

    if (!lat || !lon) {
        return alert('Please enter both latitude and longitude');
    }

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please log in to check air quality');
        return window.location.href = '/login.html';
    }

    try {
        const res = await fetch(`/api/air?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (res.status === 401) {
            localStorage.removeItem('token');
            alert('Session expired or unauthorized. Please login again.');
            return window.location.href = '/login.html';
        }

        if (!res.ok) throw new Error(`Upstream error ${res.status}`);

        const data = await res.json();
        const aqi = data.list[0].main.aqi;
        const components = data.list[0].components;

        aqiValue.textContent = aqi;
        covalue.textContent = components.co.toFixed(2);
        pm25value.textContent = components.pm2_5.toFixed(2);
        pm10value.textContent = components.pm10.toFixed(2);
        no2value.textContent = components.no2.toFixed(2);
        o3value.textContent = components.o3.toFixed(2);
        so2value.textContent = components.so2.toFixed(2);
        aqiList.style.display = 'block';
    } catch (error) {
        console.error('Error fetching air data:', error);
        alert('Failed to fetch air quality data.');
    }
});
