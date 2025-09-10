import React from "react";

interface PaginationProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  count: number;
  limit: number;
}

const Pagination = ({ setPage, page, count, limit }: PaginationProps) => {
  const totalPages = Math.ceil(count / limit);

  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(0, page - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages - 1, start + maxVisible - 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center mt-4 gap-5 md:flex-row flex-col-reverse">
      <button
        className="px-4 py-2 bg-pink-200 rounded-lg disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
        onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
        disabled={page === 0}
      >
        Previous
      </button>

      <div className="flex gap-2">
        {getPageNumbers().map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`px-3 py-1 rounded-lg cursor-pointer ${
              p === page
                ? "bg-pink-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {p + 1}
          </button>
        ))}
      </div>

      <button
        className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={() => setPage((prev) => prev + 1)}
        disabled={page + 1 >= totalPages}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
