import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  qrCodeUrl: { type: String }, // optional link to qr code validation
  certificateId: { type: String, unique: true },
}, { timestamps: true });

export default mongoose.model('Certificate', certificateSchema);
