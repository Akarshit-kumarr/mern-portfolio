/**
 * Email service — optional Nodemailer integration.
 * Set EMAIL_USER and EMAIL_PASS in server/.env to enable.
 * The contact form works without this (messages save to MongoDB).
 */
const nodemailer = require('nodemailer')

let transporter = null

function getTransporter() {
  if (!transporter && process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }
  return transporter
}

/**
 * Send notification email when a contact form is submitted.
 * Silently skips if email credentials are not configured.
 */
async function sendContactNotification({ name, email, subject, message }) {
  const t = getTransporter()
  if (!t) return // email not configured — skip silently

  try {
    await t.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Portfolio Message</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr/>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
    })
  } catch (err) {
    console.warn('Email notification skipped:', err.message)
  }
}

module.exports = { sendContactNotification }
