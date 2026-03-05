const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", function(event){

if(event.key === "Enter"){
getWeather();
}

});

async function getWeather(){

const city = cityInput.value;

if(city === ""){
weatherResult.innerHTML = "Please enter a city";
return;
}

weatherResult.innerHTML = "Loading weather...";

try{

// STEP 1: GET CITY COORDINATES
const geoUrl =
`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

const geoResponse = await fetch(geoUrl);
const geoData = await geoResponse.json();

if(!geoData.results){
weatherResult.innerHTML = "❌ City not found";
return;
}

const lat = geoData.results[0].latitude;
const lon = geoData.results[0].longitude;


// STEP 2: GET WEATHER DATA
const weatherUrl =
`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

const weatherResponse = await fetch(weatherUrl);
const weatherData = await weatherResponse.json();

const temp = weatherData.current_weather.temperature;
const wind = weatherData.current_weather.windspeed;


// DISPLAY RESULT
weatherResult.innerHTML = `
<h2>📍 ${city}</h2>
<p>🌡 Temperature: ${temp}°C</p>
<p>💨 Wind Speed: ${wind} km/h</p>
`;

}
catch(error){

weatherResult.innerHTML = "⚠️ Error fetching weather data";

}

}