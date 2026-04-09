const { validationResult } = require("express-validator");
const { response } = require("../utils");

const validate = (req, res, next) => {
  const isMobile = req.baseUrl == '/api/v1';
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  const extractedErrors = {};
  errors.array().map((err) => {
    if (!extractedErrors[err.path]) {
      extractedErrors[err.path] = err.msg;
    }
    // extractedErrors.push({ [err.path]: err.msg });
  });

  if (isMobile) {
    return res
      .status(200)
      .json(
        response.errorResponse(Object.values(extractedErrors)[0], "422", {})
      );
  } else {
    return res
      .status(422)
      .json(
        response.errorResponse("Validation error", "422", {
          errors: extractedErrors,
        })
      );
  }
};

module.exports = validate;