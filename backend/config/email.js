const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false, // STARTTLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

/**
 * Verify SMTP connection on startup (non-blocking)
 */
transporter.verify((err) => {
  if (err) {
    console.warn('⚠️  Email transporter not ready:', err.message)
  } else {
    console.log('📧 Email transporter ready')
  }
})

module.exports = transporter
