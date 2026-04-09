module.exports = {
    'authMiddleware': require('./auth'),
    'errorMiddelware': require('./error'),
    'validateMiddleware': require('./validate'),
    'rateLimitMiddleware': require('./rate-limit'),
}
