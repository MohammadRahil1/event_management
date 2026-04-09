const express = require('express');
const { adminController, adminAuthController } = require('../../controllers/admin')
const { authMiddleware, rateLimitMiddleware } = require('../../middlewares');
const { adminValidation } = require('../../validations');
const validate = require('../../middlewares/validate');

const router = express.Router()

// router.post('/register', adminController.create)
router.post('/login', rateLimitMiddleware({ windowMs: 15 * 60 * 1000, max: 10 }), adminAuthController.login)

// authenticate routes here
router.use(authMiddleware('admin'))

router.get('/profile', adminAuthController.profile)

router.route('/admins').get(adminController.getAdminList).post(adminValidation.create(), validate, adminController.create)
router.route('/admins/:id').get(adminController.getById).put(adminValidation.update(), validate, adminController.update).delete(adminController.deleteAdmin)
router.put('/admins/:id/toggle-status',adminController.toggleAdminStatus)

module.exports = router
