import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, BookOpen } from 'lucide-react';
import toast from 'react-hot-toast';
import useCourseStore from '../store/courseStore';
import useAuthStore from '../store/authStore';

export default function Courses() {
  const { user } = useAuthStore();
  const { courses, isLoading, fetchCourses, createCourse, updateCourse, deleteCourse, enrollCourse } = useCourseStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [expandedCourseId, setExpandedCourseId] = useState(null);
  const [newModule, setNewModule] = useState({ title: '', type: 'video', url: '' });
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleOpenModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        title: course.title,
        description: course.description,
      });
    } else {
      setEditingCourse(null);
      setFormData({ title: '', description: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCourse(null);
    setFormData({ title: '', description: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      return toast.error("Please fill in all fields.");
    }
    
    let success = false;
    if (editingCourse) {
      success = await updateCourse(editingCourse._id, formData);
      if (success) toast.success("Course updated successfully!");
    } else {
      success = await createCourse(formData);
      if (success) toast.success("Course created successfully!");
    }

    if (success) {
      handleCloseModal();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      const success = await deleteCourse(id);
      if (success) toast.success("Course deleted successfully!");
    }
  };

  const handleEnroll = async (id) => {
    const success = await enrollCourse(id);
    if (success) toast.success("Enrolled in course successfully!");
  };

  const handleAddModule = async (course) => {
    if (!newModule.title || !newModule.url) {
      return toast.error("Please fill in both module title and url.");
    }
    const updatedContent = [...(course.content || []), newModule];
    const success = await updateCourse(course._id, {
      title: course.title,
      description: course.description,
      content: updatedContent
    });
    if (success) {
      toast.success("Module added successfully!");
      setNewModule({ title: '', type: 'video', url: '' });
      fetchCourses();
    }
  };

  const handleDeleteModule = async (course, mIdx) => {
    if (window.confirm("Are you sure you want to delete this module?")) {
      const updatedContent = course.content.filter((_, idx) => idx !== mIdx);
      const success = await updateCourse(course._id, {
        title: course.title,
        description: course.description,
        content: updatedContent
      });
      if (success) {
        toast.success("Module deleted successfully!");
        fetchCourses();
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Courses</h1>
          <p className="text-gray-500 text-sm mt-1">Manage all available courses here.</p>
        </div>
        {(user?.role === 'Admin' || user?.role === 'Instructor') && (
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            <Plus size={20} />
            <span>Add Course</span>
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-lg border border-gray-200">
          <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No courses yet</h3>
          {(user?.role === 'Admin' || user?.role === 'Instructor') && (
            <p className="text-gray-500 mt-1">Get started by creating a new course.</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course._id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col justify-between">
              <div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                      <BookOpen size={24} />
                    </div>
                    {(user?.role === 'Admin' || user?.role === 'Instructor') && (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleOpenModal(course)}
                          className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(course._id)}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                    {user?.role === 'Student' && (
                      <button 
                        onClick={() => handleEnroll(course._id)}
                        disabled={isLoading}
                        className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition"
                      >
                        Enroll
                      </button>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 truncate">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Instructor: {course.instructor?.name || 'Unknown'}</span>
                    <button 
                      onClick={() => setExpandedCourseId(expandedCourseId === course._id ? null : course._id)}
                      className="bg-green-100 text-green-700 px-2.5 py-1 rounded text-xs font-semibold hover:bg-green-200 transition"
                    >
                      {course.content?.length || 0} Modules {expandedCourseId === course._id ? '▲' : '▼'}
                    </button>
                  </div>
                </div>

                {expandedCourseId === course._id && (
                  <div className="border-t border-gray-100 p-6 bg-gray-50/50 space-y-4">
                    <div>
                      <h4 className="font-bold text-xs text-gray-700 mb-2 uppercase tracking-wider">Course Modules</h4>
                      {(!course.content || course.content.length === 0) ? (
                        <p className="text-xs text-gray-500 italic">No modules added yet.</p>
                      ) : (
                        <div className="space-y-1.5">
                          {course.content.map((module, mIdx) => (
                            <div key={mIdx} className="flex justify-between items-center p-2 bg-white rounded border border-gray-150 text-xs shadow-sm">
                              <div className="flex items-center gap-1.5 truncate max-w-[80%]">
                                <span className="text-gray-500">{module.type === 'video' ? '🎥' : module.type === 'pdf' ? '📄' : '🔗'}</span>
                                <span className="font-medium text-gray-800 truncate" title={module.title}>{module.title}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <a href={module.url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline font-semibold">
                                  View
                                </a>
                                {(user?.role === 'Admin' || user?.role === 'Instructor') && (
                                  <button
                                    onClick={() => handleDeleteModule(course, mIdx)}
                                    className="text-red-500 hover:text-red-700 transition"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {(user?.role === 'Admin' || user?.role === 'Instructor') && (
                      <div className="pt-3 border-t border-gray-200/50 space-y-2">
                        <h5 className="font-bold text-xs text-gray-700">Add Content Module</h5>
                        <input
                          type="text"
                          placeholder="Module Title (e.g. Intro to JSX)"
                          value={newModule.title}
                          onChange={(e) => setNewModule({ ...newModule, title: e.target.value })}
                          className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                        />
                        <div className="flex gap-2">
                          <select
                            value={newModule.type}
                            onChange={(e) => setNewModule({ ...newModule, type: e.target.value })}
                            className="px-1.5 py-1.5 border border-gray-300 rounded text-xs bg-white outline-none focus:ring-1 focus:ring-indigo-500"
                          >
                            <option value="video">Video</option>
                            <option value="pdf">PDF</option>
                            <option value="link">Link</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Resource URL (https://...)"
                            value={newModule.url}
                            onChange={(e) => setNewModule({ ...newModule, url: e.target.value })}
                            className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded text-xs outline-none focus:ring-1 focus:ring-indigo-500"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddModule(course)}
                          className="w-full py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold transition"
                        >
                          Add Module
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for Create / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">
                {editingCourse ? 'Edit Course' : 'Create New Course'}
              </h2>
              <button onClick={handleCloseModal} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4 overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  placeholder="e.g. Introduction to React"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition min-h-[120px]"
                  placeholder="Describe what students will learn..."
                />
              </div>

              <div className="mt-4 flex gap-3 justify-end flex-shrink-0">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
                >
                  {isLoading ? 'Saving...' : editingCourse ? 'Save Changes' : 'Create Course'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
