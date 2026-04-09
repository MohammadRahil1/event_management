const express = require('express');
const validate = require('../../middlewares/validate');
const { userController } = require('../../controllers/user');
const { authMiddleware, rateLimitMiddleware } = require('../../middlewares');
const { userValidation } = require('../../validations');

const router = express.Router();

router.post('/register', userValidation.register(), validate, userController.register);
router.post(
  '/login',
  rateLimitMiddleware({ windowMs: 15 * 60 * 1000, max: 10 }),
  userValidation.login(),
  validate,
  userController.login
);
router.get('/profile', authMiddleware('user', 'admin'), userController.profile);

module.exports = router;
