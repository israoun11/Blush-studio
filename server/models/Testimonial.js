import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: [true, 'Name is required'], maxlength: [60, 'Name must be 60 characters or fewer'] },
    review: { type: String, trim: true, required: [true, 'Review is required'], maxlength: [400, 'Review must be 400 characters or fewer'] },
    rating: { type: Number, default: 5, min: [1, 'Rating must be between 1 and 5'], max: [5, 'Rating must be between 1 and 5'] },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Testimonial', testimonialSchema);
