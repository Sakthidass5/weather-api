const weatherService = require('../services/weatherService');

exports.getCurrentWeather = async (req, res, next) => {
  try {
    const { location } = req.query;
    const data = await weatherService.fetchCurrentWeather(location);
    res.json(data);
  } catch (err) {
    console.log(err,'err')
    next(err);
  }
};

exports.getForecast = async (req, res, next) => {
  try {
    const { location, days } = req.query;
    const data = await weatherService.fetchForecast(location, days);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.searchLocation = async (req, res, next) => {
  try {
    const { q } = req.query;
    const data = await weatherService.searchLocation(q);
    res.json(data);
  } catch (err) {
    next(err);
  }
};
