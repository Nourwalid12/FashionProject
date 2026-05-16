import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const authRequest = async (path, data) => {
  try {
    const response = await axios.post(`${API_URL}/api/auth/${path}`, data)
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Authentication request failed')
  }
}

export const registerUser = (userData) => authRequest('register', userData)

export const loginUser = (credentials) => authRequest('login', credentials)
