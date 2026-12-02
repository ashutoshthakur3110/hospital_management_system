const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    publicId: { type: String, required: true, unique: true },
    role: { type: String, enum: ['patient', 'doctor', 'staff'], required: true },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    bloodGroup: String,
    gender: String,
    dateOfBirth: String,
    emergencyPhone: String,
    specialization: String,
    licenseNumber: String,
    qualifications: String,
    experienceYears: String,
    staffRole: String,
    staffId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
