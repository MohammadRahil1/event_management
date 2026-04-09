const successResponse = (data = null, message = "sucess") => {
    return {
        success: true,
        message: message,
        data: data,
    }
}

const errorResponse = (message = "Internal server error", statuscode = 500, data = {}) => {
    return {
        success: false,
        message: message,
        statuscode: statuscode,
        data: data,
    }
}

module.exports = {
    successResponse,
    errorResponse,
}