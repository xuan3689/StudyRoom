const express = require('express')
const router = express.Router()
const orderController = require('../controllers/orderController.js')
const { authMiddleware } = require('../middleware/auth.js')

router.post('/', authMiddleware, orderController.create)
router.get('/', authMiddleware, orderController.list)
router.get('/:id', authMiddleware, orderController.detail)
router.post('/:id/cancel', authMiddleware, orderController.cancel)
router.post('/:id/pay', authMiddleware, orderController.pay)

module.exports = router 