import { Router } from 'express';
import { getContent } from '../controllers/content.js';

const router = Router();

router.get('/', getContent);

export default router;
