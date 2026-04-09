const { response } = require('../utils');

const store = new Map();

const rateLimit = ({ windowMs = 60 * 1000, max = 10, keyGenerator } = {}) => {
  return (req, res, next) => {
    const key = keyGenerator ? keyGenerator(req) : req.ip;
    const now = Date.now();
    const record = store.get(key);

    if (!record || record.expiresAt <= now) {
      store.set(key, { count: 1, expiresAt: now + windowMs });
      return next();
    }

    if (record.count >= max) {
      return res
        .status(429)
        .json(response.errorResponse('Too many requests, please try again later', 429));
    }

    record.count += 1;
    store.set(key, record);
    return next();
  };
};

module.exports = rateLimit;
