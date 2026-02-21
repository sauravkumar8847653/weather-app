// Weather App Configuration
const CONFIG = {
    // Using Open-Meteo API (Free, no API key needed!)
    weatherBaseUrl: 'https://api.open-meteo.com/v1/forecast',
    geocodingUrl: 'https://geocoding-api.open-meteo.com/v1/search',
    defaultCity: 'London',
};

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsDiv = document.getElementById('suggestions');
const errorMessage = document.getElementById('errorMessage');

// Weather Icons Mapping
const weatherIconMap = {
    'clear sky': 'images/clear.png',
    'mainly clear': 'images/clear.png',
    'partly cloudy': 'images/clouds.png',
    'overcast': 'images/clouds.png',
    'foggy': 'images/mist.png',
    'light drizzle': 'images/drizzle.png',
    'moderate drizzle': 'images/drizzle.png',
    'dense drizzle': 'images/drizzle.png',
    'slight rain': 'images/rain.png',
    'moderate rain': 'images/rain.png',
    'heavy rain': 'images/rain.png',
    'slight snow': 'images/snow.png',
    'moderate snow': 'images/snow.png',
    'heavy snow': 'images/snow.png',
};

// Get weather description based on WMO code
function getWeatherDescription(code, isDay) {
    const descriptions = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Foggy',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow',
        73: 'Moderate snow',
        75: 'Heavy snow',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail',
    };
    return descriptions[code] || 'Unknown';
}

// Get icon based on weather code
function getWeatherIcon(code) {
    const description = getWeatherDescription(code).toLowerCase();
    for (const [key, value] of Object.entries(weatherIconMap)) {
        if (description.includes(key)) {
            return value;
        }
    }
    return 'images/clear.png';
}

// Format date
function formatDate(date) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

// Clear error message
function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

// Search for cities
async function searchCities(query) {
    if (query.length < 2) {
        suggestionsDiv.classList.remove('active');
        return;
    }

    try {
        const response = await fetch(
            `${CONFIG.geocodingUrl}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
        );
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            const html = data.results
                .map(city => `
                    <div class="suggestion-item" onclick="selectCity('${city.name}', ${city.latitude}, ${city.longitude})">
                        <strong>${city.name}</strong>
                        ${city.admin1 ? `, ${city.admin1}` : ''}
                        ${city.country ? `, ${city.country}` : ''}
                    </div>
                `)
                .join('');
            suggestionsDiv.innerHTML = html;
            suggestionsDiv.classList.add('active');
        } else {
            suggestionsDiv.classList.remove('active');
        }
    } catch (error) {
        console.error('Error searching cities:', error);
    }
}

// Select city from suggestions
function selectCity(cityName, latitude, longitude) {
    searchInput.value = cityName;
    suggestionsDiv.classList.remove('active');
    getWeatherByCoordinates(latitude, longitude, cityName);
}

// Get weather by coordinates
async function getWeatherByCoordinates(latitude, longitude, cityName) {
    try {
        clearError();

        // Get current weather and forecast
        const response = await fetch(
            `${CONFIG.weatherBaseUrl}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,is_day,humidity,apparent_temperature,pressure,visibility,weather_code,cloud_cover&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        const current = data.current;

        // Update UI with weather data
        document.getElementById('cityName').textContent = cityName;
        document.getElementById('date').textContent = formatDate(new Date());
        document.getElementById('temperature').textContent = Math.round(current.temperature_2m);
        document.getElementById('feelsLike').textContent = Math.round(current.apparent_temperature);
        document.getElementById('weatherDescription').textContent = getWeatherDescription(current.weather_code, current.is_day);
        document.getElementById('humidity').textContent = current.humidity + '%';
        document.getElementById('windSpeed').textContent = current.wind_speed_10m + ' m/s';
        document.getElementById('pressure').textContent = current.pressure + ' hPa';
        document.getElementById('visibility').textContent = (current.visibility / 1000).toFixed(1) + ' km';
        document.getElementById('clouds').textContent = current.cloud_cover + '%';
        
        // Set weather icon
        const iconUrl = getWeatherIcon(current.weather_code);
        document.getElementById('weatherIcon').src = iconUrl;
        document.getElementById('weatherIcon').alt = getWeatherDescription(current.weather_code);

        // Calculate UV Index (simple approximation based on time of day)
        const hour = new Date().getHours();
        const uvIndex = current.is_day ? Math.round((Math.sin((hour - 6) / 12 * Math.PI) * 8 + 2)) : 0;
        document.getElementById('uvIndex').textContent = Math.max(0, Math.min(uvIndex, 11));

    } catch (error) {
        console.error('Error fetching weather:', error);
        showError('Unable to fetch weather data. Please try again.');
    }
}

// Get weather by city name
async function getWeatherByCity(cityName) {
    try {
        clearError();

        // First, get coordinates for the city
        const geoResponse = await fetch(
            `${CONFIG.geocodingUrl}?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            showError(`City "${cityName}" not found. Please try another city.`);
            return;
        }

        const city = geoData.results[0];
        const displayName = `${city.name}${city.admin1 ? ', ' + city.admin1 : ''}${city.country ? ', ' + city.country : ''}`;
        
        getWeatherByCoordinates(city.latitude, city.longitude, displayName);

    } catch (error) {
        console.error('Error fetching weather:', error);
        showError('Unable to fetch weather data. Please try again.');
    }
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = searchInput.value.trim();
    if (city) {
        getWeatherByCity(city);
        searchInput.value = '';
        suggestionsDiv.classList.remove('active');
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = searchInput.value.trim();
        if (city) {
            getWeatherByCity(city);
            searchInput.value = '';
            suggestionsDiv.classList.remove('active');
        }
    }
});

searchInput.addEventListener('input', (e) => {
    searchCities(e.target.value);
});

// Click outside to close suggestions
document.addEventListener('click', (e) => {
    if (e.target !== searchInput && e.target !== suggestionsDiv) {
        suggestionsDiv.classList.remove('active');
    }
});

// Load default city on page load
window.addEventListener('load', () => {
    getWeatherByCity(CONFIG.defaultCity);
});