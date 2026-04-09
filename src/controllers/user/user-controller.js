const { UserModel } = require('../../models');
const { tokenService, userAuthService } = require('../../services');
const { response } = require('../../utils');
const { catchAsync } = require('../../utils/utils-helper');

const register = catchAsync(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    return res.status(409).json(response.errorResponse('Email already exists', 409));
  }

  const user = await userAuthService.createUser({ name, email, password });
  const token = await tokenService.generateAuthTokens(user, 'ACCESS_USER', 'user');

  return res.status(201).json(response.successResponse({ user, token }, 'User registered successfully'));
});

const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;
  const user = await userAuthService.loginWithEmailAndPassword(email, password);

  if (!user) {
    return res.status(401).json(response.errorResponse('Invalid email or password', 401));
  }

  const token = await tokenService.generateAuthTokens(user, 'ACCESS_USER', 'user');
  return res.status(200).json(response.successResponse({ user, token }, 'Login successful'));
});

const profile = catchAsync(async (req, res) => {
  return res.status(200).json(response.successResponse({ user: req.user }));
});

module.exports = {
  register,
  login,
  profile,
};
