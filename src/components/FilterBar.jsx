import { STATUS_OPTIONS } from '../constants/taskStatus';
import './FilterBar.css';

/**
 * Combined search and status filter bar.
 * @param {Object} props
 * @param {string} props.searchTerm - Current search input value
 * @param {Function} props.onSearchChange - Callback when search input changes
 * @param {string} props.statusFilter - Current status filter value ('' for all)
 * @param {Function} props.onStatusFilterChange - Callback when status filter changes
 */
const FilterBar = ({ searchTerm, onSearchChange, statusFilter, onStatusFilterChange }) => {
    const handleSearchChange = (e) => {
        onSearchChange(e.target.value);
    };

    const handleFilterChange = (e) => {
        onStatusFilterChange(e.target.value);
    };

    return (
        <div className="filter-bar">
            <div className="filter-bar-search">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search tasks by title..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                />
                {searchTerm && (
                    <button
                        className="search-clear-btn"
                        onClick={() => onSearchChange('')}
                        type="button"
                        aria-label="Clear search"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="filter-bar-status">
                <select
                    className="status-filter-select"
                    value={statusFilter}
                    onChange={handleFilterChange}
                >
                    <option value="">All Statuses</option>
                    {STATUS_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default FilterBar;
