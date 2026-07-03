import express from 'express';
import { markAttendance, getMyAttendance } from '../controllers/attendanceController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .post(protect, authorizeRoles('Instructor', 'Admin', 'Student'), markAttendance)
  .get(protect, getMyAttendance);

export default router;
