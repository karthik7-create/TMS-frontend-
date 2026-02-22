import { useState, useEffect } from 'react';
import { TASK_STATUS, STATUS_OPTIONS } from '../constants/taskStatus';
import './TaskForm.css';

/**
 * Controlled form for creating and editing tasks.
 * Features a collapsible design with a two-column layout.
 */
const TaskForm = ({ onSubmit, editingTask, onCancel, isSubmitting }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState(TASK_STATUS.TODO);
    const [errors, setErrors] = useState({});
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title || '');
            setDescription(editingTask.description || '');
            setStatus(editingTask.status || TASK_STATUS.TODO);
            setErrors({});
            setIsExpanded(true);
        }
    }, [editingTask]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = 'Title is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            status,
        };

        onSubmit(taskData);
        resetForm();
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setStatus(TASK_STATUS.TODO);
        setErrors({});
        if (!editingTask) setIsExpanded(false);
    };

    const handleCancel = () => {
        resetForm();
        setIsExpanded(false);
        onCancel();
    };

    const isEditing = Boolean(editingTask);

    return (
        <div className={`tf-wrapper ${isExpanded || isEditing ? 'tf-expanded' : ''}`}>
            {/* Collapsed state — just a button to open */}
            {!isExpanded && !isEditing && (
                <button
                    className="tf-trigger"
                    onClick={() => setIsExpanded(true)}
                    type="button"
                >
                    <span className="tf-trigger-icon">+</span>
                    <span>Add a new task...</span>
                </button>
            )}

            {/* Expanded form */}
            {(isExpanded || isEditing) && (
                <form className="tf-form" onSubmit={handleSubmit}>
                    <div className="tf-header">
                        <div className={`tf-badge ${isEditing ? 'tf-badge--edit' : 'tf-badge--new'}`}>
                            {isEditing ? '✏️' : '✨'}
                        </div>
                        <div>
                            <h3 className="tf-title">{isEditing ? 'Edit Task' : 'Create New Task'}</h3>
                            <p className="tf-subtitle">
                                {isEditing ? 'Update the details below' : 'Fill in the details to add a task'}
                            </p>
                        </div>
                        {!isEditing && (
                            <button
                                type="button"
                                className="tf-close"
                                onClick={() => { resetForm(); setIsExpanded(false); }}
                                aria-label="Close form"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    <div className="tf-body">
                        <div className="tf-row">
                            <div className="tf-field tf-field--grow">
                                <label className="tf-label" htmlFor="task-title">
                                    Title <span className="tf-required">*</span>
                                </label>
                                <input
                                    id="task-title"
                                    type="text"
                                    className={`tf-input ${errors.title ? 'tf-input--error' : ''}`}
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="What needs to be done?"
                                    maxLength={255}
                                    autoFocus
                                />
                                {errors.title && <span className="tf-error">{errors.title}</span>}
                            </div>

                            <div className="tf-field tf-field--status">
                                <label className="tf-label" htmlFor="task-status">Status</label>
                                <select
                                    id="task-status"
                                    className="tf-select"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    {STATUS_OPTIONS.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="tf-field">
                            <label className="tf-label" htmlFor="task-description">
                                Description <span className="tf-optional">(optional)</span>
                            </label>
                            <textarea
                                id="task-description"
                                className="tf-textarea"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Add more details about this task..."
                                rows={3}
                            />
                        </div>
                    </div>

                    <div className="tf-footer">
                        <div className="tf-actions">
                            <button
                                type="submit"
                                className="tf-btn tf-btn--primary"
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? (isEditing ? 'Updating...' : 'Creating...')
                                    : (isEditing ? '💾 Update Task' : '🚀 Create Task')}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    className="tf-btn tf-btn--cancel"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                        {!isEditing && (
                            <span className="tf-hint">Press Enter to submit</span>
                        )}
                    </div>
                </form>
            )}
        </div>
    );
};

export default TaskForm;
