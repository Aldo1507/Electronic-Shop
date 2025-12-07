export default function Table({ headings, children }) {
  return (
    <table className="w-full mb-4 border-collapse bg-white rounded-[10px] overflow-hidden shadow-[0px_3px_8px_rgba(0,0,0,0.24)]">
      <thead className="h-[50px] bg-[#3b38f8] text-white uppercase px-5">
        <tr className="h-[50px] text-center">
          {headings.map((item, index) => (
            <th
              className="h-[50px] bg-[#3b38f8] text-white uppercase px-5"
              key={index}
            >
              {item}
            </th>
          ))}
        </tr>
      </thead>
      {children}
    </table>
  );
}
