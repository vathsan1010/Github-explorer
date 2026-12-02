import { memo } from "react";

type pagination = {
  page: number;
  totalPages: number;
  onNext: () => void;
  onPrevious: () => void;
};

function Pagination({ page, totalPages, onNext, onPrevious }: pagination) {
  return (
    <div className="pagination">
      <button onClick={onPrevious} disabled={page === 1}>
        Previous
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button onClick={onNext} disabled={page >= totalPages}>
        Next
      </button>
    </div>
  );
}

export default memo(Pagination);
