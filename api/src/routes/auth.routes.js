import { Router } from 'express';
import jwt from 'jsonwebtoken';
import Joi from 'joi';
import User from '../models/user.model.js';

const router = Router();

const authSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register user
 */
router.post('/register', async (req, res) => {
  const { error, value } = authSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  const exists = await User.findOne({ email: value.email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });
  const user = await User.create({ email: value.email, password: value.password, role: 'user' });
  return res.status(201).json({ id: user._id, email: user.email });
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login user
 */
router.post('/login', async (req, res) => {
  const { error, value } = authSchema.validate(req.body);
  if (error) return res.status(400).json({ message: error.message });
  const user = await User.findOne({ email: value.email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await user.comparePassword(value.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
});

export default router;
