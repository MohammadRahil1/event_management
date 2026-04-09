const moment = require('moment')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()

/**
 * generate a token
 * @param {ObjectId} userId
 * @param {Moment} expires
 * @param {string} type
 * @param {string} [secret]
 * @returns {string}
 */

const generateToken = (userId, expires, type, role = 'user', secret = process.env.JWT_SECRET) => {
    const payload = {
        sub: userId,
        iat: moment().unix(),
        exp: expires.unix(),
        type,
        role,
    }
    return jwt.sign(payload, secret)
}

const generateAuthTokens = async (user, type = 'ACCESS', role = 'user') => {
    const accessTokenExpires = moment().add(1000, 'minutes')
    const accessToken = generateToken(user.id, accessTokenExpires, type, role)

    const refreshTokenExpires = moment().add(100, 'days');
    const refreshToken = generateToken(user.id, refreshTokenExpires, 'REFRESH', role);
    // await saveToken(refreshToken, user.id, refreshTokenExpires, 'REFRESH');

    return {
        access: {
            token: accessToken,
            expires: accessTokenExpires.toDate(),
        },
        refresh: {
            token: refreshToken,
            expires: refreshTokenExpires.toDate(),
        },
    };
}

module.exports = {
    generateToken,
    generateAuthTokens,
}
