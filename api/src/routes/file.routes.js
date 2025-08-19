import { Router } from 'express';
import path from 'path';
import fs from 'fs';

const router = Router();

router.get('/download', async (req, res) => {
  const { file } = req.query;
  if (!file) return res.status(400).json({ message: 'file query required' });
  const p = path.resolve('uploads', path.basename(file));
  if (!fs.existsSync(p)) return res.status(404).json({ message: 'File not found' });
  res.download(p);
});

export default router;
