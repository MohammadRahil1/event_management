const express = require('express');
const { bookingController } = require('../../controllers/booking');
const { authMiddleware, rateLimitMiddleware } = require('../../middlewares');

const router = express.Router();

router.post(
  '/events/:eventId/book',
  authMiddleware('user', 'admin'),
  rateLimitMiddleware({ windowMs: 5 * 60 * 1000, max: 20 }),
  bookingController.createBooking
);

router.get('/bookings/me', authMiddleware('user', 'admin'), bookingController.myBookings);
router.get('/bookings/export', authMiddleware('admin'), bookingController.exportBookings);

module.exports = router;
