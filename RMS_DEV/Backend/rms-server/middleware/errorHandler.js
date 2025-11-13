// middleware/errorHandler.js
const logger = require('../helpers/logger');

function errorHandler(err, req, res, next) {
  logger.error(err);
  res.status(500).json({ message: 'Internal server error' });
}

module.exports = errorHandler;
