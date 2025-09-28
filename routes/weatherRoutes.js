const express = require('express');
const router = express.Router();
const {
  getCurrentWeather,
  getForecast,
  searchLocation
} = require('../controllers/weatherController');

router.get('/current', getCurrentWeather);
router.get('/forecast', getForecast);
router.get('/locations/search', searchLocation);

module.exports = router;
