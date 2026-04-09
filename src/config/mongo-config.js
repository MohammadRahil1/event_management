const mongoDb = require('mongoose')
const logger = require("./logger-config")
const { mongoose } = require('./server-config')

const connectDB = () => {
    mongoDb.connect(mongoose.url, mongoose.options)
        .then(() => {
            logger.info('connected to mongodb');
        })
        .catch((err) => {
            logger.error(`MongoDB connection error: ${err}`)
            process.exit(1)
        })
}

module.exports = {
    connectDB
}