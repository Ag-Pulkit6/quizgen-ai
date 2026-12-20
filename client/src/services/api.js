import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // sends the login cookie with every request
})

// Turns any Axios error into { message, errors } so pages can show it.
export function getErrorInfo(error) {
  const data = error.response?.data
  return {
    message: data?.message || 'Cannot reach the server. Is the backend running?',
    errors: data?.errors || {},
    status: error.response?.status,
  }
}

export default api