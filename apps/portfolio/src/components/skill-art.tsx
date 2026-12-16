import { useId } from "react";
import type { SkillGroup } from "@/data/profile";

// Small illustrations for the four areas. Each instance needs its own paint IDs.
export function SkillArt({ art }: Pick<SkillGroup, "art">) {
  const id = useId();
  const paint = (name: string) => `url(#${id}-${name})`;

  return (
    <svg aria-hidden viewBox="0 0 72 72" className="size-full overflow-visible drop-shadow-[0_3px_3px_#0001]">
      {art === "devices" && (
        <g transform="rotate(-8 36 36)">
          <defs>
            <linearGradient id={`${id}-window`} x2=".35" y2="1">
              <stop stopColor="#8ecbff" />
              <stop offset="1" stopColor="#3464e5" />
            </linearGradient>
          </defs>
          <rect x="4" y="11" width="57" height="45" rx="7" fill="#2346a6" />
          <rect x="4" y="9" width="57" height="45" rx="7" fill={paint("window")} />
          <path d="M12 9.5H53" stroke="#fff" strokeOpacity=".6" />
          {[11, 16, 21].map((x) => <circle key={x} cx={x} cy="15" r="1.5" fill="#f5fbff" />)}
          <rect x="8" y="21" width="49" height="29" rx="3" fill="#f1f7ff" />
          <path d="M23 29l-7 6 7 6m10-12 7 6-7 6m-3-14-4 16" stroke="#447bf1" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <g transform="rotate(18 53 46)">
            <rect x="43" y="25" width="24" height="41" rx="5" fill="#132861" />
            <rect x="45.5" y="27.5" width="19" height="36" rx="3" fill={paint("window")} />
            <path d="M51 28h8m-7 32h6" strokeLinecap="round" stroke="#15275d" strokeWidth="2" />
            <path d="M47 53l6-10 4 6 6-10v18H47z" fill="#fff" opacity=".45" />
          </g>
        </g>
      )}
      {art === "database" && (
        <g>
          <defs>
            <linearGradient id={`${id}-edge`}>
              <stop stopColor="#168c80" /><stop offset=".45" stopColor="#30c1a1" />
              <stop offset=".58" stopColor="#0e8279" /><stop offset="1" stopColor="#09565e" />
            </linearGradient>
            <linearGradient id={`${id}-top`} x2=".8" y2="1">
              <stop stopColor="#c8ffef" /><stop offset="1" stopColor="#46d7bb" />
            </linearGradient>
          </defs>
          {[32, 18, 4].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path fill={paint("edge")} d="M6 15h60v7q0 3-4 5L40 37q-4 2-8 0L10 27q-4-2-4-5z" />
              <path fill={paint("top")} stroke="#abf7dd" strokeWidth=".8" d="M9 13 32 2q4-2 8 0l23 11q6 3 0 6L40 30q-4 2-8 0L9 19q-6-3 0-6Z" />
              <path d="m15 25 9 4.2" stroke="#b8ffea" strokeLinecap="round" strokeWidth="1.8" />
              <circle cx="57" cy="24" r="1.4" fill="#ebffaf" />
            </g>
          ))}
        </g>
      )}
      {art === "package" && (
        <g strokeLinejoin="round">
          <defs>
            <linearGradient id={`${id}-box`} x2=".15" y2="1">
              <stop stopColor="#ffbc6f" /><stop offset="1" stopColor="#ee7635" />
            </linearGradient>
          </defs>
          <path d="M7 18 36 4l29 14-29 15z" fill="#ffdb91" />
          <path d="M7 18v34l29 16V33z" fill={paint("box")} />
          <path d="M36 33v35l29-16V18z" fill="#be5529" />
          <path d="M17 13 26 9l29 14v12l-9 4V28z" fill="#fff2ce" />
          <path d="m7 18 29 15 29-15M36 33v34" fill="none" stroke="#fff" strokeOpacity=".45" />
          <g transform="matrix(1 .52 0 1 13 36)">
            <rect width="16" height="12" rx="1.4" fill="#fff7e9" />
            <path d="M3 3h9M3 6h5M3 9h7" stroke="#9b5130" strokeWidth="1.6" />
          </g>
        </g>
      )}
      {art === "stars" && (
        <g transform="rotate(9 36 36)">
          <defs>
            <linearGradient id={`${id}-star`} x2=".35" y2="1">
              <stop stopColor="#dbbdff" /><stop offset=".5" stopColor="#ae88ff" />
              <stop offset="1" stopColor="#7843ec" />
            </linearGradient>
          </defs>
          <path d="M31 7Q36 34 60 39 36 44 31 69 26 44 2 39 26 34 31 7" fill="#6439bb" />
          <path d="M30 3Q35 30 59 35 35 40 30 65 25 40 1 35 25 30 30 3" fill={paint("star")} />
          <path d="M30 3V35H1Q25 30 30 3" fill="#eadbff" />
          <path d="M30 65V35h29Q35 40 30 65" fill="#6942d2" opacity=".65" />
          <path d="M55 1q2 12 14 14-12 2-14 14-2-12-14-14Q53 13 55 1" fill="#b585f9" />
          <path d="M56 48q1 8 10 10-9 1-10 10-2-9-10-10 8-2 10-10" fill="#efb541" />
        </g>
      )}
    </svg>
  );
}
