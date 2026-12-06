import mongoose from 'mongoose';
import imageSchema from './imageSchema.js';

const classSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: [true, 'Class name is required'], maxlength: [60, 'Class name must be 60 characters or fewer'] },
    level: { type: String, trim: true, default: 'Beginner', maxlength: [30, 'Level must be 30 characters or fewer'] },
    description: { type: String, trim: true, default: '', maxlength: [500, 'Description must be 500 characters or fewer'] },
    ctaLabel: { type: String, trim: true, default: 'Join the class', maxlength: [30, 'Button label must be 30 characters or fewer'] },
    order: { type: Number, default: 0 },
    image: { type: imageSchema, default: undefined },
  },
  { timestamps: true }
);

export default mongoose.model('ClassItem', classSchema);
