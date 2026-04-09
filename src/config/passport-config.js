const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt')
const { jwt } = require('./server-config');
const { AdminModel, UserModel } = require('../models');

const tokenTypes = {
    ACCESS_ADMIN: "ACCESS_ADMIN",
    ACCESS_USER: "ACCESS_USER",
    REFRESH: "REFRESH",
    RESET_PASSWORD: "reset-password",
    VERIFY_EMAIL: "verifyEmail",
};

const jwtOptions = {
    secretOrKey: jwt.secret,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
}

const jwtVerify = async (payload, done) => {
    try {
      if (![tokenTypes.ACCESS_ADMIN, tokenTypes.ACCESS_USER, 'ACCESS'].includes(payload.type)) {
        throw new Error("Invalid token type");
      }

      let user = null;
      let role = payload.role;

      if (payload.type === tokenTypes.ACCESS_ADMIN || role === 'admin') {
        user = await AdminModel.findById(payload.sub);
        role = 'admin';
      } else if (payload.type === tokenTypes.ACCESS_USER || role === 'user') {
        user = await UserModel.findById(payload.sub);
        role = 'user';
      } else {
        // Backward compatibility for old generic ACCESS tokens
        user = await AdminModel.findById(payload.sub);
        if (user) {
          role = 'admin';
        } else {
          user = await UserModel.findById(payload.sub);
          role = user ? 'user' : undefined;
        }
      }

      if (!user) {
        return done(null, false);
      }

      user.role = role;
      return done(null, user);
    } catch (error) {
      return done(error, false);
    }
  };

const jwtStrategy = new JwtStrategy(jwtOptions, jwtVerify)

module.exports = jwtStrategy;
