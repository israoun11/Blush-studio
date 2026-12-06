import mongoose from 'mongoose';
import imageSchema from './imageSchema.js';
import { linkValidator } from './validators.js';

const heroSchema = new mongoose.Schema({
  heading: {
    type: String, trim: true, default: 'TURN UP *the* HEAT.',
    required: [true, 'Heading is required'], maxlength: [80, 'Heading must be 80 characters or fewer'],
  },
  supportingText: {
    type: String, trim: true, default: 'Find your strength. Discover your flow.',
    maxlength: [200, 'Supporting text must be 200 characters or fewer'],
  },
  ctaLabel: {
    type: String, trim: true, default: 'Start today',
    required: [true, 'Button label is required'], maxlength: [30, 'Button label must be 30 characters or fewer'],
  },
  ctaLink: { type: String, trim: true, default: '#membership', required: [true, 'Button destination is required'], validate: linkValidator },
  image: { type: imageSchema, default: undefined },
});

export default mongoose.model('Hero', heroSchema);
