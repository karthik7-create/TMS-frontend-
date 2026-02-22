import { STATUS_OPTIONS } from '../constants/taskStatus';
import './StatusDropdown.css';

/**
 * Dropdown for selecting or updating a task's status.
 * @param {Object} props
 * @param {string} props.value - Current status value
 * @param {Function} props.onChange - Callback when status changes
 * @param {boolean} [props.disabled] - Whether the dropdown is disabled
 */
const StatusDropdown = ({ value, onChange, disabled = false }) => {
    const handleChange = (e) => {
        onChange(e.target.value);
    };

    return (
        <select
            className={`status-dropdown status-${value.toLowerCase().replace('_', '-')}`}
            value={value}
            onChange={handleChange}
            disabled={disabled}
        >
            {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default StatusDropdown;
