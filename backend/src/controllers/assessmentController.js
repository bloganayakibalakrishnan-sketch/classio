import { Assessment, Result } from '../models/Assessment.js';

export const createAssessment = async (req, res) => {
  try {
    const { courseId, title, questions, passingThreshold } = req.body;
    const assessment = await Assessment.create({
      course: courseId,
      title,
      questions,
      passingThreshold
    });
    res.status(201).json(assessment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitAssessment = async (req, res) => {
  try {
    const { assessmentId } = req.params;
    const { answers } = req.body; // array of answers

    const assessment = await Assessment.findById(assessmentId);
    if (!assessment) return res.status(404).json({ message: 'Not found' });

    let correctCount = 0;
    assessment.questions.forEach((q, index) => {
      if (answers[index] === q.correctAnswer) correctCount++;
    });

    const score = (correctCount / assessment.questions.length) * 100;
    const passed = score >= assessment.passingThreshold;

    const result = await Result.create({
      student: req.user._id,
      assessment: assessmentId,
      score,
      passed
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({}).populate('course', 'title');
    res.json(assessments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
