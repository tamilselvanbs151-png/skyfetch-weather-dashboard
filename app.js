// Your OpenWeatherMap API Key
const API_KEY = 'ce895b10e0aa7e3bcda6817eaf144cad';  // Replace with your actual API key
const API_URL = 'https://api.openweathermap.org/data/2.5/weather?q=London&appid=ce895b10e0aa7e3bcda6817eaf144cad&units=metric';

// Function to fetch weather data
function getWeather(city) {
    // Build the complete URL
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;
    
    // Make API call using Axios
    axios.get(url)
        .then(function(response) {
            // Success! We got the data
            console.log('Weather Data:', response.data);
            displayWeather(response.data);
        })
        .catch(function(error) {
            // Something went wrong
            console.error('Error fetching weather:', error);
            document.getElementById('weather-display').innerHTML = 
                '<p class="loading">Could not fetch weather data. Please try again.</p>';
        });
}

// Function to display weather data
function displayWeather(data) {
    // Extract the data we need
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    
    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;
    
    // Put it on the page
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Call the function when page loads
window.addEventListener('DOMContentLoaded', () => {
    getWeather('london');
});

// --- Configuration & Elements ---
// --- 1. Elements & Configuration ---
// I've removed the underscore here to match your preference
const APIKEY = 'ce895b10e0aa7e3bcda6817eaf144cad'; 
const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const displayDiv = document.getElementById('weather-display');

// --- 2. Event Listeners (Step 4.1) ---
searchBtn.addEventListener('click', () => {
    handleSearch();
});

cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});

function handleSearch() {
    const city = cityInput.value.trim();
    if (!city) {
        showError("Please enter a city name!");
        return;
    }
    getWeather(city);
}

// --- 3. Async Logic (Step 3.2) ---
async function getWeather(city) {
    // URL updated to use APIKEY without an underscore
    const url = `https://api.openweathermap.org/data/2.5/weather?q=london&appid=ce895b10e0aa7e3bcda6817eaf144cad&units=metric`;
    
    showLoading(); 
    
    try {
        const response = await axios.get(url); 
        displayWeather(response.data);
    } catch (error) {
        // Handle city not found (404)
        if (error.response && error.response.status === 404) {
            showError("City not found. Please check your spelling!");
        } else {
            showError("Something went wrong. Please try again later.");
        }
    }
}

// --- 4. UI Functions (Step 5.1 & 3.3) ---
function showLoading() {
    displayDiv.innerHTML = `
        <div class="loading-container">
            <div class="spinner"></div>
            <p>Fetching weather data...</p>
        </div>
    `;
}

function showError(message) {
    displayDiv.innerHTML = `
        <div class="error-message">
            <h3>⚠️ Error</h3>
            <p>${message}</p>
        </div>
    `;
}

function displayWeather(data) {
    const { name, main, weather } = data;
    displayDiv.innerHTML = `
        <div class="weather-card">
            <h2>${name}</h2>
            <h1 class="temp">${Math.round(main.temp)}°C</h1>
            <p class="desc">${weather[0].description}</p>
            <div class="details">
                <span>Humidity: ${main.humidity}%</span>
            </div>
        </div>
    `;
    cityInput.value = ""; 
    cityInput.focus();
}