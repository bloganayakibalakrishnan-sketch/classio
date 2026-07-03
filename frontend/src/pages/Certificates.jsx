import { useEffect, useState } from 'react';
import { Award, Download, CheckCircle, Search, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import useCertificateStore from '../store/certificateStore';
import useCourseStore from '../store/courseStore';
import useAuthStore from '../store/authStore';

export default function Certificates() {
  const { user } = useAuthStore();
  const { certificates, isLoading: isCertLoading, fetchCertificates, generateCertificate, error } = useCertificateStore();
  const { courses, fetchCourses, isLoading: isCourseLoading } = useCourseStore();
  
  const [selectedCourse, setSelectedCourse] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    fetchCertificates();
    fetchCourses();
  }, [fetchCertificates, fetchCourses]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedCourse) return toast.error("Please select a course to issue a certificate for");

    setIsGenerating(true);
    const success = await generateCertificate(selectedCourse);
    setIsGenerating(false);

    if (success) {
      toast.success("Certificate successfully generated!");
      setSelectedCourse('');
    } else if (error) {
      toast.error(error);
    }
  };

  const downloadCertificate = async (cert, elementId) => {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    toast.loading(`Building highly quality PDF...`, { id: 'pdf-toast' });
    try {
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Certificate_${cert.certificateId}.pdf`);
      toast.success('Certificate downloaded!', { id: 'pdf-toast' });
    } catch(e) {
      toast.error('Failed to generate PDF', { id: 'pdf-toast' });
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Certificates</h1>
          <p className="text-gray-500 text-sm mt-1">View, track, and download your hard-earned achievements.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Generation / Claim Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 rounded-2xl shadow-lg border border-indigo-900/50 overflow-hidden text-white relative">
            <div className="absolute -top-10 -right-10 text-white/10">
              <Award size={140} />
            </div>
            
            <div className="relative p-6">
              <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                <ShieldCheck /> Claim Certificate
              </h2>
              <p className="text-indigo-200 text-sm mb-6">
                Passed all your assessments? Claim your verified certificate onto your profile.
              </p>
              
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-indigo-200 mb-1">Select Completed Course</label>
                  {isCourseLoading ? (
                    <div className="h-10 bg-indigo-950/50 rounded-lg animate-pulse w-full"></div>
                  ) : (
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full px-4 py-2 bg-indigo-950/40 border border-indigo-700/50 text-white rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none transition appearance-none"
                    >
                      <option value="" disabled className="text-gray-500">-- Choose a course --</option>
                      {courses.map(course => (
                        <option key={course._id} value={course._id} className="text-gray-900">
                          {course.title}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
                
                <button
                  type="submit"
                  disabled={isGenerating || !selectedCourse}
                  className="w-full py-2.5 bg-white text-indigo-900 rounded-lg hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed font-bold"
                >
                  {isGenerating ? 'Validating...' : 'Claim Certificate'}
                </button>
              </form>

              {user?.role !== 'Student' && (
                <div className="mt-4 p-3 bg-indigo-950/40 text-indigo-200 rounded-lg text-xs leading-relaxed border border-indigo-800/50">
                  <b>Note:</b> Admins and Instructors can generate certificates without passing assessments. Students will be blocked if no passing assessments are logged on the DB.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="lg:col-span-2">
          {isCertLoading && certificates.length === 0 ? (
            <div className="flex justify-center p-12">
               <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
            </div>
          ) : certificates.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="h-20 w-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Award size={40} className="text-gray-300" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">No Certificates Yet</h3>
              <p className="text-gray-500 mt-2 max-w-sm">Complete your course assessments to earn certificates and showcase your accomplishments here!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certificates.map((cert) => (
                <div key={cert._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:scale-[1.02] hover:shadow-md transition duration-300 group">
                  <div id={`cert-render-${cert.certificateId}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
                        <Award size={24} />
                      </div>
                      <span className="bg-green-50 text-green-700 px-2.5 py-1 rounded-md text-xs font-bold border border-green-100 flex items-center gap-1">
                        <CheckCircle size={12} /> Verified
                      </span>
                    </div>
                    
                    <h3 className="font-bold text-gray-900 text-lg mb-1 line-clamp-2">
                      {cert.course?.title || 'Unknown Course'}
                    </h3>
                    
                    <p className="text-gray-400 text-xs font-mono bg-gray-50 px-2 py-1 inline-block rounded border border-gray-100 mb-4">
                      ID: {cert.certificateId}
                    </p>
                    
                    <div className="space-y-1 mb-6">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Issued to:</span> {cert.student?.name || user?.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Date:</span> {new Date(cert.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => downloadCertificate(cert, `cert-render-${cert.certificateId}`)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-50 text-gray-700 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition font-medium text-sm mt-4"
                  >
                    <Download size={16} /> Download PDF
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
