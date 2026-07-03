import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema({
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  title: { type: String, required: true },
  questions: [{
    questionText: String,
    options: [String],
    correctAnswer: String,
  }],
  passingThreshold: { type: Number, default: 50 }, // percentage
}, { timestamps: true });

export const Assessment = mongoose.model('Assessment', assessmentSchema);

const resultSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assessment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true },
  score: { type: Number, required: true },
  passed: { type: Boolean, required: true },
}, { timestamps: true });

export const Result = mongoose.model('Result', resultSchema);
