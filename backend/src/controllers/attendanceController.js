import Attendance from '../models/Attendance.js';
import Course from '../models/Course.js';

export const markAttendance = async (req, res) => {
  try {
    const { courseId, status, markedBy } = req.body;
    
    // Check if attendance already marked today
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const existing = await Attendance.findOne({
      student: req.user._id,
      course: courseId,
      date: { $gte: startOfDay }
    });

    if (existing) {
      return res.status(400).json({ message: 'Attendance already marked for today' });
    }

    const attendance = await Attendance.create({
      student: req.user._id,
      course: courseId,
      status: status || 'Present',
      markedBy: markedBy || 'Manual'
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.user._id }).populate('course', 'title');
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
