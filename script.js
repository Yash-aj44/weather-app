const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

  const city = cityInput.value;

  // Step 1: Get latitude & longitude of city
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

  const geoResponse = await fetch(geoUrl);
  const geoData = await geoResponse.json();

  if (!geoData.results) {
    weatherResult.innerHTML = "City not found";
    return;
  }

  const lat = geoData.results[0].latitude;
  const lon = geoData.results[0].longitude;

  // Step 2: Get weather using coordinates
  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  const weatherResponse = await fetch(weatherUrl);
  const weatherData = await weatherResponse.json();

  const temp = weatherData.current_weather.temperature;
  const wind = weatherData.current_weather.windspeed;

  weatherResult.innerHTML = `
    <h2>${city}</h2>
    <p>Temperature: ${temp}°C</p>
    <p>Wind Speed: ${wind} km/h</p>
  `;
}