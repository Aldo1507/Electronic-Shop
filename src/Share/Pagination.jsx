export default function Pagination({
  handleClick,
  totalProducts,
  postPerPage,
  currentPage,
  totalPages,
}) {
  let pages = [];

  for (let i = 1; i <= Math.ceil(totalProducts / postPerPage); i++) {
    pages.push(i);
  }

  return (
    <>
      {pages.length > 1 && (
        <ul className="flex items-center justify-center flex-wrap gap-2.5 m-4 list-none">
          <button
            className="cursor-pointer disabled:text-gray-400"
            onClick={() => handleClick(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>
          {pages.map((p, i) => (
            <li key={i}>
              <button
                className={
                  currentPage === p
                    ? "w-10 h-10 font-medium border-2 border-[#e5e5e5] rounded-[10px] cursor-pointer bg-[#3b38f8] text-white"
                    : "w-10 h-10 font-medium border-2 border-[#e5e5e5] bg-transparent rounded-[10px] cursor-pointer"
                }
                onClick={() => handleClick(p)}
              >
                {p}
              </button>
            </li>
          ))}
          <button
            className="cursor-pointer disabled:text-gray-400"
            onClick={() => handleClick(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </ul>
      )}
    </>
  );
}
