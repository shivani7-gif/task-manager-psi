import { Router } from 'express';
import User from '../models/user.model.js';
import { auth, requireRole } from '../middleware/auth.js';

const router = Router();

// Admin only
router.use(auth, requireRole('admin'));

router.get('/', async (req, res) => {
  const { page = 1, limit = 10, sort = 'createdAt:desc' } = req.query;
  const [field, dir] = sort.split(':');
  const skip = (parseInt(page)-1) * parseInt(limit);
  const users = await User.find().select('-password').sort({ [field]: dir === 'asc' ? 1 : -1 }).skip(skip).limit(parseInt(limit));
  const total = await User.countDocuments();
  res.json({ data: users, total, page: parseInt(page), limit: parseInt(limit) });
});

router.post('/', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ id: user._id, email: user.email, role: user.role });
});

router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

router.put('/:id', async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

router.delete('/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

export default router;
