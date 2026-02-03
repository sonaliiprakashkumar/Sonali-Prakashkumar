const API_KEY = "YOUR_API_KEY";

const cards = document.querySelector("#cards");
const button = document.querySelector("#checkBtn");
const input = document.querySelector("#cityInput");

// async arrow function + default parameter
const fetchWeather = async (city = "Bangalore") => {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    return res.json();
};

// destructuring + forEach
const renderCards = ({ city, list }) => {
    cards.innerHTML = "";

    list.slice(0, 5).forEach(item => {
        const { temp } = item.main;
        const { description } = item.weather[0];

        cards.innerHTML += `
            <div class="card">
                <h3>${city.name}</h3>
                <p>${temp}°C</p>
                <p>${description}</p>
            </div>
        `;
    });
};

// Promise chaining
button.addEventListener("click", () => {
    fetchWeather(input.value)
        .then(renderCards)
        .catch(console.error);
});

// auto load default city
fetchWeather().then(renderCards);
