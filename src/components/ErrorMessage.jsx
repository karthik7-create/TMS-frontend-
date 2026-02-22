import './ErrorMessage.css';

/**
 * Displays an error message with an optional retry action.
 * @param {Object} props
 * @param {string} props.message - The error message to display
 * @param {Function} [props.onRetry] - Optional retry callback
 */
const ErrorMessage = ({ message, onRetry }) => {
    return (
        <div className="error-container">
            <div className="error-icon">⚠️</div>
            <p className="error-text">{message}</p>
            {onRetry && (
                <button className="error-retry-btn" onClick={onRetry} type="button">
                    Try Again
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;
