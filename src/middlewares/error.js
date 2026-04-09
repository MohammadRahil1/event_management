const mongoose = require('mongoose')
const httpstatus = require('http-status')
const { ServerConfig, Logger } = require('../config');
const { apiError, response } = require('../utils');

const formatMongooseError = (err) => {
    console.log(err);
    if (err instanceof mongoose.Error.ValidationError) {
        // handle mongoose validation errors
        const errors = Object.values(err.errors).map(err => err.message) // Extract validation error messages
        return {
            statuscode: httpstatus.BAD_REQUEST,
            message: `validation error : ${errors.join(', ')}` // combine all validation messages
        }
    }

    if (err instanceof mongoose.Error.CastError) {
        // Handle Cast Errors (e.g., invalid ObjectId)
        return {
            statusCode: httpstatus.BAD_REQUEST,
            message: `Invalid ${err.path}: ${err.value}`,  // Provide details on the invalid field
        };
    }

    if (err.code === 11000) {
        // Handle Duplicate Key Errors (code 11000)
        const field = Object.keys(err.keyValue)[0];  // Get the field that caused the duplicate error
        return {
            statusCode: httpstatus.BAD_REQUEST,
            message: `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`,  // Custom message for duplicate field
        };
    }

    // Default to generic mongoose error
    return {
        statusCode: httpstatus.BAD_REQUEST,
        message: 'Mongoose error occurred',
    };
}

const errorConverter = (err, req, res, next) => {
    let error = err;

    if (!(error instanceof apiError)) {
        let statusCode = httpstatus.INTERNAL_SERVER_ERROR;
        let message = httpstatus[statusCode];

        // Check for Mongoose specific errors
        if (error instanceof mongoose.Error || error.code === 11000) {
            const mongooseError = formatMongooseError(error);  // Format Mongoose error
            statusCode = mongooseError.statusCode;
            message = mongooseError.message;
        } else {
            // For other errors, use the statusCode and message or default values
            statusCode = error.statusCode || httpstatus.INTERNAL_SERVER_ERROR;
            message = error.message || httpstatus[statusCode];
        }

        // Convert the error into an ApiError instance
        error = new apiError(statusCode, message, false, err.stack);
    }

    // Pass the error to the next middleware (error handler)
    next(error);
};

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    let { statusCode, message } = err;
    if (ServerConfig.env === 'production' && !err.isOperational) {
        statusCode = httpstatus.INTERNAL_SERVER_ERROR;
        message = httpstatus[httpstatus.INTERNAL_SERVER_ERROR];
    }

    res.locals.errorMessage = err.message;

    // const response = {
    //   code: statusCode,
    //   message,
    //   ...(ServerConfig.env === 'development' && { stack: err.stack }),
    // };

    if (ServerConfig.env === 'development') {
        Logger.error(err);
    }

    res.status(200).send(response.errorResponse(message, 422));
};

module.exports = {
    errorConverter,
    errorHandler,
};
