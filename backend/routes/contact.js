const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const protect = require('../config/auth');

// @route   POST /api/contact
// @desc    Submit the contact form (public)
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('A valid email is required'),
    body('message').notEmpty().withMessage('Message cannot be empty'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { name, email, subject, message } = req.body;
      const saved = await Message.create({ name, email, subject, message });

      // Optional: send an email notification if EMAIL_USER/EMAIL_PASS are configured
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        try {
          const nodemailer = require('nodemailer');
          const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: process.env.EMAIL_USER,
              pass: process.env.EMAIL_PASS,
            },
          });
          await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO || process.env.EMAIL_USER,
            subject: `Portfolio Contact: ${subject || 'New message'} (from ${name})`,
            text: `From: ${name} (${email})\n\n${message}`,
          });
        } catch (mailErr) {
          console.error('Email send failed (message still saved):', mailErr.message);
        }
      }

      res.status(201).json({ success: true, message: 'Message received. Thank you!', data: saved });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
);

// @route   GET /api/contact
// @desc    Get all messages (admin only)
router.get('/', protect, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json({ success: true, count: messages.length, data: messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
