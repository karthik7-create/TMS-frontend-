import { useState, useEffect, useCallback } from 'react';
import { getTasks, createTask, updateTask, updateTaskStatus, deleteTask } from '../api/taskService';
import useDebounce from '../hooks/useDebounce';
import TaskForm from '../components/TaskForm';
import TaskTable from '../components/TaskTable';
import FilterBar from '../components/FilterBar';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import './Home.css';

const PAGE_SIZE = 10;

/**
 * Home page — main view managing all task state and orchestrating child components.
 */
const Home = () => {
    // Task list state
    const [tasks, setTasks] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    // Filter & search state
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const debouncedSearch = useDebounce(searchTerm, 500);

    // UI state
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Editing state
    const [editingTask, setEditingTask] = useState(null);

    /**
     * Fetches tasks from the API with current filters and pagination.
     */
    const fetchTasks = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const statusParam = statusFilter || null;
            const searchParam = debouncedSearch || null;
            const data = await getTasks(currentPage, PAGE_SIZE, statusParam, searchParam);

            setTasks(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || 0);
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to load tasks. Please try again.';
            setError(message);
        } finally {
            setLoading(false);
        }
    }, [currentPage, statusFilter, debouncedSearch]);

    // Fetch tasks when dependencies change
    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    // Reset to page 0 when filters change
    useEffect(() => {
        setCurrentPage(0);
    }, [debouncedSearch, statusFilter]);

    /**
     * Handles task creation or update.
     */
    const handleSubmit = async (taskData) => {
        setIsSubmitting(true);
        setError(null);

        try {
            if (editingTask) {
                await updateTask(editingTask.id, taskData);
                setEditingTask(null);
            } else {
                await createTask(taskData);
            }
            await fetchTasks();
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to save task. Please try again.';
            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    /**
     * Handles inline status change from the table dropdown.
     */
    const handleStatusChange = async (taskId, newStatus) => {
        setError(null);
        try {
            await updateTaskStatus(taskId, newStatus);
            await fetchTasks();
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to update status. Please try again.';
            setError(message);
        }
    };

    /**
     * Sets a task for editing in the form.
     */
    const handleEdit = (task) => {
        setEditingTask(task);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /**
     * Cancels the editing mode.
     */
    const handleCancelEdit = () => {
        setEditingTask(null);
    };

    /**
     * Deletes a task after confirmation.
     */
    const handleDelete = async (taskId) => {
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        setError(null);
        try {
            await deleteTask(taskId);
            await fetchTasks();
        } catch (err) {
            const message = err.response?.data?.message || 'Failed to delete task. Please try again.';
            setError(message);
        }
    };

    /**
     * Handles page navigation.
     */
    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    return (
        <div className="home-page">
            <TaskForm
                onSubmit={handleSubmit}
                editingTask={editingTask}
                onCancel={handleCancelEdit}
                isSubmitting={isSubmitting}
            />

            <FilterBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
            />

            {error && <ErrorMessage message={error} onRetry={fetchTasks} />}

            {loading ? (
                <Loader />
            ) : (
                <>
                    <TaskTable
                        tasks={tasks}
                        onStatusChange={handleStatusChange}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />

                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalElements={totalElements}
                        onPageChange={handlePageChange}
                    />
                </>
            )}
        </div>
    );
};

export default Home;
