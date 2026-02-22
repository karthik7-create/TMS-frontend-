/**
 * Task status constants matching backend enum values exactly.
 */
export const TASK_STATUS = {
    TODO: 'TODO',
    IN_PROGRESS: 'IN_PROGRESS',
    DONE: 'DONE',
};

/**
 * Human-readable labels for display in the UI.
 */
export const STATUS_LABELS = {
    [TASK_STATUS.TODO]: 'To Do',
    [TASK_STATUS.IN_PROGRESS]: 'In Progress',
    [TASK_STATUS.DONE]: 'Done',
};

/**
 * List of all status options for dropdowns and filters.
 */
export const STATUS_OPTIONS = [
    { value: TASK_STATUS.TODO, label: STATUS_LABELS[TASK_STATUS.TODO] },
    { value: TASK_STATUS.IN_PROGRESS, label: STATUS_LABELS[TASK_STATUS.IN_PROGRESS] },
    { value: TASK_STATUS.DONE, label: STATUS_LABELS[TASK_STATUS.DONE] },
];
