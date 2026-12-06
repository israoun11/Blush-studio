import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import pick from '../utils/pick.js';
import serialize from '../utils/serialize.js';
import { httpError } from '../utils/httpError.js';
import { replaceImage, clearImage, deleteImage } from '../utils/images.js';

// Handlers for ordered lists (classes, testimonials, plans).
export default function collectionController(Model, fields, { hasImage = false } = {}) {
  const findOrFail = async (id) => {
    const doc = await Model.findById(id);
    if (!doc) throw httpError(404, 'Item not found');
    return doc;
  };

  const controller = {
    create: asyncHandler(async (req, res) => {
      const last = await Model.findOne().sort('-order');
      const doc = await Model.create({ ...pick(req.body, fields), order: last ? last.order + 1 : 0 });
      res.status(201).json(serialize(doc));
    }),

    update: asyncHandler(async (req, res) => {
      const doc = await findOrFail(req.params.id);
      doc.set(pick(req.body, fields));
      await doc.save();
      res.json(serialize(doc));
    }),

    remove: asyncHandler(async (req, res) => {
      const doc = await findOrFail(req.params.id);
      const imageId = doc.image?.publicId;
      await doc.deleteOne();
      if (imageId) await deleteImage(imageId);
      res.json({ ok: true });
    }),

    reorder: asyncHandler(async (req, res) => {
      const { ids } = req.body || {};
      if (!Array.isArray(ids) || !ids.every((id) => mongoose.isValidObjectId(id))) {
        throw httpError(400, 'Invalid order');
      }
      await Model.bulkWrite(ids.map((id, order) => ({ updateOne: { filter: { _id: id }, update: { order } } })));
      res.json({ ok: true });
    }),
  };

  if (hasImage) {
    controller.setImage = asyncHandler(async (req, res) => {
      const doc = await findOrFail(req.params.id);
      await replaceImage(doc, 'image', req.file);
      res.json(serialize(doc));
    });

    controller.removeImage = asyncHandler(async (req, res) => {
      const doc = await findOrFail(req.params.id);
      await clearImage(doc, 'image');
      res.json(serialize(doc));
    });
  }

  return controller;
}
