import './Loader.css';

/**
 * Animated loading spinner displayed during async operations.
 */
const Loader = () => {
    return (
        <div className="loader-container">
            <div className="loader-spinner" />
            <p className="loader-text">Loading...</p>
        </div>
    );
};

export default Loader;
