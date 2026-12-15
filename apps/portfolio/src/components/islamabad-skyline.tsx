/** The Margalla Hills and Faisal Mosque, drawn in layers for the two colour themes. */
export function IslamabadSkyline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 154"
      className="mt-4 block w-full text-[#42665e] dark:text-[#9bbeb3]"
    >
      <defs>
        <radialGradient id="sky-glow">
          <stop stopColor="#ffb352" stopOpacity=".32" />
          <stop offset="1" stopColor="#ffb352" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sky-edges">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".13" stopColor="white" />
          <stop offset=".87" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="sky-frame">
          <rect width="640" height="154" fill="url(#sky-edges)" />
        </mask>
        <path id="minaret" d="M-3 0 -2-47 -3-49 -1.5-52 0-68 1.5-52 3-49 2-47 3 0Z" />
        <path id="pine" d="M0 0 -8 0 -3-7 -6-6 -2-13 -4-12 0-22 4-12 2-13 6-6 3-7 8 0Z" />
        <path id="spark" d="M0-5 1-1 5 0 1 1 0 5 -1 1 -5 0 -1-1Z" />
      </defs>
      <g mask="url(#sky-frame)">
        <ellipse cx="430" cy="82" rx="135" ry="82" fill="url(#sky-glow)" />
        <circle cx="430" cy="68" r="27" className="fill-[#f3ae4c] dark:fill-[#ffda93]" />
        <g fill="currentColor" className="hidden dark:block">
          <use href="#spark" x="126" y="47" />
          <use href="#spark" x="306" y="28" />
          <use href="#spark" x="508" y="41" />
          <path d="M343 51 389 25 345 53Z" opacity=".65" />
        </g>
        <path
          d="M284 52q7-2 10 4 2-7 10-8m-36-9q5 0 7 4 2-5 6-5m34 7q5-1 7 3 1-5 6-6"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" className="dark:hidden"
        />

        {/* Successive ridgelines recede into the light. */}
        <g fill="currentColor">
          <path opacity=".18" d="M0 64 42 71 85 60 100 63 120 58 158 75 194 77 224 71 255 79 288 72 310 74 335 66 362 78 392 81 409 77 442 83 479 67 493 68 529 54 563 64 590 51 640 64V148H0Z" />
          <path opacity=".28" d="M0 73 43 90 81 78 110 83 145 72 185 90 215 83 245 91 276 88 326 102 379 93 408 96 458 82 480 83 522 68 539 71 583 58 640 73V148H0Z" />
          <path opacity=".42" d="M0 86 50 94 88 89 112 97 134 94 196 108 260 106 285 111 344 105 370 109 411 101 439 104 471 95 508 91 545 81 572 80 613 66 640 74V148H0Z" />
        </g>

        {/* The tent roof and four needle minarets. */}
        <g className="fill-[#fdf8e8] stroke-[#42665e] dark:fill-[#ffedc6] dark:stroke-[#233835]" strokeWidth="1.5" strokeLinejoin="round">
          <use href="#minaret" transform="translate(184 128) scale(.87)" />
          <use href="#minaret" transform="translate(262 128) scale(.87)" />
          <path d="M166 122 190 110 223 78 256 110 280 122V132H166Z" />
          <path d="M190 110 223 78 204 122 166 122ZM256 110 223 78 242 122 280 122Z" className="fill-[#b0c5ba]" />
          <path d="M223 67V79M204 122H242L223 99Z" />
          <path d="M185 132V122M193 132V122M201 132V122M209 132V122M217 132V122M225 132V122M233 132V122M241 132V122M249 132V122M257 132V122" />
          <use href="#minaret" x="163" y="132" />
          <use href="#minaret" x="283" y="132" />
        </g>
        <g className="fill-[#42665e] dark:fill-[#314b46]">
          <path d="M0 117 78 111 135 128H305V118H321V112H337V125H351V114H370V120H383V106H397V122H415V113H429V102H450V118H470V106L530 99 640 93V148H0Z" />
          {[70, 94, 102, 116, 126, 142, 307, 466, 480, 492, 515, 538, 560].map((x) => (
            <use key={x} href="#pine" x={x} y={x > 450 ? 110 : 130} />
          ))}
        </g>
        <path d="M325 118h4m29 3h5m24-9h5m-5 5h5m26 2h5m12-10h3m4 0h3m-10 6h3m16 9h5" stroke="#ffcf7e" strokeWidth="3" />
        <path className="fill-[#264943] dark:fill-[#1b2c29]" d="M0 95Q60 98 134 128T334 136Q438 128 501 113T640 84V149H0Z" />
        <path className="fill-background" d="M0 119Q114 154 268 146T640 117V154H0Z" />
      </g>
    </svg>
  );
}
