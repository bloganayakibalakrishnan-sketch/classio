import express from 'express';
import { createCourse, getCourses, enrollCourse, updateCourse, deleteCourse } from '../controllers/courseController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, authorizeRoles('Admin', 'Instructor'), createCourse)
  .get(protect, getCourses);

router.route('/:id')
  .put(protect, authorizeRoles('Admin', 'Instructor'), updateCourse)
  .delete(protect, authorizeRoles('Admin', 'Instructor'), deleteCourse);

router.post('/:courseId/enroll', protect, authorizeRoles('Student'), enrollCourse);

export default router;
