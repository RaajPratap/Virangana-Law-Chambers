const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9\s\-\+\(\)]{10,20}$/, 'Please enter a valid phone number']
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
    validate: {
      validator: function(value) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return value >= today;
      },
      message: 'Appointment date must be today or in the future'
    }
  },
  time: {
    type: String,
    required: [true, 'Time is required'],
    trim: true,
    match: [/^([0-9]{1,2}):([0-9]{2})\s?(AM|PM|am|pm)?$/, 'Please enter time in HH:MM or HH:MM AM/PM format']
  },
  practiceArea: {
    type: String,
    required: [true, 'Practice area is required'],
    trim: true,
    enum: [
      'Criminal Law',
      'Family Law',
      'Civil Litigation',
      'Corporate Law',
      'Property Law',
      'Consumer Protection',
      'Documentation',
      'Other'
    ]
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [1000, 'Notes cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

appointmentSchema.index({ email: 1, date: -1 });
appointmentSchema.index({ status: 1 });
appointmentSchema.index({ date: 1 });
appointmentSchema.index({ createdAt: -1 });

appointmentSchema.virtual('formattedDate').get(function() {
  return this.date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
});

module.exports = mongoose.model('Appointment', appointmentSchema);
