import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: [{
    title: String,
    url: String, // Video or PDF link
    type: { type: String, enum: ['video', 'pdf', 'link'] },
  }],
}, { timestamps: true });

export default mongoose.model('Course', courseSchema);
