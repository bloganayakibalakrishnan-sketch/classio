import { create } from 'zustand';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useCertificateStore = create((set) => ({
  certificates: [],
  isLoading: false,
  error: null,

  fetchCertificates: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.get(`${API_URL}/certificates`, {
        withCredentials: true,
      });
      set({ certificates: response.data, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to fetch certificates', isLoading: false });
    }
  },

  generateCertificate: async (courseId) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${API_URL}/certificates/generate`, { courseId }, {
        withCredentials: true,
      });
      set((state) => ({
        certificates: [response.data, ...state.certificates],
        isLoading: false
      }));
      return true;
    } catch (error) {
      set({ error: error.response?.data?.message || 'Failed to generate certificate (possibly because no passing assessment was found)', isLoading: false });
      return false;
    }
  }
}));

export default useCertificateStore;
