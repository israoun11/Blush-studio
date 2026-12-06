import multer from 'multer';
import { httpError } from '../utils/httpError.js';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

export default multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) return cb(null, true);
    cb(httpError(400, 'Only JPG, PNG or WebP images are allowed'));
  },
}).single('image');
