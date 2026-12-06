import mongoose from 'mongoose';
import imageSchema from './imageSchema.js';

const settingsSchema = new mongoose.Schema({
  studioName: {
    type: String, trim: true, default: 'BLUSH',
    required: [true, 'Studio name is required'], maxlength: [40, 'Studio name must be 40 characters or fewer'],
  },
  logo: { type: imageSchema, default: undefined },
  email: {
    type: String, trim: true, default: '',
    validate: { validator: (v) => !v || /^\S+@\S+\.\S+$/.test(v), message: 'Enter a valid email address' },
  },
  phone: { type: String, trim: true, default: '', maxlength: [30, 'Phone must be 30 characters or fewer'] },
  address: { type: String, trim: true, default: '', maxlength: [200, 'Address must be 200 characters or fewer'] },
  instagramUrl: {
    type: String, trim: true, default: '',
    validate: { validator: (v) => !v || /^https?:\/\/\S+$/i.test(v), message: 'Instagram link must start with http:// or https://' },
  },
  footerDescription: {
    type: String, trim: true, default: 'A pilates and wellness studio for strength, flow and confidence.',
    maxlength: [300, 'Footer description must be 300 characters or fewer'],
  },
});

export default mongoose.model('Settings', settingsSchema);
