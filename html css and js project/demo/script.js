const API_KEY = "YOUR_API_KEY_HERE";

// Default parameter for fallback city
async function getWeather(city = "Chennai") {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

// Display weather using ES6 features
function displayWeather({ city, list }) {
    const cards = document.getElementById("weatherCards");
    cards.innerHTML = "";

    // ES6 array method (map)
    list.slice(0, 5).map(item => {
        // Destructuring
        const { temp } = item.main;
        const { description } = item.weather[0];
        const date = new Date(item.dt_txt).toDateString();

        const card = `
            <div class="card">
                <h3>${city.name}</h3>
                <p>${date}</p>
                <p class="temp">${temp}°C</p>
                <p>${description}</p>
            </div>
        `;

        cards.innerHTML += card;
    });
}

// Button click handler
function loadWeather() {
    const cityName = document.getElementById("cityInput").value;

    // Promise usage
    getWeather(cityName)
        .then(data => displayWeather(data));
}

// Load default city on page load
loadWeather();
