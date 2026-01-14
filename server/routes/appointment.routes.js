const express = require('express');
const { body, param, validationResult } = require('express-validator');
const Appointment = require('../models/Appointment');

const router = express.Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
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
      .matches(/^[0-9\s\-\+\(\)]{10,20}$/).withMessage('Please enter a valid phone number'),
    body('date')
      .notEmpty().withMessage('Date is required')
      .isISO8601().withMessage('Please enter a valid date'),
    body('time')
      .trim()
      .notEmpty().withMessage('Time is required')
      .matches(/^([0-9]{1,2}):([0-9]{2})\s?(AM|PM|am|pm)?$/).withMessage('Please enter time in HH:MM format'),
    body('practiceArea')
      .trim()
      .notEmpty().withMessage('Practice area is required')
      .isIn([
        'Criminal Law',
        'Family Law',
        'Civil Litigation',
        'Corporate Law',
        'Property Law',
        'Consumer Protection',
        'Documentation',
        'Other'
      ]).withMessage('Please select a valid practice area'),
    body('notes')
      .optional()
      .trim()
      .isLength({ max: 1000 }).withMessage('Notes cannot exceed 1000 characters')
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, email, phone, date, time, practiceArea, notes } = req.body;

      const appointment = await Appointment.create({
        name,
        email,
        phone,
        date: new Date(date),
        time,
        practiceArea,
        notes: notes || ''
      });

      res.status(201).json({
        success: true,
        message: 'Appointment request submitted successfully. We will confirm shortly.',
        data: {
          id: appointment._id,
          name: appointment.name,
          email: appointment.email,
          date: appointment.formattedDate,
          time: appointment.time,
          status: appointment.status
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to book appointment. Please try again.',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
);

router.get('/:id/status', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .select('name email date time status practiceArea formattedDate');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve appointment status',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

module.exports = router;
