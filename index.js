const { createApp } = Vue;

const weatherCodeDetails = {
  0: { description: "Clear sky", icon: "☀", note: "A beautiful clear day" },
  1: { description: "Mostly clear", icon: "🌤", note: "A lovely day ahead" },
  2: { description: "Partly cloudy", icon: "🌤", note: "A little sun, a little cloud" },
  3: { description: "Overcast", icon: "☁️", note: "Clouds are hanging around" },
  45: { description: "Foggy", icon: "🌫", note: "A misty start to the day" },
  48: { description: "Rime fog", icon: "🌫", note: "A misty start to the day" },
  51: { description: "Light drizzle", icon: "🌦", note: "A few light drizzles" },
  53: { description: "Drizzle", icon: "🌦", note: "A little drizzle is possible" },
  55: { description: "Heavy drizzle", icon: "🌧", note: "Take a light rain jacket" },
  61: { description: "Light rain", icon: "🌦", note: "Some light rain is possible" },
  63: { description: "Rain", icon: "🌧", note: "Don't forget an umbrella" },
  65: { description: "Heavy rain", icon: "🌧", note: "A rainy day ahead" },
  71: { description: "Light snow", icon: "🌨", note: "A little snow in the air" },
  73: { description: "Snow", icon: "❄️", note: "Bundle up, it may snow" },
  75: { description: "Heavy snow", icon: "❄️", note: "A snowy day ahead" },
  80: { description: "Rain showers", icon: "🌦", note: "Scattered showers possible" },
  81: { description: "Showers", icon: "🌧", note: "Keep an umbrella close" },
  82: { description: "Heavy showers", icon: "🌧", note: "Heavy showers possible" },
  95: { description: "Thunderstorms", icon: "⛈", note: "Storms may roll through" },
  96: { description: "Thunderstorms", icon: "⛈", note: "Storms may roll through" },
  99: { description: "Thunderstorms", icon: "⛈", note: "Storms may roll through" },
};

const sampleForecast = [
  { name: "Mon", description: "Sunny", icon: "☀️", low: 18, high: 26, offset: 17, range: 63 },
  { name: "Tue", description: "Partly cloudy", icon: "🌤", low: 17, high: 24, offset: 14, range: 54 },
  { name: "Wed", description: "Cloudy", icon: "☁️", low: 16, high: 22, offset: 11, range: 45 },
  { name: "Thu", description: "Sunny", icon: "☀️", low: 18, high: 27, offset: 17, range: 72 },
  { name: "Fri", description: "Light rain", icon: "🌦", low: 17, high: 23, offset: 14, range: 54 },
  { name: "Sat", description: "Sunny", icon: "☀️", low: 19, high: 28, offset: 20, range: 72 },
  { name: "Sun", description: "Partly cloudy", icon: "🌤", low: 18, high: 25, offset: 17, range: 54 },
];

