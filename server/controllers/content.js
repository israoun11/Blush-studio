import Hero from '../models/Hero.js';
import About from '../models/About.js';
import Settings from '../models/Settings.js';
import ClassItem from '../models/ClassItem.js';
import Testimonial from '../models/Testimonial.js';
import Plan from '../models/Plan.js';
import asyncHandler from '../utils/asyncHandler.js';
import serialize from '../utils/serialize.js';
import { loadOrNew } from './singleton.js';

const list = (Model) => Model.find().sort({ order: 1, createdAt: 1 });

export const getContent = asyncHandler(async (req, res) => {
  const [hero, about, settings, classes, testimonials, plans] = await Promise.all([
    loadOrNew(Hero),
    loadOrNew(About),
    loadOrNew(Settings),
    list(ClassItem),
    list(Testimonial),
    list(Plan),
  ]);

  res.set('Cache-Control', 'no-store');
  res.json({
    hero: serialize(hero),
    about: serialize(about),
    settings: serialize(settings),
    classes: classes.map(serialize),
    testimonials: testimonials.map(serialize),
    plans: plans.map(serialize),
  });
});
