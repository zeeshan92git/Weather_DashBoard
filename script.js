// Lottie setup
lottie.loadAnimation({
  container: document.getElementById('lottie-animation'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: './animations/Weather-storm.json',
});

const apiKey = 'dade5a65179da62ba13f64b8c5ec4ff4';

const searchBtn = document.getElementById('search-btn');
const clearBtn = document.getElementById('clear-btn');
const searchCity = document.getElementById('search-input');
const cityNameEl = document.getElementById('city-name');
const weatherDescEl = document.getElementById('weather-description');
const temperatureEl = document.getElementById('temperature');
const errorMessageEl = document.getElementById('error-message');

function kelvinToCelsius(kelvin) {
  return (kelvin - 273.15).toFixed(1);
}

async function fetchWeather(city) {
  errorMessageEl.classList.add('hidden');

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}`
    );
    if (!response.ok) {
      clearBtn.classList.remove('hidden');
      clearBtn.classList.add('block');
      throw new Error("City not found");
    }

    const data = await response.json();
    console.log(data);
    const temp = kelvinToCelsius(data.main.temp);

    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    weatherDescEl.textContent = data.weather[0].description;
    temperatureEl.textContent = `${temp}°C`;
    clearBtn.classList.remove('hidden');
    clearBtn.classList.add('block');

  } catch (error) {
    errorMessageEl.textContent = error.message;
    errorMessageEl.classList.remove('hidden');
    errorMessageEl.classList.add('block');;
    cityNameEl.textContent = 'Weather Dashboard';
    weatherDescEl.textContent = 'Enter a city to view weather info';
    temperatureEl.textContent = '--°C';
  }
}

searchBtn.addEventListener('click', () => {
  const city = searchCity.value;
  if (city) {
    fetchWeather(city);
  }
});

clearBtn.addEventListener('click', () => {
  cityNameEl.textContent = 'Weather Dashboard';
  weatherDescEl.textContent = 'Enter a city to view weather info';
  temperatureEl.textContent = '--°C';
  searchCity.value = '';
  clearBtn.classList.remove('block');
  clearBtn.classList.add('hidden');
  errorMessageEl.textContent = '';
});