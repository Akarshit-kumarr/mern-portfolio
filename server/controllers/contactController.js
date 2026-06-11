const Contact = require('../models/Contact')

// POST /api/contact
exports.createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' })
    }

    const contact = await Contact.create({ name, email, subject, message, ip: req.ip })

    res.status(201).json({
      success: true,
      message: "Message received! Akarshit will get back to you soon.",
      data: { id: contact._id, createdAt: contact.createdAt }
    })
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map((e) => e.message)
      return res.status(400).json({ success: false, message: errors.join(', ') })
    }
    console.error('Contact error:', error)
    res.status(500).json({ success: false, message: 'Server error. Please try again.' })
  }
}

// GET /api/contact  (admin use)
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json({ success: true, count: contacts.length, data: contacts })
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' })
  }
}
