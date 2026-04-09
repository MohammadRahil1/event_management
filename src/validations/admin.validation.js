const { body } = require("express-validator");
const { AdminModel } = require("../models");

const create = () => {
  return [
    // Validate email is an actual email and is unique
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Please provide a valid email address")
      .custom(async (email) => {
        const existingAdmin = await AdminModel.findOne({ email });
        if (existingAdmin) {
          throw new Error("Email already in use");
        }
        return true;
      }),

    // Validate name is provided and is unique
    body("name")
      .notEmpty()
      .withMessage("Name is required")
      .custom(async (name) => {
        const existingAdmin = await AdminModel.findOne({ name });
        if (existingAdmin) {
          throw new Error("Name already in use");
        }
        return true;
      }),

    // Validate password is at least 5 characters long
    body("password")
      .notEmpty()
      .withMessage("Passsword is required")
      .isLength({ min: 5 })
      .withMessage("Password must be at least 5 characters long"),

    // Validate that password confirmation matches password
    body("passwordConfirmation")
      .notEmpty()
      .withMessage("Passsword Confirmation is required")
      .custom((passwordConfirmation, { req }) => {
        if (passwordConfirmation !== req.body.password) {
          throw new Error("Password confirmation does not match password");
        }
        return true;
      }),
  ];
};

const update = () => {
  return [
    // Validate email if it's provided and check if it's unique
    body("email")
      .optional() // Only validate if email is provided
      .isEmail()
      .withMessage("Please provide a valid email address")
      .custom(async (email, { req }) => {
        const existingAdmin = await AdminModel.findOne({ email });
        if (existingAdmin && existingAdmin._id.toString() !== req.params.id) {
          throw new Error("Email already in use");
        }
        return true;
      }),

    // Validate name if provided and ensure it's unique
    body("name")
      .optional() // Only validate if name is provided
      .notEmpty()
      .withMessage("Name is required")
      .custom(async (name, { req }) => {
        const existingAdmin = await AdminModel.findOne({ name });
        if (existingAdmin && existingAdmin._id.toString() !== req.params.id) {
          throw new Error("Name already in use");
        }
        return true;
      }),

    // Validate password if provided, with a minimum length of 5 characters
    body("password")
      .optional() // Only validate if password is provided
      .isLength({ min: 5 })
      .withMessage("Password must be at least 5 characters long"),

    // Validate password confirmation if password is provided
    body("passwordConfirmation")
      .optional() // Only validate if password confirmation is provided
      .custom((passwordConfirmation, { req }) => {
        if (req.body.password && passwordConfirmation !== req.body.password) {
          throw new Error("Password confirmation does not match password");
        }
        return true;
      }),
  ];
};

module.exports = { create, update };