import mongoose from 'mongoose';

const cleanLines = (value) =>
  Array.isArray(value) ? value.map((line) => String(line).trim().slice(0, 100)).filter(Boolean).slice(0, 10) : [];

const planSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: [true, 'Plan name is required'], maxlength: [60, 'Plan name must be 60 characters or fewer'] },
    price: { type: String, trim: true, default: '', maxlength: [40, 'Price must be 40 characters or fewer'] },
    description: { type: String, trim: true, default: '', maxlength: [300, 'Description must be 300 characters or fewer'] },
    includes: { type: [String], default: [], set: cleanLines },
    ctaLabel: { type: String, trim: true, default: 'Join today', maxlength: [30, 'Button label must be 30 characters or fewer'] },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Plan', planSchema);
