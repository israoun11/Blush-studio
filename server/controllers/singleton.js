import asyncHandler from '../utils/asyncHandler.js';
import pick from '../utils/pick.js';
import serialize from '../utils/serialize.js';
import { replaceImage, clearImage } from '../utils/images.js';

export const loadOrNew = async (Model) => (await Model.findOne()) || new Model();

// Handlers for sections that exist once (hero, about, settings).
export default function singletonController(Model, fields, imageField = 'image') {
  return {
    update: asyncHandler(async (req, res) => {
      const doc = await loadOrNew(Model);
      doc.set(pick(req.body, fields));
      await doc.save();
      res.json(serialize(doc));
    }),

    setImage: asyncHandler(async (req, res) => {
      const doc = await loadOrNew(Model);
      await replaceImage(doc, imageField, req.file);
      res.json(serialize(doc));
    }),

    removeImage: asyncHandler(async (req, res) => {
      const doc = await loadOrNew(Model);
      await clearImage(doc, imageField);
      res.json(serialize(doc));
    }),
  };
}
