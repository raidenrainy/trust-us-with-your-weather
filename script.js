const apiKey = "b3d5b6f79c75b41000749150ea09aea1";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityEl = document.getElementById("city");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");

searchBtn.addEventListener("click", () => {
  getWeather(cityInput.value);
});

async function getWeather(city) {
  if (!city) return;

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  const response = await fetch(url);
  const data = await response.json();

  if (data.cod !== 200) {
    alert("City not found");
    return;
  }

  cityEl.textContent = data.name;
  tempEl.textContent = Math.round(data.main.feels_like) + "°C";
  conditionEl.textContent = data.weather[0].description;
}