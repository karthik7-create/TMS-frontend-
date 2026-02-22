import './Pagination.css';

/**
 * Pagination controls for navigating task pages.
 * @param {Object} props
 * @param {number} props.currentPage - Current page number (0-indexed)
 * @param {number} props.totalPages - Total number of pages
 * @param {number} props.totalElements - Total number of items
 * @param {Function} props.onPageChange - Callback when page changes
 */
const Pagination = ({ currentPage, totalPages, totalElements, onPageChange }) => {
    if (totalPages <= 1) return null;

    const handlePrevious = () => {
        if (currentPage > 0) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages - 1) {
            onPageChange(currentPage + 1);
        }
    };

    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;
        let startPage = Math.max(0, currentPage - Math.floor(maxVisible / 2));
        let endPage = Math.min(totalPages - 1, startPage + maxVisible - 1);

        if (endPage - startPage < maxVisible - 1) {
            startPage = Math.max(0, endPage - maxVisible + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <div className="pagination-container">
            <span className="pagination-info">
                Total: <strong>{totalElements}</strong> tasks
            </span>

            <div className="pagination-controls">
                <button
                    className="pagination-btn"
                    onClick={handlePrevious}
                    disabled={currentPage === 0}
                    type="button"
                >
                    ← Prev
                </button>

                {getPageNumbers().map((pageNum) => (
                    <button
                        key={pageNum}
                        className={`pagination-btn pagination-page-btn ${pageNum === currentPage ? 'active' : ''
                            }`}
                        onClick={() => onPageChange(pageNum)}
                        type="button"
                    >
                        {pageNum + 1}
                    </button>
                ))}

                <button
                    className="pagination-btn"
                    onClick={handleNext}
                    disabled={currentPage >= totalPages - 1}
                    type="button"
                >
                    Next →
                </button>
            </div>
        </div>
    );
};

export default Pagination;
