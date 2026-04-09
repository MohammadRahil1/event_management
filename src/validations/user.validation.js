const { body } = require('express-validator');
const { UserModel } = require('../models');

const register = () => [
  body('name').notEmpty().withMessage('Name is required'),
  body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Email must be valid')
    .custom(async (email) => {
      const existing = await UserModel.findOne({ email });
      if (existing) {
        throw new Error('Email already exists');
      }
      return true;
    }),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
];

const login = () => [
  body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Email must be valid'),
  body('password').notEmpty().withMessage('Password is required'),
];

module.exports = {
  register,
  login,
};
