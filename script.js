const apiKey = "aafb7cd9ef4a7dd030f0e278b68613ca";
const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const weatherInfo = document.getElementById("weather-info");
const errorMessage = document.getElementById("error-message");

function saveToHistory(city) {
  let history = JSON.parse(localStorage.getItem("searchHistory")) || [];
  

  history = history.filter(c => c.toLowerCase() !== city.toLowerCase());
  
  
  history.unshift(city);
  
  
  history = history.slice(0, 5);
  
  localStorage.setItem("searchHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("searchHistory")) || [];
  
  let historyContainer = document.getElementById("search-history");
  
  if (!historyContainer) return;
  
  if (history.length === 0) {
    historyContainer.innerHTML = "";
    return;
  }

  historyContainer.innerHTML = `
    <p class="history-label">Recent Searches</p>
    ${history.map(city => `
      <button class="history-item" onclick="selectHistory('${city}')">${city}</button>
    `).join("")}
    <button class="clear-history" onclick="clearHistory()">Clear</button>
  `;
}

function selectHistory(city) {
  cityInput.value = city;
  getWeather(city);
}

function clearHistory() {
  localStorage.removeItem("searchHistory");
  renderHistory();
}

async function getWeather(city) {
  try {
    searchBtn.textContent = "Loading...";
    searchBtn.disabled = true;

    errorMessage.textContent = "";
    weatherInfo.style.display = "none";

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    displayWeather(data);
    saveToHistory(city);

  } catch (error) {
    errorMessage.textContent = error.message;

  } finally {
    searchBtn.textContent = "Search";
    searchBtn.disabled = false;
  }
}

function displayWeather(data) {
  document.getElementById("city-name").textContent = data.name;
  document.getElementById("country").textContent = data.sys.country;
  document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
  document.getElementById("feels-like").textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  weatherInfo.style.display = "block";
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
  }
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      getWeather(city);
    }
  }
});

renderHistory();



      

