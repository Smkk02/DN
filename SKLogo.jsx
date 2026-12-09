import { useId } from "react";
import "./SKLogo.css";

export default function SKLogo({ size = 360, className = "" }) {
  const uid = useId().replace(/:/g, "");

  const birdFacets = [
    ["298,162 438,266 458,326 336,246", "mid"],
    ["348,220 446,286 458,326 364,256", "dark"],
    ["218,196 424,296 496,418 446,438 386,336 238,256", "bright"],
    ["266,272 414,326 424,348 286,304", "mid"],
    ["306,332 434,370 444,392 324,364", "bright"],
    ["452,324 514,294 574,312 594,340 508,364 474,392", "bright"],
    ["508,364 594,340 564,376 496,418", "mid"],
    ["412,356 496,418 478,448 394,396", "bright"],
    ["574,312 628,342 588,346", "accent"],
    ["588,346 564,376 418,468 418,454 552,368", "accent"],
    ["394,396 262,504 334,488 418,412", "bright"],
    ["394,436 356,482 394,472 414,444", "mid"]
  ];

  return (
    <div
      className={`sk-logo ${className}`}
      style={{ "--logo-size": `${size}px` }}
    >
      <svg
        viewBox="0 0 800 800"
        role="img"
        aria-label="SK personal logo"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`${uid}-bright`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#dce2eb" />
            <stop offset="100%" stopColor="#9ba5b5" />
          </linearGradient>

          <linearGradient id={`${uid}-mid`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c8d0dc" />
            <stop offset="48%" stopColor="#8994a5" />
            <stop offset="100%" stopColor="#4c5666" />
          </linearGradient>

          <linearGradient id={`${uid}-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#697487" />
            <stop offset="100%" stopColor="#252d3a" />
          </linearGradient>

          <linearGradient id={`${uid}-accent`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#6d28d9" />
          </linearGradient>

          <linearGradient id={`${uid}-red`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff3b30" />
            <stop offset="45%" stopColor="#e11d2b" />
            <stop offset="100%" stopColor="#5c0910" />
          </linearGradient>

          <linearGradient id={`${uid}-red-light`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b5b" />
            <stop offset="100%" stopColor="#b91c1c" />
          </linearGradient>

          <linearGradient id={`${uid}-k`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#343943" />
            <stop offset="55%" stopColor="#111318" />
            <stop offset="100%" stopColor="#050507" />
          </linearGradient>

          <linearGradient id={`${uid}-edge`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8993a3" />
            <stop offset="100%" stopColor="#1f242d" />
          </linearGradient>

          <filter
            id={`${uid}-bird-shadow`}
            x="-35%"
            y="-35%"
            width="170%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur" />
            <feOffset in="blur" dx="0" dy="10" result="offset" />
            <feComponentTransfer in="offset" result="shadow">
              <feFuncA type="linear" slope=".75" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="shadow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter
            id={`${uid}-bird-glow`}
            x="-40%"
            y="-40%"
            width="180%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="3" result="soft" />
            <feColorMatrix
              in="soft"
              type="matrix"
              values="
                0 0 0 0 0.20
                0 0 0 0 0.48
                0 0 0 0 0.95
                0 0 0 .30 0"
              result="colored"
            />
            <feMerge>
              <feMergeNode in="colored" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath id={`${uid}-bird-clip`}>
            <g>
              {birdFacets.map(([points], index) => (
                <polygon key={index} points={points} />
              ))}
            </g>
          </clipPath>
        </defs>

        <g
          className="sk-logo__bird-depth"
          transform="translate(0 10)"
          opacity=".98"
        >
          {birdFacets.map(([points], index) => (
            <polygon
              key={index}
              points={points}
              fill="#18202d"
              stroke="#080d16"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          ))}
        </g>

        <g
          className="sk-logo__bird"
          filter={`url(#${uid}-bird-shadow)`}
        >
          <g className="sk-logo__bird-facets">
            {birdFacets.map(([points, gradient], index) => (
              <polygon
                key={index}
                points={points}
                fill={`url(#${uid}-${gradient})`}
                stroke="#e8efff"
                strokeOpacity=".15"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            ))}
          </g>

          <g
            className="sk-logo__bird-reflection"
            clipPath={`url(#${uid}-bird-clip)`}
          >
            <path
              d="M170 180 L420 285 L520 410"
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".19"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M220 245 L420 340 L475 430"
              fill="none"
              stroke="#a9caff"
              strokeOpacity=".13"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <path
              d="M570 310 L625 342"
              fill="none"
              stroke="#b8f5ff"
              strokeOpacity=".32"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g className="sk-logo__letter-s">
          <polygon
            points="306,532 394,532 372,554 322,554 304,572 272,572"
            fill={`url(#${uid}-red-light)`}
          />
          <polygon
            points="272,572 304,572 304,588 372,588 392,608 392,632 362,612 272,612"
            fill={`url(#${uid}-red)`}
          />
          <polygon
            points="362,612 392,608 392,632 366,658 270,658 294,634 356,634"
            fill={`url(#${uid}-red)`}
          />
          <polygon
            points="356,634 392,608 392,632 366,658"
            fill="#ff4d3d"
            opacity=".75"
          />
        </g>

        <g className="sk-logo__letter-k">
          <polygon
            points="406,532 442,532 442,602 406,638"
            fill={`url(#${uid}-k)`}
          />
          <polygon
            points="508,532 552,532 442,638 442,596"
            fill={`url(#${uid}-k)`}
          />
          <polygon
            points="508,532 552,532 478,604 464,590"
            fill={`url(#${uid}-edge)`}
            opacity=".65"
          />
          <polygon
            points="478,596 552,658 506,658 462,614"
            fill={`url(#${uid}-k)`}
          />
          <polygon
            points="478,596 552,658 526,658 472,610"
            fill={`url(#${uid}-edge)`}
            opacity=".55"
          />
        </g>
      </svg>
    </div>
  );
}