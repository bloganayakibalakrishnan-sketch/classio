import express from 'express';
import { createAssessment, submitAssessment, getAssessments } from '../controllers/assessmentController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorizeRoles('Instructor', 'Admin'), createAssessment);
router.get('/', protect, getAssessments);
router.post('/:assessmentId/submit', protect, authorizeRoles('Student'), submitAssessment);

export default router;
