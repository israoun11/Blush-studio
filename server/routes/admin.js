import { Router } from 'express';
import requireAuth from '../middleware/auth.js';
import upload from '../middleware/upload.js';
import singletonController from '../controllers/singleton.js';
import collectionController from '../controllers/collection.js';
import Hero from '../models/Hero.js';
import About from '../models/About.js';
import Settings from '../models/Settings.js';
import ClassItem from '../models/ClassItem.js';
import Testimonial from '../models/Testimonial.js';
import Plan from '../models/Plan.js';

const router = Router();
router.use(requireAuth);

// Single sections: hero, about, settings (the settings image is the logo)
const sections = [
  ['/hero', singletonController(Hero, ['heading', 'supportingText', 'ctaLabel', 'ctaLink'])],
  ['/about', singletonController(About, ['title', 'description'])],
  [
    '/settings',
    singletonController(
      Settings,
      ['studioName', 'email', 'phone', 'address', 'instagramUrl', 'footerDescription'],
      'logo'
    ),
  ],
];

for (const [path, controller] of sections) {
  router.put(path, controller.update);
  router.put(`${path}/image`, upload, controller.setImage);
  router.delete(`${path}/image`, controller.removeImage);
}

// Ordered lists
const collections = [
  ['/classes', collectionController(ClassItem, ['name', 'level', 'description', 'ctaLabel'], { hasImage: true })],
  ['/testimonials', collectionController(Testimonial, ['name', 'review', 'rating'])],
  ['/plans', collectionController(Plan, ['name', 'price', 'description', 'includes', 'ctaLabel', 'featured'])],
];

for (const [path, controller] of collections) {
  router.post(path, controller.create);
  router.put(`${path}/reorder`, controller.reorder);
  router.put(`${path}/:id`, controller.update);
  router.delete(`${path}/:id`, controller.remove);
  if (controller.setImage) {
    router.put(`${path}/:id/image`, upload, controller.setImage);
    router.delete(`${path}/:id/image`, controller.removeImage);
  }
}

export default router;
