const httpstatus = require('http-status');
const passport = require('passport');
const { apiError } = require('../utils');

const verifyCallback = (req, resolve, reject, requiredRoles) => async (err, user, info) => {
    if (err || info || !user) {
        return reject(new apiError(httpstatus.UNAUTHORIZED, 'please authenticate'))
    }

    if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
        return reject(new apiError(httpstatus.FORBIDDEN, 'forbidden'))
    }

    req.user = user

    resolve()
}

const auth = (...requiredRoles) => async (req, res, next) => {
    return new Promise((resolve, reject) => {
        passport.authenticate('jwt', { session: false }, verifyCallback(req, resolve, reject, requiredRoles))(req, res, next)
    })
    .then(() => next())
    .catch((err) => next(err))
}

module.exports = auth;  
