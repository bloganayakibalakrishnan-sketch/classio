import Certificate from '../models/Certificate.js';
import { Result } from '../models/Assessment.js';

export const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.body;
    
    // Check if passed any assessment in this course
    // Simplified logic: assume passing any assessment grants certificate
    const results = await Result.find({ student: req.user._id }).populate('assessment');
    const passedCourse = results.some(r => r.passed && r.assessment.course.toString() === courseId);

    if (!passedCourse && req.user.role === 'Student') {
      return res.status(400).json({ message: 'Must pass assessment to get certificate.' });
    }

    const uniqueId = `CERT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const cert = await Certificate.create({
      student: req.user._id,
      course: courseId,
      certificateId: uniqueId,
      qrCodeUrl: `http://localhost:5173/verify/${uniqueId}`
    });

    res.status(201).json(cert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyCertificate = async (req, res) => {
  try {
    const cert = await Certificate.findOne({ certificateId: req.params.certId }).populate('student', 'name').populate('course', 'title');
    if (!cert) return res.status(404).json({ message: 'Invalid Certificate' });
    res.json(cert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyCertificates = async (req, res) => {
  try {
    const certs = await Certificate.find({ student: req.user._id })
      .populate('course', 'title')
      .populate('student', 'name email');
    res.json(certs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
