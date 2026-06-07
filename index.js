
  const latInput = document.getElementById('latitude');
  const lonInput = document.getElementById('longitude');
  const checkBtn = document.getElementById('check-btn');
  const profileBtn = document.getElementById('profile-btn');
  const aqiList = document.querySelector('.aqi-list');
  const aqiValue = document.querySelector('.aqivalue');
  const covalue = document.querySelector('.covalue');
  const pm25value = document.querySelector('.pm25value');
  const pm10value = document.querySelector('.pm10value');
  const no2value = document.querySelector('.no2value');
  const o3value = document.querySelector('.o3value');
  const so2value = document.querySelector('.so2value');

    const hideResults = () => {
            aqiList.style.display = 'none';
    };

    latInput.addEventListener('input', hideResults);
    lonInput.addEventListener('input', hideResults);

    // Profile button click event hhiiiiiii
    profileBtn.addEventListener('click', () => {
        window.location.href = 'login.html';
    });

    checkBtn.addEventListener('click', () => {
        const lat = latInput.value;
        const lon = lonInput.value;
        console.log(`Latitude: ${lat}, Longitude: ${lon}`);
        
        // OpenWeatherMap API - Free tier with unlimited requests
        const apiKey = '3aae0e2391923ca43e9dfa5efa345ec9';
        const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;
        
        fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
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
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Failed to fetch air quality data. Make sure your API key is valid.');
        });
    })

    