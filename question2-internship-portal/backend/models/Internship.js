const mongoose = require('mongoose');

const InternshipSchema = new mongoose.Schema({
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    minlength: [2, 'Company name must be at least 2 characters'],
    maxlength: [100, 'Company name cannot exceed 100 characters'],
    match: [/^[a-zA-Z0-9\s&.,-]+$/, 'Company name contains invalid characters']
  },
  role: {
    type: String,
    required: [true, 'Role is required'],
    trim: true,
    minlength: [2, 'Role must be at least 2 characters'],
    maxlength: [100, 'Role cannot exceed 100 characters'],
    match: [/^[a-zA-Z0-9\s&.,-]+$/, 'Role contains invalid characters']
  },
  duration: {
    type: String,
    required: [true, 'Duration is required'],
    trim: true,
    match: [/^\d+\s*(month|months|week|weeks|day|days|year|years)$/i, 'Duration must be like "3 months" or "6 weeks"']
  },
  stipend: {
    type: Number,
    required: [true, 'Stipend is required'],
    min: [0, 'Stipend cannot be negative'],
    max: [10000000, 'Stipend seems too high']
  }
}, { timestamps: true });

module.exports = mongoose.model('Internship', InternshipSchema);
