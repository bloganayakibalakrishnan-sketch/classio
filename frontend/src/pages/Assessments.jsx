import { useEffect, useState } from 'react';
import useAssessmentStore from '../store/assessmentStore';
import useCourseStore from '../store/courseStore';
import useAuthStore from '../store/authStore';
import { PenTool, CheckCircle, HelpCircle, X, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Assessments() {
  const { user } = useAuthStore();
  const { assessments, fetchAssessments, createAssessment, submitAssessment, isLoading } = useAssessmentStore();
  const { courses, fetchCourses } = useCourseStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(null); // the assessment id user is taking
  const [answers, setAnswers] = useState([]);
  
  // Creation form
  const [formData, setFormData] = useState({
    courseId: '',
    title: '',
    passingThreshold: 50,
    questions: [
      { questionText: '', options: ['', '', '', ''], correctAnswer: '' }
    ]
  });

  useEffect(() => {
    fetchAssessments();
    fetchCourses();
  }, [fetchAssessments, fetchCourses]);

  const handleAddQuestion = () => {
    setFormData(prev => ({
      ...prev,
      questions: [...prev.questions, { questionText: '', options: ['', '', '', ''], correctAnswer: '' }]
    }));
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.courseId) return toast.error('Fill core details');
    
    // Validate empty questions
    for (let q of formData.questions) {
      if (!q.questionText || !q.correctAnswer || q.options.some(opt => !opt)) {
        return toast.error("Complete all questions and options fully");
      }
    }

    const success = await createAssessment(formData);
    if (success) {
      toast.success("Assessment created successfully");
      setIsModalOpen(false);
      setFormData({
        courseId: '', title: '', passingThreshold: 50, 
        questions: [{ questionText: '', options: ['', '', '', ''], correctAnswer: '' }]
      });
    }
  };

  const startQuiz = (assessment) => {
    setActiveQuiz(assessment);
    setAnswers(new Array(assessment.questions.length).fill(''));
  };

  const handleAnswerChange = (qIndex, answer) => {
    const updated = [...answers];
    updated[qIndex] = answer;
    setAnswers(updated);
  };

  const handleQuizSubmit = async () => {
    if (answers.some(a => !a)) return toast.error("Answer all questions before submitting");

    const result = await submitAssessment(activeQuiz._id, answers);
    if (result) {
      if (result.passed) {
        toast.success(`Passed! You scored ${result.score}%`);
      } else {
        toast.error(`Failed. You scored ${result.score}%. Requires ${activeQuiz.passingThreshold}%`);
      }
      setActiveQuiz(null);
    }
  };

  if (activeQuiz) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <div>
              <h1 className="text-2xl font-bold">{activeQuiz.title}</h1>
              <p className="text-gray-500 text-sm">Passing Score: {activeQuiz.passingThreshold}%</p>
            </div>
            <button onClick={() => setActiveQuiz(null)} className="text-gray-400 hover:text-red-500 transition"><X /></button>
          </div>

          <div className="space-y-8">
            {activeQuiz.questions.map((q, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">{index + 1}. {q.questionText}</h3>
                <div className="space-y-3">
                  {q.options.map((opt, oIdx) => (
                    <label key={oIdx} className="flex items-center p-3 bg-white rounded-lg cursor-pointer border hover:border-indigo-400 transition">
                      <input 
                        type="radio" 
                        name={`q-${index}`} 
                        className="mr-3 w-4 h-4 text-indigo-600"
                        checked={answers[index] === opt}
                        onChange={() => handleAnswerChange(index, opt)}
                      />
                      <span className="text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-end">
            <button onClick={handleQuizSubmit} className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition">
              Submit Assessment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assessments</h1>
          <p className="text-gray-500 text-sm">Pass quizzes to earn verified certificates.</p>
        </div>
        {(user?.role === 'Admin' || user?.role === 'Instructor') && (
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            <Plus size={20} /> Create Assessment
          </button>
        )}
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assessments.length === 0 ? (
          <div className="col-span-full py-20 text-center text-gray-500">
            <PenTool className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <p className="font-medium text-gray-800">No Assessments Available</p>
          </div>
        ) : (
          assessments.map(a => (
            <div key={a._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                <HelpCircle size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 truncate">{a.title}</h3>
              <p className="text-sm text-gray-500 mb-4">Course: {a.course?.title || 'Unknown'}</p>
              
              <div className="flex justify-between items-center text-xs text-gray-500 mb-6">
                <span className="bg-gray-100 px-2 py-1 rounded">{a.questions.length} Questions</span>
                <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded font-medium">{a.passingThreshold}% to Pass</span>
              </div>

              {user?.role === 'Student' ? (
                <button onClick={() => startQuiz(a)} className="w-full py-2 border border-indigo-600 text-indigo-600 font-bold rounded-lg hover:bg-indigo-50 transition">
                  Start Quiz
                </button>
              ) : (
                <button disabled className="w-full py-2 bg-gray-100 text-gray-400 font-bold rounded-lg cursor-not-allowed">
                  Instructor View
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b flex justify-between">
              <h2 className="text-xl font-bold">New Assessment Builder</h2>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            
            <form onSubmit={handleCreateSubmit} className="p-6 overflow-y-auto space-y-6">
               <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Target Course</label>
                  <select required value={formData.courseId} onChange={e => setFormData({...formData, courseId: e.target.value})} className="w-full border p-2 rounded-lg">
                    <option value="">Select Course...</option>
                    {courses.map(c => <option key={c._id} value={c._id}>{c.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Threshold (%)</label>
                  <input type="number" min="1" max="100" required value={formData.passingThreshold} onChange={e => setFormData({...formData, passingThreshold: e.target.value})} className="w-full border p-2 rounded-lg"/>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Quiz Title</label>
                <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border p-2 rounded-lg placeholder-gray-400" placeholder="e.g. React Fundamentals Exam"/>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-700">Questions</h3>
                  <button type="button" onClick={handleAddQuestion} className="text-indigo-600 text-sm font-bold flex items-center gap-1"><Plus size={16}/> Add Question</button>
                </div>

                {formData.questions.map((q, idx) => (
                  <div key={idx} className="mb-6 p-4 bg-white shadow-sm border rounded-lg">
                    <input type="text" required placeholder={`Question ${idx + 1}`} value={q.questionText} onChange={e => {
                      const newQ = [...formData.questions]; newQ[idx].questionText = e.target.value; setFormData({...formData, questions: newQ});
                    }} className="w-full border-b p-2 mb-3 outline-none focus:border-indigo-500 font-medium"/>
                    
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      {[0,1,2,3].map(optIdx => (
                        <input key={optIdx} type="text" required placeholder={`Option ${optIdx+1}`} value={q.options[optIdx]} onChange={e => {
                          const newQ = [...formData.questions]; newQ[idx].options[optIdx] = e.target.value; setFormData({...formData, questions: newQ});
                        }} className="border p-2 rounded text-sm"/>
                      ))}
                    </div>
                    
                    <select required value={q.correctAnswer} onChange={e => {
                      const newQ = [...formData.questions]; newQ[idx].correctAnswer = e.target.value; setFormData({...formData, questions: newQ});
                    }} className="w-full border p-2 rounded text-sm bg-green-50 text-green-800 font-medium">
                      <option value="">-- Select Correct Answer --</option>
                      {q.options.map((opt, oIdx) => opt && <option key={oIdx} value={opt}>{opt}</option>)}
                    </select>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg">Cancel</button>
                <button type="submit" disabled={isLoading} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700">{isLoading?'Saving...':'Publish Assessment'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
