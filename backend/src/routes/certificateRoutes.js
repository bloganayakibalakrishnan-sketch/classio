import express from 'express';
import { generateCertificate, verifyCertificate, getMyCertificates } from '../controllers/certificateController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/generate', protect, generateCertificate);
router.get('/', protect, getMyCertificates);
router.get('/verify/:certId', verifyCertificate);

export default router;
