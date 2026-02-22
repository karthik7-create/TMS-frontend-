import axios from 'axios';

/**
 * API service for authentication endpoints.
 */
const AUTH_BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'https://tms-backend-trnk.onrender.com'}/api/auth`;

export const registerUser = async (fullName, email, password) => {
    const response = await axios.post(`${AUTH_BASE_URL}/register`, {
        fullName,
        email,
        password,
    });
    return response.data;
};

export const loginUser = async (email, password) => {
    const response = await axios.post(`${AUTH_BASE_URL}/login`, {
        email,
        password,
    });
    return response.data;
};
