export default function SearchBar() {
  return (
    <div className="flex items-center justify-between bg-white rounded-lg mx-[5%] px-5 py-2">
      <div className="flex gap-2 items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1.5em"
          height="1.5em"
          viewBox="0 0 24 24"
        >
          <title>magnifier-linear</title>
          <g
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-width="1.5"
          >
            <circle cx="11.5" cy="11.5" r="9.5" />
            <path d="M18.2168 18.2178L21.9994 22.0004" />
          </g>
        </svg>
        <span className="text-sm text-gray-400">health packages</span>
      </div>
      <div className="bg-gray-200 rounded-lg px-3 py-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="2em"
          height="2em"
          viewBox="0 0 24 24"
        >
          <title>options-thin</title>
          <g fill="none" stroke="currentColor">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 8h9m4 0h3m-9 8h9M4 16h3"
            />
            <circle cx="9" cy="16" r="2" />
            <circle cx="15" cy="8" r="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}
