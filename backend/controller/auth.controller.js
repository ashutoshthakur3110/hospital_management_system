const { authenticateUser, registerUser } = require('../services/auth.service');

const register = async (req, res) => {
  const {
    role,
    fullName,
    email,
    phone,
    password,
    staffRole,
    bloodGroup,
    specialization,
    licenseNumber,
  } = req.body;

  if (!['patient', 'doctor', 'staff'].includes(role)) {
    return res.status(400).json({ success: false, message: 'Select a valid account role.' });
  }
  if (
    typeof fullName !== 'string' ||
    !fullName.trim() ||
    typeof email !== 'string' ||
    !email.trim() ||
    typeof phone !== 'string' ||
    !phone.trim() ||
    typeof password !== 'string' ||
    !password
  ) {
    return res.status(400).json({
      success: false,
      message: 'Full name, email, phone, and password are required.',
    });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' });
  }
  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.',
    });
  }
  if (role === 'patient' && (typeof bloodGroup !== 'string' || !bloodGroup)) {
    return res.status(400).json({ success: false, message: 'Select a blood group.' });
  }
  if (
    role === 'doctor' &&
    (typeof specialization !== 'string' ||
      !specialization ||
      typeof licenseNumber !== 'string' ||
      !licenseNumber.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: 'Specialization and medical license number are required.',
    });
  }
  if (role === 'staff' && !['reception', 'pharmacy'].includes(staffRole)) {
    return res.status(400).json({ success: false, message: 'Select a valid staff role.' });
  }
  if (
    role === 'staff' &&
    (typeof req.body.staffId !== 'string' || !req.body.staffId.trim())
  ) {
    return res.status(400).json({ success: false, message: 'Enter your employee ID.' });
  }

  try {
    const user = await registerUser(req.body);
    return res.status(201).json({
      success: true,
      message: 'Account registered successfully.',
      user,
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = Object.keys(error.keyPattern || {})[0];
      return res.status(409).json({
        success: false,
        message: duplicateField === 'email'
          ? 'An account with this email address already exists. Please sign in.'
          : 'An account with this ID already exists.',
      });
    }
    throw error;
  }
};

const login = async (req, res) => {
  const { identifier, password, role, staffRole } = req.body;

  if (
    typeof identifier !== 'string' ||
    !identifier.trim() ||
    typeof password !== 'string' ||
    !password
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email/hospital ID and password.',
    });
  }

  const user = await authenticateUser({ identifier, password });
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or ID, or password.',
    });
  }

  if (role && user.role !== role) {
    return res.status(403).json({
      success: false,
      message: `Role mismatch: This account is registered as "${user.role.toUpperCase()}".`,
    });
  }
  if (staffRole && user.staffRole !== staffRole) {
    return res.status(403).json({
      success: false,
      message: `This account is registered for the "${user.staffRole || 'other'}" role.`,
    });
  }

  return res.json({
    success: true,
    message: `Welcome back, ${user.fullName}!`,
    user,
  });
};

module.exports = { login, register };