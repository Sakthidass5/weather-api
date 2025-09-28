const axios = require('axios');
const cache = require('../utils/cache');

const TTL = 300; // 5 minutes cache

exports.fetchCurrentWeather = async (location) => {
  const cacheKey = `current-${location}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  // Step 1: Convert location name to lat/lon using Nominatim
  const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;
  const geoResponse = await axios.get(geoUrl);
  if (!geoResponse.data || geoResponse.data.length === 0) {
    throw new Error('Location not found');
  }

  const { lat, lon } = geoResponse.data[0];

  // Step 2: Fetch weather from Open-Meteo
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const weatherResponse = await axios.get(weatherUrl);

  const result = {
    location: location,
    latitude: lat,
    longitude: lon,
    current_weather: weatherResponse.data.current_weather
  };

  cache.set(cacheKey, result, TTL);
  return result;
};

exports.fetchForecast = async (location, days = 3) => {
  const cacheKey = `forecast-${location}-${days}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${location}`;
  const geoResponse = await axios.get(geoUrl);
  if (!geoResponse.data || geoResponse.data.length === 0) {
    throw new Error('Location not found');
  }

  const { lat, lon } = geoResponse.data[0];

  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
  const forecastResponse = await axios.get(forecastUrl);

  const result = {
    location: location,
    latitude: lat,
    longitude: lon,
    forecast: forecastResponse.data.daily
  };

  cache.set(cacheKey, result, TTL);
  return result;
};

exports.searchLocation = async (query) => {
  const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`;
  const response = await axios.get(geoUrl);
  return response.data.map(loc => ({
    name: loc.display_name,
    latitude: loc.lat,
    longitude: loc.lon
  }));
};
