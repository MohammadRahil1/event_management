const express = require('express')

const adminRoutes = require('./admin')
const userRoutes = require('./user')
const eventRoutes = require('./event')
const bookingRoutes = require('./booking')

const router = express.Router()

router.use('/admin', adminRoutes)
router.use('/', userRoutes)
router.use('/user', userRoutes)
router.use('/events', eventRoutes)
router.use('/', bookingRoutes)

module.exports = router;
