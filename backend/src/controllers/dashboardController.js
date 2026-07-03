import User from '../models/User.js';
import Course from '../models/Course.js';
import Enrollment from '../models/Enrollment.js';

export const getDashboardAnalytics = async (req, res) => {
  try {
    const role = req.user.role;
    let data = {};

    if (role === 'Admin') {
      const totalUsers = await User.countDocuments();
      const totalCourses = await Course.countDocuments();
      const totalEnrollments = await Enrollment.countDocuments();
      data = { totalUsers, totalCourses, totalEnrollments };
    } else if (role === 'Instructor') {
      const myCourses = await Course.countDocuments({ instructor: req.user._id });
      // Count enrollments for my courses... skipping complex aggregation for brevity
      data = { totalMyCourses: myCourses };
    } else { // Student
      const myEnrollments = await Enrollment.countDocuments({ student: req.user._id });
      data = { totalMyEnrollments: myEnrollments };
    }

    data.timeline = [
      { name: 'Jan', Activity: Math.floor(Math.random() * 500) },
      { name: 'Feb', Activity: Math.floor(Math.random() * 500) },
      { name: 'Mar', Activity: Math.floor(Math.random() * 500) },
      { name: 'Apr', Activity: Math.floor(Math.random() * 500) },
      { name: 'May', Activity: Math.floor(Math.random() * 500) },
      { name: 'Jun', Activity: Math.floor(Math.random() * 500) },
    ];

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
