import { useEffect, useState } from 'react';
import { CalendarCheck, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import useAttendanceStore from '../store/attendanceStore';
import useCourseStore from '../store/courseStore';
import useAuthStore from '../store/authStore';

export default function Attendance() {
  const { user } = useAuthStore();
  const { records, isLoading: isAttendanceLoading, fetchAttendance, markAttendance, error } = useAttendanceStore();
  const { courses, fetchCourses, isLoading: isCoursesLoading } = useCourseStore();
  
  const [selectedCourse, setSelectedCourse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchAttendance();
    fetchCourses();
  }, [fetchAttendance, fetchCourses]);

  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    if (!selectedCourse) {
      return toast.error("Please select a course to check-in");
    }

    setIsSubmitting(true);
    const success = await markAttendance(selectedCourse);
    setIsSubmitting(false);

    if (success) {
      toast.success("Attendance marked successfully for today!");
      setSelectedCourse('');
    } else if (error) {
      toast.error(error); // The store error might contain "Already marked"
    }
  };

  // Safe checks since populate returns object with 'title' usually
  const getCourseTitle = (courseObj) => {
    if (!courseObj) return 'Unknown Course';
    if (typeof courseObj === 'string') return courseObj;
    return courseObj.title || 'Unknown Course';
  };

  // Group records by Date to make it look nicer or just sort
  const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Attendance Portal</h1>
        <p className="text-gray-500 text-sm mt-1">Mark your daily check-ins and monitor your attendance history.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Check-In Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-indigo-600 text-white flex flex-col items-center justify-center text-center">
              <CalendarCheck size={48} className="mb-3 opacity-90" />
              <h2 className="text-xl font-bold">Daily Check-in</h2>
              <p className="text-indigo-100 text-sm mt-1 font-medium">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            
            <form onSubmit={handleMarkAttendance} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Current Class</label>
                {isCoursesLoading ? (
                  <div className="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
                ) : (
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
                  >
                    <option value="" disabled>-- Choose a course --</option>
                    {courses.map(course => (
                      <option key={course._id} value={course._id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting || !selectedCourse}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium flex justify-center items-center gap-2 shadow-sm"
              >
                {isSubmitting ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <CheckCircle size={20} />
                )}
                <span>Mark Present</span>
              </button>

              {user?.role !== 'Student' && (
                <div className="mt-4 p-3 bg-yellow-50 text-yellow-800 rounded-lg text-xs flex gap-2 items-start border border-yellow-100">
                  <AlertCircle size={16} className="shrink-0 mt-0.5 text-yellow-600" />
                  <p>You are logged in as <b>{user?.role}</b>. You can test marking attendance, but primarily students use this view.</p>
                </div>
              )}
            </form>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center text-center">
            <h3 className="text-3xl font-bold text-gray-900">{records.length}</h3>
            <p className="text-gray-500 font-medium mt-1">Total Classes Attended</p>
          </div>
        </div>

        {/* History Panel */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-full">
            <div className="border-b border-gray-100 p-6 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900">Attendance History</h2>
              <Clock size={20} className="text-gray-400" />
            </div>
            
            <div className="p-0">
              {isAttendanceLoading && records.length === 0 ? (
                <div className="flex justify-center p-12">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
                </div>
              ) : records.length === 0 ? (
                <div className="text-center p-16">
                  <CalendarCheck className="mx-auto h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900">No Records Found</h3>
                  <p className="text-gray-500 mt-1">You haven't marked attendance for any classes yet.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/50 text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                        <th className="px-6 py-4 font-medium">Date & Time</th>
                        <th className="px-6 py-4 font-medium">Course Title</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                        <th className="px-6 py-4 font-medium text-right">Verification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {sortedRecords.map((record) => (
                        <tr key={record._id} className="hover:bg-gray-50/50 transition">
                          <td className="px-6 py-4">
                            <p className="font-semibold text-gray-900">
                              {new Date(record.date).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(record.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
                              {getCourseTitle(record.course)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${record.status === 'Present' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${record.status === 'Present' ? 'bg-green-600' : 'bg-red-600'}`}></span>
                              {record.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded border border-gray-200">
                              {record.markedBy}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
