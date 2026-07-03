import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  date: { type: Date, required: true, default: Date.now },
  status: { type: String, enum: ['Present', 'Absent'], default: 'Present' },
  markedBy: { type: String, enum: ['Manual', 'QR'], default: 'Manual' },
}, { timestamps: true });

export default mongoose.model('Attendance', attendanceSchema);
