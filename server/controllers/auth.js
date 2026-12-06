import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import asyncHandler from '../utils/asyncHandler.js';
import { httpError } from '../utils/httpError.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// Simple in-memory limit on failed logins per IP (10 per 15 minutes)
const failedAttempts = new Map();
const windowMs = 15 * 60 * 1000;

function recentFailures(ip) {
  const now = Date.now();
  const recent = (failedAttempts.get(ip) || []).filter((time) => now - time < windowMs);
  failedAttempts.set(ip, recent);
  return recent;
}

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    throw httpError(400, 'Enter your email and password');
  }
  if (recentFailures(req.ip).length >= 10) {
    throw httpError(429, 'Too many attempts. Try again in a few minutes.');
  }

  const admin = await Admin.findOne({ email: email.trim().toLowerCase() });
  const valid = admin && (await bcrypt.compare(password, admin.passwordHash));
  if (!valid) {
    failedAttempts.get(req.ip).push(Date.now());
    throw httpError(401, 'Incorrect email or password');
  }

  failedAttempts.delete(req.ip);
  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, cookieOptions);
  res.json({ email: admin.email });
});

export const logout = (req, res) => {
  res.clearCookie('token', { ...cookieOptions, maxAge: undefined });
  res.json({ ok: true });
};

export const me = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.adminId);
  if (!admin) throw httpError(401, 'Please sign in');
  res.json({ email: admin.email });
});
