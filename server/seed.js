import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import Admin from './models/Admin.js';
import Hero from './models/Hero.js';
import About from './models/About.js';
import Settings from './models/Settings.js';
import ClassItem from './models/ClassItem.js';
import Testimonial from './models/Testimonial.js';
import Plan from './models/Plan.js';

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in server/.env first.');
  process.exit(1);
}
if (ADMIN_PASSWORD.length < 8) {
  console.error('ADMIN_PASSWORD must be at least 8 characters.');
  process.exit(1);
}

const sampleClasses = [
  {
    name: 'Hot Foundations', level: 'Beginner', ctaLabel: 'Join the class',
    description: 'Learn proper alignment, core activation and reformer technique in a supportive, non-intimidating environment.',
  },
  {
    name: 'Hot Sculpt', level: 'Intermediate', ctaLabel: 'Join the class',
    description: 'Builds on your foundations with longer holds, deeper pulses and more dynamic transitions to challenge endurance and control.',
  },
  {
    name: 'Hot Power Flow', level: 'Advanced', ctaLabel: 'Join the class',
    description: 'Fast, athletic flows that combine strength, conditioning and reformer work for experienced clients.',
  },
];

const sampleTestimonials = [
  { name: 'Sample client', rating: 5, review: 'Sample review: replace this text with a real review from the dashboard.' },
  { name: 'Sample client', rating: 5, review: 'Sample review: edit, reorder or delete this testimonial in the admin area.' },
  { name: 'Sample client', rating: 5, review: 'Sample review: add as many testimonials as you need.' },
];

const samplePlans = [
  { name: '4 Classes per Month', price: 'Price TBD', description: 'A gentle way to build a routine.', includes: ['4 classes each month'], ctaLabel: 'Join today' },
  { name: '8 Classes per Month', price: 'Price TBD', description: 'Ideal for steady progress and visible tone.', includes: ['8 classes each month'], ctaLabel: 'Join today', featured: true },
  { name: 'Unlimited Membership', price: 'Price TBD', description: 'For the committed. Train as often as you like.', includes: ['Unlimited classes'], ctaLabel: 'Join today' },
];

async function seedCollection(Model, items) {
  if ((await Model.countDocuments()) > 0) return false;
  await Model.insertMany(items.map((item, order) => ({ ...item, order })));
  return true;
}

async function run() {
  await connectDB();

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await Admin.findOneAndUpdate({ email }, { passwordHash }, { upsert: true });
  console.log(`Admin account ready: ${email}`);

  for (const Model of [Hero, About, Settings]) {
    if (!(await Model.findOne())) await new Model().save();
  }

  const added = [];
  if (await seedCollection(ClassItem, sampleClasses)) added.push('classes');
  if (await seedCollection(Testimonial, sampleTestimonials)) added.push('testimonials');
  if (await seedCollection(Plan, samplePlans)) added.push('plans');
  console.log(added.length ? `Sample content added: ${added.join(', ')}` : 'Content already exists, nothing added');
}

run()
  .catch((error) => {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
