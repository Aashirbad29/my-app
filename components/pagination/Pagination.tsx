import { PaginationProps } from "@/interface";




// interface Props {
//   current: number;
//   total: number;
//   onChange: (page: number) => void;
// }

export default function Pagination({ current, total, onChange }: PaginationProps) {
  const pages: (number | "...")[] = [];

  for (let i = 1; i <= total; i++) {
    if (
      i === 1 ||
      i === total ||
      Math.abs(i - current) <= 1
    ) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return (
    <div className="w-full flex justify-center mt-8 px-2">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          disabled={current === 1}
          onClick={() => onChange(current - 1)}
          className="px-3 py-1 rounded border text-sm cursor-pointer disabled:opacity-40 disabled"
        >
          Prev
        </button>

        {pages.map((prev, index) =>
          prev === "..." ? (
            <span key={index} className="px-2 text-sm text-gray-500">
              ...
            </span>
          ) : (
            <button
              key={index}
              onClick={() => onChange(prev)}
              className={`px-3 py-1 rounded border text-sm transition cursor-pointer
                ${
                  prev === current
                    ? "font-semibold underline bg-gray-100"
                    : "hover:bg-gray-100"
                }`}
            >
              {prev}
            </button>
          )
        )}

        <button
          disabled={current === total}
          onClick={() => onChange(current + 1)}
          className="px-3 py-1 rounded border text-sm cursor-pointer disabled:opacity-40 disabled"
        >
          Next
        </button>
      </div>
    </div>
  );
}
