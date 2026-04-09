const express = require('express');
const validate = require('../../middlewares/validate');
const { eventController } = require('../../controllers/event');
const { authMiddleware } = require('../../middlewares');
const { eventValidation } = require('../../validations');

const router = express.Router();

router
  .route('/')
  .post(authMiddleware('admin'), eventValidation.create(), validate, eventController.createEvent)
  .get(eventValidation.list(), validate, eventController.getEvents);

router
  .route('/:id')
  .put(authMiddleware('admin'), eventValidation.update(), validate, eventController.updateEvent)
  .delete(authMiddleware('admin'), eventController.deleteEvent);

module.exports = router;
