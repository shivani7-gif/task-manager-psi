import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import Task from '../models/task.model.js';
import { auth } from '../middleware/auth.js';

const router = Router();

// Multer config (PDF only, max 3 files)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, process.env.UPLOAD_DIR || 'uploads'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const fileFilter = (req, file, cb) => {
  if (file.mimetype !== 'application/pdf') return cb(new Error('Only PDF allowed'));
  cb(null, true);
};
const upload = multer({ storage, fileFilter, limits: { files: 3, fileSize: 5 * 1024 * 1024 } });

router.use(auth);

const canAccess = (user, task) => {
  if (user.role === 'admin') return true;
  return String(task.owner) === String(user._id);
};

router.get('/', async (req, res) => {
  const { page = 1, limit = 10, sort = 'dueDate:asc', status, priority, q } = req.query;
  const skip = (parseInt(page)-1) * parseInt(limit);
  const [field, dir] = sort.split(':');
  const filter = { };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (req.user.role !== 'admin') filter.owner = req.user._id;

  const tasks = await Task.find(filter)
    .populate('assignedTo', 'email role')
    .sort({ [field]: dir === 'desc' ? -1 : 1 })
    .skip(skip)
    .limit(parseInt(limit));
  const total = await Task.countDocuments(filter);
  res.json({ data: tasks, total, page: parseInt(page), limit: parseInt(limit) });
});

router.post('/', upload.array('documents', 3), async (req, res) => {
  const docs = (req.files || []).map(f => ({
    filename: f.originalname, path: '/uploads/' + f.filename, mimetype: f.mimetype, size: f.size
  }));
  const task = await Task.create({ ...req.body, documents: docs, owner: req.user._id });
  res.status(201).json(task);
});

router.get('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id).populate('assignedTo', 'email role');
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: 'Forbidden' });
  res.json(task);
});

router.put('/:id', upload.array('documents', 3), async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: 'Forbidden' });

  let docs = task.documents;
  if (req.files && req.files.length) {
    docs = (req.files || []).map(f => ({
      filename: f.originalname, path: '/uploads/' + f.filename, mimetype: f.mimetype, size: f.size
    }));
  }
  Object.assign(task, { ...req.body, documents: docs });
  await task.save();
  res.json(task);
});

router.delete('/:id', async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: 'Task not found' });
  if (!canAccess(req.user, task)) return res.status(403).json({ message: 'Forbidden' });
  await task.deleteOne();
  res.status(204).end();
});

export default router;
