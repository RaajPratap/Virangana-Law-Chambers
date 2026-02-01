const express = require('express');
const { body, query, validationResult } = require('express-validator');
const Contact = require('../models/Contact');

const router = express.Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log('Validation failed for:', req.body);
    console.log('Validation errors:', errors.array());
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please enter a valid email')
      .normalizeEmail(),
    body('phone')
      .trim()
      .notEmpty().withMessage('Phone number is required')
      .matches(/^[\d\s\-+()]{10,}$/).withMessage('Please enter a valid phone number'),
    body('message')
      .trim()
      .notEmpty().withMessage('Message is required')
      .isLength({ min: 10 }).withMessage('Message must be at least 10 characters')
      .isLength({ max: 2000 }).withMessage('Message cannot exceed 2000 characters'),
    body('practiceArea')
      .optional()
      .trim()
      .isIn([
        'Family Law',
        'Criminal Defense',
        'Corporate Law',
        'Real Estate',
        'Personal Injury',
        'Employment Law',
        'Civil Litigation',
        'Estate Planning',
        'Other'
      ]).withMessage('Please select a valid practice area')
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      console.log('=== CONTACT REQUEST ===');
      console.log('Headers:', req.headers['content-type']);
      console.log('Body:', JSON.stringify(req.body, null, 2));
      const { name, email, phone, message, practiceArea } = req.body;

      const contact = await Contact.create({
        name,
        email,
        phone,
        message,
        practiceArea: practiceArea || 'Other'
      });

      res.status(201).json({
        success: true,
        message: 'Thank you for reaching out. We will contact you shortly.',
        data: {
          id: contact._id,
          name: contact.name,
          email: contact.email,
          status: contact.status,
          formattedDate: contact.formattedDate
        }
      });
    } catch (error) {
      console.error('Contact route error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to submit your query. Please try again.',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

router.get(
  '/my-queries',
  [
    query('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please enter a valid email')
      .normalizeEmail()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { email } = req.query;

      const queries = await Contact.find({ email })
        .sort({ createdAt: -1 })
        .select('name email phone message practiceArea status notes createdAt formattedDate');

      res.json({
        success: true,
        count: queries.length,
        data: queries
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve queries',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

module.exports = router;
