const { promisify } = require('node:util');
const { randomBytes, scrypt, timingSafeEqual } = require('node:crypto');
const User = require('../models/User');

const scryptAsync = promisify(scrypt);

const hashPassword = async (password) => {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = await scryptAsync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
};

const verifyPassword = async (password, passwordHash) => {
  const [salt, storedKey] = passwordHash.split(':');
  const derivedKey = await scryptAsync(password, salt, 64);
  const expected = Buffer.from(storedKey, 'hex');
  return expected.length === derivedKey.length && timingSafeEqual(expected, derivedKey);
};

const createPublicId = (role) => {
  const prefix = role === 'patient' ? 'MED-PAT-' : 'MED-DOC-';
  return `${prefix}${randomBytes(6).toString('hex').toUpperCase()}`;
};

const toPublicUser = (user) => {
  const data = user.toObject ? user.toObject() : user;
  const { _id, __v, passwordHash, publicId, ...publicData } = data;
  return { ...publicData, id: publicId };
};

const registerUser = async (userData) => {
  const passwordHash = await hashPassword(userData.password);
  const staffId = userData.staffId?.trim().toUpperCase();
  const user = await User.create({
    role: userData.role,
    fullName: userData.fullName.trim(),
    email: userData.email.trim().toLowerCase(),
    phone: userData.phone.trim(),
    bloodGroup: userData.bloodGroup,
    gender: userData.gender,
    dateOfBirth: userData.dateOfBirth,
    emergencyPhone: userData.emergencyPhone,
    specialization: userData.specialization,
    licenseNumber: userData.licenseNumber?.trim(),
    qualifications: userData.qualifications,
    experienceYears: userData.experienceYears,
    staffRole: userData.staffRole,
    staffId: staffId || undefined,
    publicId: userData.role === 'staff' ? staffId : createPublicId(userData.role),
    passwordHash,
  });

  return toPublicUser(user);
};

const authenticateUser = async ({ identifier, password }) => {
  const cleanIdentifier = identifier.trim();
  const normalizedIdentifier = cleanIdentifier.toLowerCase();
  const user = await User.findOne({
    $or: [
      { email: normalizedIdentifier },
      { publicId: cleanIdentifier.toUpperCase() },
      { staffId: cleanIdentifier.toUpperCase() },
    ],
  }).select('+passwordHash');

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return null;
  }

  return toPublicUser(user);
};

module.exports = { authenticateUser, registerUser };
