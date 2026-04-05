const express = require('express')
const rateLimit = require('express-rate-limit')
const router = express.Router()

const { sendMessage, getMessages, updateStatus } = require('../controllers/contactController')
const { validateContact } = require('../middleware/validateContact')

// Stricter rate limit just for the contact form (20 per 15 min)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { success: false, message: 'Too many contact requests. Please try again later.' },
})

// Public
router.post('/', contactLimiter, validateContact, sendMessage)

// Admin (protect in production with auth middleware)
router.get('/', getMessages)
router.patch('/:id/status', updateStatus)

module.exports = router
