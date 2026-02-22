import axiosClient from './axiosClient';

/**
 * Fetches a paginated list of tasks with optional filters.
 * @param {number} page - Zero-indexed page number
 * @param {number} size - Number of items per page
 * @param {string|null} status - Optional status filter (TODO, IN_PROGRESS, DONE)
 * @param {string|null} search - Optional case-insensitive title search
 * @returns {Promise<Object>} Paginated response with content and metadata
 */
export const getTasks = async (page = 0, size = 10, status = null, search = null) => {
    const params = { page, size };
    if (status) params.status = status;
    if (search) params.search = search;

    const response = await axiosClient.get('', { params });
    return response.data;
};

/**
 * Fetches a single task by its ID.
 * @param {number} id - Task ID
 * @returns {Promise<Object>} Task data
 */
export const getTaskById = async (id) => {
    const response = await axiosClient.get(`/${id}`);
    return response.data;
};

/**
 * Creates a new task.
 * @param {Object} taskData - Task data containing title, description, status
 * @returns {Promise<Object>} Created task data
 */
export const createTask = async (taskData) => {
    const response = await axiosClient.post('', taskData);
    return response.data;
};

/**
 * Fully updates an existing task.
 * @param {number} id - Task ID
 * @param {Object} taskData - Updated task data
 * @returns {Promise<Object>} Updated task data
 */
export const updateTask = async (id, taskData) => {
    const response = await axiosClient.put(`/${id}`, taskData);
    return response.data;
};

/**
 * Updates only the status of a task.
 * @param {number} id - Task ID
 * @param {string} status - New status value
 * @returns {Promise<Object>} Updated task data
 */
export const updateTaskStatus = async (id, status) => {
    const response = await axiosClient.patch(`/${id}/status`, { status });
    return response.data;
};

/**
 * Deletes a task by its ID.
 * @param {number} id - Task ID
 * @returns {Promise<void>}
 */
export const deleteTask = async (id) => {
    await axiosClient.delete(`/${id}`);
};
