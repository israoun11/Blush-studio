import mongoose from 'mongoose';
import imageSchema from './imageSchema.js';

const aboutSchema = new mongoose.Schema({
  title: {
    type: String, trim: true, default: 'FIND YOUR FIRE.',
    required: [true, 'Title is required'], maxlength: [60, 'Title must be 60 characters or fewer'],
  },
  description: {
    type: String, trim: true, maxlength: [1200, 'Description must be 1200 characters or fewer'],
    default:
      'Reformer-inspired Pilates that sculpts your core, builds real strength and leaves you glowing.\n\n' +
      'Whether you are brand new or ready to level up, there is a BLUSH class that meets you where you are.\n\n' +
      'Low impact. High burn. Serious strength.',
  },
  image: { type: imageSchema, default: undefined },
});

export default mongoose.model('About', aboutSchema);
