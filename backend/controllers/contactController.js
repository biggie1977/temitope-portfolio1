const Contact = require('../models/Contact')
const transporter = require('../config/email')

/**
 * POST /api/contact
 * Save message to DB and send notification email
 */
exports.sendMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body

    // Persist to database
    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip,
    })

    // Send notification email (non-blocking — don't fail the request if email fails)
    try {
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #e8ff47; background: #0a0a0f; padding: 1rem; border-radius: 8px;">
              New Portfolio Message
            </h2>
            <table style="width:100%; border-collapse: collapse; margin-top: 1rem;">
              <tr><td style="padding: 8px; font-weight: bold; color: #555;">From:</td><td style="padding: 8px;">${name} &lt;${email}&gt;</td></tr>
              <tr><td style="padding: 8px; font-weight: bold; color: #555;">Subject:</td><td style="padding: 8px;">${subject}</td></tr>
            </table>
            <div style="margin-top: 1rem; padding: 1rem; background: #f9f9f9; border-radius: 8px; white-space: pre-wrap;">
              ${message}
            </div>
            <p style="margin-top: 1rem; font-size: 0.8rem; color: #aaa;">
              Sent via portfolio contact form • ${new Date().toLocaleString()}
            </p>
          </div>
        `,
      })
    } catch (emailErr) {
      console.warn('Email notification failed (message still saved):', emailErr.message)
    }

    res.status(201).json({
      success: true,
      message: 'Your message has been received. I will get back to you soon!',
      data: { id: contact._id },
    })
  } catch (error) {
    next(error)
  }
}

/**
 * GET /api/contact
 * Retrieve all messages (admin use)
 */
exports.getMessages = async (req, res, next) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 })
    res.json({ success: true, count: messages.length, data: messages })
  } catch (error) {
    next(error)
  }
}

/**
 * PATCH /api/contact/:id/status
 * Update message status
 */
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
    if (!contact) return res.status(404).json({ success: false, message: 'Message not found' })
    res.json({ success: true, data: contact })
  } catch (error) {
    next(error)
  }
}
