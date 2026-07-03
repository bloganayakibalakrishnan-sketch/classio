import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useAttendanceStore = create((set) => ({
  records: [],
  isLoading: false,
  error: null,

  fetchAttendance: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/attendance`, {
        withCredentials: true,
      });
      set({ records: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch attendance', isLoading: false });
    }
  },

  markAttendance: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/attendance`, { courseId }, {
        withCredentials: true,
      });
      
      set((state) => ({
        records: [response.data, ...state.records],
        isLoading: false
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to mark attendance', isLoading: false });
      return false;
    }
  }
}));

export default useAttendanceStore;
