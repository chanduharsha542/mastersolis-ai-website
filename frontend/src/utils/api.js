import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const generateAIText = async (type, context = '') => {
  try {
    const response = await api.post('/api/ai-text', { type, context });
    return response.data;
  } catch (error) {
    console.error('AI text generation error:', error);
    throw error;
  }
};

export const submitContact = async (formData) => {
  try {
    const response = await api.post('/api/contact', formData);
    return response.data;
  } catch (error) {
    console.error('Contact submission error:', error);
    throw error;
  }
};

export const analyzeResume = async (formData) => {
  try {
    const response = await api.post('/api/resume', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Resume analysis error:', error);
    throw error;
  }
};

export const sendChatMessage = async (message) => {
  try {
    const response = await api.post('/api/chat', { message });
    return response.data;
  } catch (error) {
    console.error('Chat error:', error);
    throw error;
  }
};

export const getSubmissions = async () => {
  try {
    const response = await api.get('/api/submissions');
    return response.data;
  } catch (error) {
    console.error('Get submissions error:', error);
    throw error;
  }
};

export const getApplicants = async () => {
  try {
    const response = await api.get('/api/applicants');
    return response.data;
  } catch (error) {
    console.error('Get applicants error:', error);
    throw error;
  }
};

export default api;
