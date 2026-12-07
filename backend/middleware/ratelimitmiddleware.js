const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, 
  limit: 20,
  message: {
    success: false,
    message: 'Too many requests from this account,please try again later'
  },
  standardHeaders: "draft-8",
    legacyHeaders: false
});
module.exports = limiter;