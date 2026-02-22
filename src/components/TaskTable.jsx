import StatusDropdown from './StatusDropdown';
import { STATUS_LABELS } from '../constants/taskStatus';
import './TaskTable.css';

/**
 * Displays a table of tasks with status update, edit, and delete actions.
 * @param {Object} props
 * @param {Array} props.tasks - Array of task objects
 * @param {Function} props.onStatusChange - Callback when status changes (id, newStatus)
 * @param {Function} props.onEdit - Callback when edit button is clicked (task)
 * @param {Function} props.onDelete - Callback when delete button is clicked (id)
 */
const TaskTable = ({ tasks, onStatusChange, onEdit, onDelete }) => {
    if (!tasks || tasks.length === 0) {
        return (
            <div className="task-table-empty">
                <span className="empty-icon">📋</span>
                <p>No tasks found. Create one to get started!</p>
            </div>
        );
    }

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleStatusUpdate = (taskId, newStatus) => {
        onStatusChange(taskId, newStatus);
    };

    return (
        <div className="task-table-wrapper">
            <table className="task-table">
                <thead>
                    <tr>
                        <th className="th-id">#</th>
                        <th className="th-title">Title</th>
                        <th className="th-desc">Description</th>
                        <th className="th-status">Status</th>
                        <th className="th-user">User</th>
                        <th className="th-date">Created</th>
                        <th className="th-actions">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task) => (
                        <tr key={task.id} className="task-row">
                            <td className="td-id">{task.id}</td>
                            <td className="td-title">{task.title}</td>
                            <td className="td-desc">
                                {task.description
                                    ? task.description.length > 80
                                        ? `${task.description.substring(0, 80)}...`
                                        : task.description
                                    : '—'}
                            </td>
                            <td className="td-status">
                                <StatusDropdown
                                    value={task.status}
                                    onChange={(newStatus) => handleStatusUpdate(task.id, newStatus)}
                                />
                            </td>
                            <td className="td-user">{task.userName || '—'}</td>
                            <td className="td-date">{formatDate(task.createdAt)}</td>
                            <td className="td-actions">
                                <button
                                    className="action-btn edit-btn"
                                    onClick={() => onEdit(task)}
                                    type="button"
                                    title="Edit task"
                                >
                                    ✏️
                                </button>
                                <button
                                    className="action-btn delete-btn"
                                    onClick={() => onDelete(task.id)}
                                    type="button"
                                    title="Delete task"
                                >
                                    🗑️
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TaskTable;
