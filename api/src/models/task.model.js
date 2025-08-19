import mongoose from 'mongoose';

/**
 * @swagger
 * components:
 *   schemas:
 *     Task:
 *       type: object
 *       properties:
 *         title: { type: string }
 *         description: { type: string }
 *         status: { type: string, enum: [ 'OPEN', 'IN_PROGRESS', 'DONE' ] }
 *         priority: { type: string, enum: [ 'LOW', 'MEDIUM', 'HIGH' ] }
 *         dueDate: { type: string, format: date }
 *         assignedTo: { type: string }
 *         documents:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               filename: { type: string }
 *               path: { type: string }
 */
const DocSchema = new mongoose.Schema({
  filename: String,
  path: String,
  mimetype: String,
  size: Number
}, { _id: false });

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['OPEN', 'IN_PROGRESS', 'DONE'], default: 'OPEN' },
  priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'MEDIUM' },
  dueDate: { type: Date },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  documents: { type: [DocSchema], default: [] },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Task', TaskSchema);
