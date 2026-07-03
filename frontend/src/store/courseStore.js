import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useCourseStore = create((set) => ({
  courses: [],
  isLoading: false,
  error: null,

  fetchCourses: async () => {
    set({ isLoading: true });
    try {
      const response = await axios.get(`${API_URL}/courses`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      set({ courses: response.data, isLoading: false, error: null });
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, isLoading: false });
    }
  },

  createCourse: async (courseData) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(`${API_URL}/courses`, courseData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      set((state) => ({
        courses: [...state.courses, response.data],
        isLoading: false,
        error: null,
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, isLoading: false });
      return false;
    }
  },

  updateCourse: async (id, courseData) => {
    set({ isLoading: true });
    try {
      const response = await axios.put(`${API_URL}/courses/${id}`, courseData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      set((state) => ({
        courses: state.courses.map((course) =>
          course._id === id ? response.data : course
        ),
        isLoading: false,
        error: null,
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, isLoading: false });
      return false;
    }
  },

  deleteCourse: async (id) => {
    set({ isLoading: true });
    try {
      await axios.delete(`${API_URL}/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      set((state) => ({
        courses: state.courses.filter((course) => course._id !== id),
        isLoading: false,
        error: null,
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || error.message, isLoading: false });
      return false;
    }
  },

  enrollCourse: async (id) => {
    set({ isLoading: true });
    try {
      await axios.post(`${API_URL}/courses/${id}/enroll`, {}, {
        withCredentials: true,
      });
      set({ isLoading: false, error: null });
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Enrollment failed', isLoading: false });
      return false;
    }
  },
}));

export default useCourseStore;