const navItems = [
  {
    id: "today",
    label: "Today",
    icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 10.5 12 4l8 6.5V20H4v-9.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 20v-6h6v6" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
  },
  {
    id: "forecast",
    label: "7-day forecast",
    icon: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5.5" width="17" height="15" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M7.5 3.5v4m9-4v4M4 10h16m-11 4h2m3 0h2m-7 3h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  },
  {
    id: "saved",
    label: "Saved places",
    icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 10c0 5.2-7.5 11-7.5 11S4.5 15.2 4.5 10a7.5 7.5 0 1 1 15 0Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.5" stroke="currentColor" stroke-width="1.7"/></svg>',
  },
  {
    id: "settings",
    label: "Settings",
    icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" stroke="currentColor" stroke-width="1.7"/><path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" stroke="currentColor" stroke-width="1.4"/></svg>',
  },
];

function describeWeather(code) {
  return weatherCodeDetails[code] || { description: "Partly cloudy", icon: "🌤", note: "A little sun, a little cloud" };
}

function formatTime(value) {
  if (!value) return "--:--";
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

function getWindDirection(degrees) {
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return directions[Math.round((degrees % 360) / 45) % 8];
}

function getUvDescription(index) {
  if (index <= 2) return "Low · safe to enjoy";
  if (index <= 5) return "Moderate · wear SPF";
  if (index <= 7) return "High · seek some shade";
  return "Very high · extra protection";
}

createApp({
  data() {
    return {
      page: "today",
      pageTitle: "Today",
      menuOpen: false,
      loading: false,
      requestVersion: 0,
      searchQuery: "",
      errorMessage: "",
      units: localStorage.getItem("skyline-units") || "c",
      apiKey: localStorage.getItem("skyline-openweather-key") || "",
      apiKeyInput: localStorage.getItem("skyline-openweather-key") || "",
      showApiKey: false,
      settingsNotice: "",
      navItems,
      favorites: [
        { name: "New York", temp: 24, dot: "dot-blue" },
        { name: "London", temp: 18, dot: "dot-lilac" },
        { name: "Tokyo", temp: 29, dot: "dot-coral" },
      ],
      city: {
        name: "New York",
        region: "New York",
        country: "United States",
        temperature: 24,
        feelsLike: 25,
        high: 26,
        low: 18,
        description: "Mostly sunny",
        code: 1,
        humidity: 48,
        humidityNote: "comfortable",
        wind: 12,
        windDirection: "NW",
        uv: 5,
        uvLabel: "Moderate · wear SPF",
        rain: 10,
        rainNote: "Very unlikely",
        dayNote: "A lovely day ahead",
        sunrise: "6:12 AM",
        sunset: "7:48 PM",
        daylight: "13h 36m",
        latitude: 40.7128,
        longitude: -74.006,
      },
      forecast: sampleForecast,
    };
  },
  computed: {
    todayLabel() {
      return new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date()).toUpperCase();
    },
    isFavorite() {
      return this.favorites.some((place) => place.name.toLowerCase() === this.city.name.toLowerCase());
    },
    forecastTitle() {
      return `${this.forecast.length}-day forecast`;
    },
  },
  methods: {
    displayTemp(value) {
      const temperature = this.units === "f" ? (value * 9) / 5 + 32 : value;
      return Math.round(temperature);
    },
    toggleUnits() {
      this.units = this.units === "c" ? "f" : "c";
      localStorage.setItem("skyline-units", this.units);
      this.updateFavoriteTemperature();
    },
    selectPage(page) {
      this.page = page;
      const titles = { today: "Today", forecast: "7-day forecast", saved: "Saved places", settings: "Settings" };
      this.pageTitle = page === "forecast" && this.apiKey ? "5-day forecast" : titles[page] || "Today";
      this.menuOpen = false;
      this.settingsNotice = "";
    },
    async searchCity(query) {
      const cityName = query && query.trim();
      if (!cityName) {
        this.errorMessage = "Type a city name to search for its weather.";
        return;
      }

      this.loading = true;
      this.errorMessage = "";
      this.searchQuery = "";
      const requestId = ++this.requestVersion;
      try {
        const result = this.apiKey ? await this.fetchOpenWeather(cityName) : await this.fetchOpenMeteo(cityName);
        if (requestId !== this.requestVersion) return;
        this.city = result.city;
        this.forecast = result.forecast;
        this.updateFavoriteTemperature();
        this.selectPage(this.page === "settings" ? "today" : this.page);
      } catch (error) {
        if (requestId === this.requestVersion) {
          this.errorMessage = error.message || "We couldn't find weather for that city. Check the spelling and try again.";
        }
      } finally {
        if (requestId === this.requestVersion) this.loading = false;
      }
    },
    async fetchOpenMeteo(name) {
      const locationUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
      locationUrl.search = new URLSearchParams({ name, count: "1", language: "en", format: "json" }).toString();
      const locationResponse = await fetch(locationUrl);
      if (!locationResponse.ok) throw new Error("Weather search is temporarily unavailable. Please try again.");
      const locationData = await locationResponse.json();
      const location = locationData.results && locationData.results[0];
      if (!location) throw new Error(`We couldn't find “${name}”. Try another city name.`);

      return this.fetchOpenMeteoCoordinates(
        location.latitude,
        location.longitude,
        location.name,
        location.admin1 || location.country || "",
        location.country || "",
      );
    },
    async fetchOpenMeteoCoordinates(latitude, longitude, name, region, country) {
      const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
      weatherUrl.search = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
        current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
        hourly: "precipitation_probability",
        daily: "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
        timezone: "auto",
        forecast_days: "7",
      }).toString();
      const weatherResponse = await fetch(weatherUrl);
      if (!weatherResponse.ok) throw new Error("We couldn't load the forecast. Please try again.");
      const data = await weatherResponse.json();
      const current = data.current;
      const daily = data.daily;
      const weather = describeWeather(current.weather_code);
      const todayHigh = daily.temperature_2m_max[0];
      const todayLow = daily.temperature_2m_min[0];
      const uv = Math.round(daily.uv_index_max[0] || 0);
      const humidity = current.relative_humidity_2m;
      const daylight = (new Date(daily.sunset[0]).getTime() - new Date(daily.sunrise[0]).getTime()) / 3600000;

      return {
        city: {
          name,
          region,
          country,
          temperature: current.temperature_2m,
          feelsLike: current.apparent_temperature,
          high: todayHigh,
          low: todayLow,
          description: weather.description,
          code: current.weather_code,
          humidity,
          humidityNote: humidity > 65 ? "a little humid" : humidity < 35 ? "on the dry side" : "comfortable",
          wind: Math.round(current.wind_speed_10m),
          windDirection: getWindDirection(current.wind_direction_10m),
          uv,
          uvLabel: getUvDescription(uv),
          rain: current.precipitation > 0 ? Math.max(10, Math.round(daily.precipitation_probability_max[0] || 0)) : Math.round(daily.precipitation_probability_max[0] || 0),
          rainNote: daily.precipitation_probability_max[0] > 50
            ? "Rain likely later"
            : daily.precipitation_probability_max[0] > 20
              ? "Possible later today"
              : "Very unlikely",
          dayNote: weather.note,
          sunrise: formatTime(daily.sunrise[0]),
          sunset: formatTime(daily.sunset[0]),
          daylight: `${Math.floor(daylight)}h ${Math.round((daylight % 1) * 60)}m`,
          latitude,
          longitude,
        },
        forecast: daily.time.map((date, index) => {
          const dailyWeather = describeWeather(daily.weather_code[index]);
          const high = daily.temperature_2m_max[index];
          const low = daily.temperature_2m_min[index];
          return {
            name: new Intl.DateTimeFormat(undefined, { weekday: "short", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`)),
            description: dailyWeather.description,
            icon: dailyWeather.icon,
            low,
            high,
            offset: Math.max(0, Math.min(75, ((low - 5) / 35) * 100)),
            range: Math.max(17, Math.min(76, ((high - low) / 20) * 100)),
          };
        }),
      };
    },
    async fetchOpenWeather(name) {
      const query = encodeURIComponent(name);
      const currentResponse = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=${encodeURIComponent(this.apiKey)}`);
      const current = await currentResponse.json();
      if (!currentResponse.ok) {
        if (currentResponse.status === 401) throw new Error("That API key wasn't accepted. Check it in Settings and try again.");
        if (currentResponse.status === 404) throw new Error(`We couldn't find “${name}”. Try another city name.`);
        throw new Error(current.message || "OpenWeather couldn't load this city. Please try again.");
      }
      const forecastResponse = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${current.coord.lat}&lon=${current.coord.lon}&units=metric&appid=${encodeURIComponent(this.apiKey)}`);
      const forecastData = await forecastResponse.json();
      if (!forecastResponse.ok) throw new Error(forecastData.message || "OpenWeather couldn't load the forecast. Please try again.");
      const byDay = new Map();
      forecastData.list.forEach((entry) => {
        const date = entry.dt_txt.slice(0, 10);
        if (!byDay.has(date)) byDay.set(date, []);
        byDay.get(date).push(entry);
      });
      const grouped = Array.from(byDay.values()).slice(0, 7);
      const todayEntries = grouped[0] || [forecastData.list[0]];
      const highs = todayEntries.map((entry) => entry.main.temp_max);
      const lows = todayEntries.map((entry) => entry.main.temp_min);
      const sunrise = new Date(current.sys.sunrise * 1000);
      const sunset = new Date(current.sys.sunset * 1000);
      const hours = (sunset - sunrise) / 3600000;
      const weather = current.weather[0];
      const weatherDescription = weather.description.replace(/\b\w/g, (letter) => letter.toUpperCase());
      const uv = null;
      return {
        city: {
          name: current.name,
          region: current.sys.state || current.name,
          country: current.sys.country,
          temperature: current.main.temp,
          feelsLike: current.main.feels_like,
          high: Math.max(...highs),
          low: Math.min(...lows),
          description: weatherDescription,
          code: weather.id,
          humidity: current.main.humidity,
          humidityNote: current.main.humidity > 65 ? "a little humid" : "comfortable",
          wind: Math.round(current.wind.speed * 3.6),
          windDirection: getWindDirection(current.wind.deg || 0),
          uv,
          uvLabel: "Not available from this provider",
          rain: Math.round((todayEntries.reduce((total, entry) => total + (entry.pop || 0), 0) / todayEntries.length) * 100),
          rainNote: "Forecast estimate",
          dayNote: weatherDescription,
          sunrise: formatTime(sunrise),
          sunset: formatTime(sunset),
          daylight: `${Math.floor(hours)}h ${Math.round((hours % 1) * 60)}m`,
          latitude: current.coord.lat,
          longitude: current.coord.lon,
        },
        forecast: grouped.map((entries, index) => {
          const noon = entries.find((entry) => entry.dt_txt.includes("12:00:00")) || entries[Math.floor(entries.length / 2)];
          const highsForDay = entries.map((entry) => entry.main.temp_max);
          const lowsForDay = entries.map((entry) => entry.main.temp_min);
          const high = Math.max(...highsForDay);
          const low = Math.min(...lowsForDay);
          const forecastWeather = noon.weather[0];
          const info = describeWeather(this.openWeatherToCode(forecastWeather.id));
          return {
            name: new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(new Date(`${noon.dt_txt.slice(0, 10)}T12:00:00`)),
            description: forecastWeather.description.replace(/\b\w/g, (letter) => letter.toUpperCase()),
            icon: info.icon,
            low,
            high,
            offset: Math.max(0, Math.min(75, ((low - 5) / 35) * 100)),
            range: Math.max(17, Math.min(76, ((high - low) / 20) * 100)),
          };
        }),
      };
    },
    openWeatherToCode(id) {
      if (id === 800) return 0;
      if (id === 801) return 1;
      if (id === 802) return 2;
      if (id >= 803 && id <= 804) return 3;
      if (id >= 200 && id < 300) return 95;
      if (id >= 300 && id < 400) return 53;
      if (id >= 500 && id < 600) return 63;
      if (id >= 600 && id < 700) return 73;
      if (id >= 700 && id < 800) return 45;
      return 2;
    },
    updateFavoriteTemperature() {
      const favorite = this.favorites.find((place) => place.name.toLowerCase() === this.city.name.toLowerCase());
      if (favorite) favorite.temp = this.displayTemp(this.city.temperature);
    },
    toggleFavorite() {
      const index = this.favorites.findIndex((place) => place.name.toLowerCase() === this.city.name.toLowerCase());
      if (index >= 0) {
        this.favorites.splice(index, 1);
        return;
      }
      this.favorites.unshift({
        name: this.city.name,
        temp: this.displayTemp(this.city.temperature),
        dot: ["dot-blue", "dot-lilac", "dot-coral"][this.favorites.length % 3],
      });
    },
    useMyLocation() {
      this.errorMessage = "";
      if (!navigator.geolocation) {
        this.errorMessage = "Location isn't supported by this browser. Try searching for a city instead.";
        return;
      }
      this.loading = true;
      const requestId = ++this.requestVersion;
      navigator.geolocation.getCurrentPosition(
        async ({ coords }) => {
          try {
            const result = await this.fetchOpenMeteoCoordinates(
              coords.latitude,
              coords.longitude,
              "Your location",
              "Current position",
              "",
            );
            if (requestId !== this.requestVersion) return;
            this.city = result.city;
            this.forecast = result.forecast;
            this.updateFavoriteTemperature();
          } catch (error) {
            if (requestId === this.requestVersion) this.errorMessage = error.message || "Couldn't load your local weather.";
          } finally {
            if (requestId === this.requestVersion) this.loading = false;
          }
        },
        (error) => {
          if (requestId === this.requestVersion) {
            this.loading = false;
            this.errorMessage = error.code === 1 ? "Location access was denied. You can search for a city instead." : "Couldn't get your location. Please try again or search for a city.";
          }
        },
        { timeout: 10000 },
      );
    },
    saveApiKey() {
      const value = this.apiKeyInput.trim();
      this.apiKey = value;
      if (value) localStorage.setItem("skyline-openweather-key", value);
      else localStorage.removeItem("skyline-openweather-key");
      if (this.page === "forecast") this.pageTitle = value ? "5-day forecast" : "7-day forecast";
      this.settingsNotice = value ? "API key saved in this browser." : "API key cleared. Using Open-Meteo.";
    },
    removeApiKey() {
      this.apiKey = "";
      this.apiKeyInput = "";
      localStorage.removeItem("skyline-openweather-key");
      if (this.page === "forecast") this.pageTitle = "7-day forecast";
      this.settingsNotice = "API key removed. Using Open-Meteo.";
    },
  },
  mounted() {
    const requestId = ++this.requestVersion;
    this.fetchOpenMeteo(this.city.name)
      .then(({ city, forecast }) => {
        if (!this.apiKey && requestId === this.requestVersion) {
          this.city = city;
          this.forecast = forecast;
          this.updateFavoriteTemperature();
        }
      })
      .catch(() => {
        if (requestId === this.requestVersion) {
          this.errorMessage = "Couldn't refresh New York's weather. Showing sample weather for now.";
        }
      });
  },
}).mount("#app");