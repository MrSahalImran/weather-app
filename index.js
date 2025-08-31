document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM loaded, CONFIG:", CONFIG);
  const API_KEY = CONFIG.WEATHER_API_KEY;
  console.log("API_KEY:", API_KEY ? "Found" : "Missing");
  const weatherApiUrl = "https://api.openweathermap.org/data/2.5/weather";
  const forecastApiUrl = "https://api.openweathermap.org/data/2.5/forecast";

  const cityInput = document.getElementById("city-input");
  const searchBtn = document.getElementById("search-btn");
  console.log("Search button:", searchBtn);
  console.log("City input:", cityInput);
  const loader = document.getElementById("loader");
  const errorMessage = document.getElementById("error-message");
  const errorText = document.getElementById("error-text");
  const weatherContent = document.getElementById("weather-content");

  const cityNameEl = document.getElementById("city-name");
  const currentDateEl = document.getElementById("current-date");
  const weatherIconEl = document.getElementById("weather-icon");
  const temperatureEl = document.getElementById("temperature");
  const weatherDescriptionEl = document.getElementById("weather-description");
  const feelsLikeEl = document.getElementById("feels-like");
  const humidityEl = document.getElementById("humidity");
  const windSpeedEl = document.getElementById("wind-speed");
  const pressureEl = document.getElementById("pressure");
  const forecastContainer = document.getElementById("forecast");

  const weatherIcons = {
    "01d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="#FFD700" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`,
    "01n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`,
    "02d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><line x1="12" y1="1" x2="12" y2="3"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line></svg>`,
    "02n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    "03d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    "03n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>`,
    "04d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
    "04n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
    "09d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    "09n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`,
    "10d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M16 14v6"></path><path d="M8 14v6"></path><path d="M12 16v6"></path></svg>`,
    "10n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path><path d="M16 14v6"></path><path d="M8 14v6"></path><path d="M12 16v6"></path></svg>`,
    "11d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.9231L16 22l-5-5.0769"></path><path d="M16 3v19"></path><path d="M10 3l5 5.0769L21 3"></path></svg>`,
    "11n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16.9231L16 22l-5-5.0769"></path><path d="M16 3v19"></path><path d="M10 3l5 5.0769L21 3"></path></svg>`,
    "13d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="8" y1="20" x2="8.01" y2="20"></line><line x1="12" y1="18" x2="12.01" y2="18"></line><line x1="12" y1="22" x2="12.01" y2="22"></line><line x1="16" y1="16" x2="16.01" y2="16"></line><line x1="16" y1="20" x2="16.01" y2="20"></line></svg>`,
    "13n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="8" y1="20" x2="8.01" y2="20"></line><line x1="12" y1="18" x2="12.01" y2="18"></line><line x1="12" y1="22" x2="12.01" y2="22"></line><line x1="16" y1="16" x2="16.01" y2="16"></line><line x1="16" y1="20" x2="16.01" y2="20"></line></svg>`,
    "50d": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
    "50n": `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
  };

  const toggleLoading = (isLoading) => {
    loader.classList.toggle("hidden", !isLoading);
    weatherContent.classList.toggle("hidden", isLoading);
    errorMessage.classList.add("hidden");
  };

  const displayError = (message) => {
    errorText.textContent = message;
    errorMessage.classList.remove("hidden");
    weatherContent.classList.add("hidden");
    loader.classList.add("hidden");
  };

  const getWeatherData = async (city) => {
    console.log("getWeatherData called for city:", city);
    toggleLoading(true);
    try {
      console.log("Fetching weather data...");
      const weatherResponse = await fetch(
        `${weatherApiUrl}?q=${city}&appid=${API_KEY}&units=metric`
      );
      console.log("Weather response status:", weatherResponse.status);
      if (!weatherResponse.ok) {
        const errorData = await weatherResponse.json();
        throw new Error(errorData.message || "City not found");
      }
      const weatherData = await weatherResponse.json();
      console.log("Weather data received:", weatherData);

      const forecastResponse = await fetch(
        `${forecastApiUrl}?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!forecastResponse.ok)
        throw new Error("Could not fetch forecast data.");
      const forecastData = await forecastResponse.json();
      console.log("Forecast data received");

      updateUI(weatherData, forecastData);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      displayError(error.message);
    } finally {
      toggleLoading(false);
    }
  };

  const getWeatherDataByCoords = async (lat, lon) => {
    toggleLoading(true);
    try {
      const weatherResponse = await fetch(
        `${weatherApiUrl}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      if (!weatherResponse.ok)
        throw new Error("Could not fetch weather for your location.");
      const weatherData = await weatherResponse.json();

      const forecastResponse = await fetch(
        `${forecastApiUrl}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      if (!forecastResponse.ok)
        throw new Error("Could not fetch forecast data for your location.");
      const forecastData = await forecastResponse.json();

      updateUI(weatherData, forecastData);
    } catch (error) {
      console.warn("Geolocation failed. Defaulting to Jammu.");
      getWeatherData("Jammu"); // only fallback on page load
    } finally {
      toggleLoading(false);
    }
  };

  const updateUI = (weather, forecast) => {
    errorMessage.classList.add("hidden");
    weatherContent.classList.remove("hidden");

    cityNameEl.textContent = `${weather.name}, ${weather.sys.country}`;
    const now = new Date();
    currentDateEl.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    weatherIconEl.innerHTML =
      weatherIcons[weather.weather[0].icon] || weatherIcons["01d"];
    temperatureEl.textContent = `${Math.round(weather.main.temp)}°C`;
    weatherDescriptionEl.textContent = weather.weather[0].description;
    feelsLikeEl.textContent = `${Math.round(weather.main.feels_like)}°C`;
    humidityEl.textContent = `${weather.main.humidity}%`;
    windSpeedEl.textContent = `${(weather.wind.speed * 3.6).toFixed(1)} km/h`;
    pressureEl.textContent = `${weather.main.pressure} hPa`;

    forecastContainer.innerHTML = "";
    const forecastDays = {};
    for (const item of forecast.list) {
      const date = new Date(item.dt_txt).toLocaleDateString();
      if (!forecastDays[date]) {
        forecastDays[date] = { temps: [], icon: item.weather[0].icon };
      }
      forecastDays[date].temps.push(item.main.temp);
    }

    let count = 0;
    for (const date in forecastDays) {
      if (count >= 5) break;

      const dayData = forecastDays[date];
      const dayName = new Date(date).toLocaleDateString("en-US", {
        weekday: "short",
      });
      const minTemp = Math.round(Math.min(...dayData.temps));
      const maxTemp = Math.round(Math.max(...dayData.temps));
      const icon = dayData.icon;

      const forecastItem = document.createElement("div");
      forecastItem.className =
        "bg-white/10 rounded-2xl p-4 text-center flex-shrink-0 w-28";
      forecastItem.innerHTML = `
        <p class="font-semibold text-lg">${dayName}</p>
        <div class="w-12 h-12 mx-auto my-2">
           ${(weatherIcons[icon] || weatherIcons["01d"])
             .replace('width="96"', 'width="48"')
             .replace('height="96"', 'height="48"')}
        </div>
        <p class="text-lg font-semibold">${maxTemp}°</p>
        <p class="text-sm text-white/70">${minTemp}°</p>
      `;
      forecastContainer.appendChild(forecastItem);
      count++;
    }
  };

  const handleSearch = () => {
    console.log("Search function called");
    const city = cityInput.value.trim();
    console.log("City entered:", city);
    if (city) {
      console.log("Calling getWeatherData for:", city);
      getWeatherData(city);
      cityInput.value = "";
    } else {
      console.log("No city entered");
    }
  };

  console.log("Adding event listeners...");
  searchBtn.addEventListener("click", handleSearch);
  cityInput.addEventListener("keypress", (e) => {
    console.log("Key pressed:", e.key);
    if (e.key === "Enter") handleSearch();
  });

  // Default: get current location or fallback to Jammu
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        getWeatherDataByCoords(latitude, longitude);
      },
      () => {
        console.warn("Geolocation denied. Defaulting to Jammu.");
        getWeatherData("Jammu");
      }
    );
  } else {
    getWeatherData("Jammu");
  }
});
