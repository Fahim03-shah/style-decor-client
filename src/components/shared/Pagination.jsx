import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ page, pages, onChange }) => {
  if (!pages || pages <= 1) return null;
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1
  );

  return (
    <div className="mt-8 flex justify-center">
      <div className="join">
        <button
          className="join-item btn btn-sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          <FiChevronLeft />
        </button>
        {numbers.map((n, i) => (
          <span key={n} className="contents">
            {i > 0 && n - numbers[i - 1] > 1 && <button className="join-item btn btn-sm btn-disabled">…</button>}
            <button
              className={`join-item btn btn-sm ${n === page ? "btn-primary" : ""}`}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          </span>
        ))}
        <button
          className="join-item btn btn-sm"
          disabled={page >= pages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
