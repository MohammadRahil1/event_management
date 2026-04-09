const { body, query } = require('express-validator');

const create = () => [
  body('name').notEmpty().withMessage('Event name is required'),
  body('date').notEmpty().withMessage('Date is required').isISO8601().withMessage('Date must be valid'),
  body('capacity')
    .notEmpty()
    .withMessage('Capacity is required')
    .isInt({ min: 1 })
    .withMessage('Capacity must be a positive integer'),
];

const list = () => [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit').optional().isInt({ min: 1 }).withMessage('limit must be a positive integer'),
  query('start').optional().isISO8601().withMessage('start must be a valid date'),
  query('end').optional().isISO8601().withMessage('end must be a valid date'),
];

const update = () => [
  body('name').optional().notEmpty().withMessage('name cannot be empty'),
  body('date').optional().isISO8601().withMessage('Date must be valid'),
  body('capacity').optional().isInt({ min: 1 }).withMessage('Capacity must be a positive integer'),
  body('availableSeats')
    .optional()
    .isInt({ min: 0 })
    .withMessage('availableSeats must be a non-negative integer'),
];

module.exports = {
  create,
  list,
  update,
};
