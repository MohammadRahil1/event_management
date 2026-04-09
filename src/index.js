const express = require('express')
const http = require('http')
const morgan = require('morgan')
const xss = require('xss-clean')
const cors = require('cors')

const { MongoConfig, ServerConfig } = require('./config')
const apiRoutes = require('./routes')
const { default : helmet } = require('helmet')
const ExpressMongoSanitize = require('express-mongo-sanitize')
const compression = require('compression')
const passport = require('passport')
const JwtConfig = require('./config/passport-config')
const { apiError } = require('./utils')
const httpStatus = require('http-status')
const { errorMiddelware } = require('./middlewares')
const openApiSpec = require('./docs/openapi')

const app = express()

MongoConfig.connectDB()

app.use(morgan("dev"))
app.use(helmet())
app.use(express.json())
app.use(express.urlencoded ({ extended: true }))
app.use(xss())
app.use(ExpressMongoSanitize())
app.use(compression())
app.use(cors())
app.options('*', cors())

app.use(passport.initialize())
passport.use('jwt', JwtConfig)

app.get('/api/docs.json', (req, res) => {
    return res.status(200).json(openApiSpec)
})

app.get('/api/docs', (req, res) => {
    res.setHeader('Content-Type', 'text/html')
    return res.send(`
      <!doctype html>
      <html>
        <head><title>Event Booking API Docs</title></head>
        <body style="font-family: Arial, sans-serif; margin: 24px;">
          <h1>Event Booking API</h1>
          <p>OpenAPI spec is available at <a href="/api/docs.json">/api/docs.json</a>.</p>
        </body>
      </html>
    `)
})

app.use('/api', apiRoutes)

// send back a 404 error for any unknown api request
app.use((req, res, next) => {
    next(new apiError(httpStatus.NOT_FOUND, 'Not Found'))
})

// convert error to ApiError, if needed
app.use(errorMiddelware.errorConverter)

// error handlers
app.use(errorMiddelware.errorHandler)

const server = http.createServer(app)

server.listen(ServerConfig.port, () => {
    console.log(`Sucessfully started the server on port ${ServerConfig.port}`);
})
