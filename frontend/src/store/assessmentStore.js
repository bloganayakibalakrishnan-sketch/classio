import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useAssessmentStore = create((set) => ({
  assessments: [],
  isLoading: false,
  error: null,

  fetchAssessments: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/assessments`, { withCredentials: true });
      set({ assessments: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Error fetching assessments', isLoading: false });
    }
  },

  createAssessment: async (assessmentData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/assessments`, assessmentData, { withCredentials: true });
      set((state) => ({
        assessments: [...state.assessments, response.data],
        isLoading: false
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Error creating assessment', isLoading: false });
      return false;
    }
  },

  submitAssessment: async (id, answers) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/assessments/${id}/submit`, { answers }, { withCredentials: true });
      set({ isLoading: false });
      return response.data; // returns Result with score and passed boolean
    } catch (error) {
      set({ error: error.response?.data?.message || 'Error submitting assessment', isLoading: false });
      return null;
    }
  }
}));

export default useAssessmentStore;
