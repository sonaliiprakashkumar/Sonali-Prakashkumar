const sampleData = [
  {
    name: "New York",
    main: { temp: 22, humidity: 60 },
    weather: [{ icon: "01d", description: "Clear sky" }]
  },
  {
    name: "London",
    main: { temp: 18, humidity: 70 },
    weather: [{ icon: "04d", description: "Cloudy" }]
  },
  {
    name: "Tokyo",
    main: { temp: 26, humidity: 65 },
    weather: [{ icon: "10d", description: "Rainy" }]
  },
  {
    name: "Sydney",
    main: { temp: 24, humidity: 50 },
    weather: [{ icon: "01d", description: "Sunny" }]
  },
  {
    name: "Mumbai",
    main: { temp: 30, humidity: 80 },
    weather: [{ icon: "09d", description: "Shower rain" }]
  },
  {

    name: "Tiruchengode",
    main: { temp: 22, humidity: 88 },
    weather: [{ icon: "10d", description: "Sun Mode" }]

  },
];

const weatherCards = document.getElementById('weatherCards');
const fetchWeatherBtn = document.getElementById('fetchWeatherBtn');
const cityInput = document.getElementById('cityInput');
let storedWeatherData = [...sampleData];
function renderCard({ name, main: { temp, humidity }, weather }) {
  const [{ icon, description }] = weather;
  return `
    <div class="card">
      <h3>${name}</h3>
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
      <p>Temp: ${temp}°C</p>
      <p>Humidity: ${humidity}%</p>
      <p>${description}</p>
    </div>
  `;
}

// Display weather cards
function displayWeather(data = storedWeatherData) {
  if (!data.length) {
    weatherCards.innerHTML = '<p>No weather data available.</p>';
    return;
  }
  weatherCards.innerHTML = data.map(renderCard).join('');
}

// Button click event (filters sample data by input city)
fetchWeatherBtn.addEventListener('click', () => {
  const city = cityInput.value.trim().toLowerCase();
  if (city) {
    const filteredData = storedWeatherData.filter(d => d.name.toLowerCase().includes(city));
    displayWeather(filteredData.length ? filteredData : [{ name: city, main: { temp: "--", humidity: "--" }, weather: [{ icon: "01d", description: "Data not found" }] }]);
  } else {
    displayWeather();
  }
});

// Initial display
displayWeather();