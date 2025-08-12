import axios from 'axios';

// Create an Axios instance with base configuration
const axiosInstance = axios.create({
    baseURL: 'http://localhost:5000/api/',  // Replace with your backend API URL
    headers: {
        'Content-Type': 'application/json',
    },
});

// Optional: You can also intercept requests or responses if needed
axiosInstance.interceptors.request.use(
    (config) => {
        // Add authorization tokens or other custom configurations here
        // For example:
        // const token = localStorage.getItem('auth_token');
        // if (token) config.headers['Authorization'] = `Bearer ${token}`;
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle any global response errors here
        console.error('Error in response: ', error);
        return Promise.reject(error);
    }
);

export default axiosInstance;
