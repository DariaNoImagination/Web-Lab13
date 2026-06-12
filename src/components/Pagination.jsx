import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 3;
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < totalPages;

  return (
    <div className="pagination-steps">
      <span className="step-links">
        {hasPrevious && (
          <>
            <a href="#" onClick={() => onPageChange(1)}>&laquo; Первая</a>
            <a href="#" onClick={() => onPageChange(currentPage - 1)}>Назад</a>
          </>
        )}

        <span className="current">
          Страница {currentPage} из {totalPages}
        </span>

        <span className="page-numbers">
          {getPageNumbers().map(page => (
            page === currentPage ? (
              <strong key={page} className="current-page">{page}</strong>
            ) : (
              <a key={page} href="#" onClick={() => onPageChange(page)}>{page}</a>
            )
          ))}
        </span>

        {hasNext && (
          <>
            <a href="#" onClick={() => onPageChange(currentPage + 1)}>Вперед</a>
            <a href="#" onClick={() => onPageChange(totalPages)}>Последняя &raquo;</a>
          </>
        )}
      </span>
    </div>
  );
}

export default Pagination;