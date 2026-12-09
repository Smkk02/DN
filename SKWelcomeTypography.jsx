
import { useLayoutEffect, useRef, useId } from "react";
import "./SKWelcomeTypography.css";

export default function SKWelcomeTypography() {
  const graphicRef = useRef(null);
  const id = useId().replace(/:/g, "");
  const titleId = `welcome-title-${id}`;
  const clipId = `welcome-clip-${id}`;

  const gradient = (name) => `${name}-${id}`;

  useLayoutEffect(() => {
    const root = graphicRef.current;
    if (!root) return;

    const gsap = window.gsap;
    const groups = Array.from(
      root.querySelectorAll(".sk-welcome-letter")
    );
    const facets = Array.from(
      root.querySelectorAll(".sk-welcome-facet")
    );
    const sweep = root.querySelector(".sk-welcome-sweep");
    const sweepCool = root.querySelector(".sk-welcome-sweep-cool");

    if (!gsap || !facets.length) {
      facets.forEach((facet) => {
        facet.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) {
        gsap.set(facets, {
          opacity: 1,
          y: 0,
          clearProps: "transform"
        });
        return;
      }

      gsap.set(facets, {
        opacity: 0,
        y: 9,
        transformOrigin: "50% 50%"
      });

      gsap.set([sweep, sweepCool], {
        opacity: 0,
        x: -420
      });

      const timeline = gsap.timeline({
        delay: 2.75,
        defaults: {
          ease: "power2.out"
        }
      });

      groups.forEach((group, index) => {
        const pieces = Array.from(
          group.querySelectorAll(".sk-welcome-facet")
        );

        timeline.to(
          pieces,
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.025,
            ease: "power2.out"
          },
          index * 0.16
        );
      });

      const underline = root.querySelectorAll(
        ".sk-welcome-underline .sk-welcome-facet"
      );

      timeline.to(
        underline,
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.055,
          ease: "power2.out"
        },
        1.28
      );

      timeline
        .to(
          sweep,
          {
            x: 1380,
            opacity: 0.72,
            duration: 1.35,
            ease: "power2.inOut"
          },
          2.05
        )
        .to(
          sweep,
          {
            opacity: 0,
            duration: 0.35,
            ease: "power1.out"
          },
          3.05
        )
        .to(
          sweepCool,
          {
            x: 1320,
            opacity: 0.42,
            duration: 1.15,
            ease: "power2.inOut"
          },
          2.28
        )
        .to(
          sweepCool,
          {
            opacity: 0,
            duration: 0.3
          },
          3.15
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div className="sk-welcome-graphic" ref={graphicRef}>
      <svg
        className="sk-welcome-svg"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="80 210 1040 220"
        role="img"
        aria-label="Добро пожаловать"
      >
        <defs>
          <radialGradient
            id={gradient("bgMain")}
            cx="50%"
            cy="50%"
            r="65%"
          >
            <stop offset="0%" stopColor="#151926" />
            <stop offset="52%" stopColor="#07080d" />
            <stop offset="100%" stopColor="#010103" />
          </radialGradient>

          <radialGradient
            id={gradient("crimsonAmbient")}
            cx="30%"
            cy="52%"
            r="36%"
          >
            <stop offset="0%" stopColor="#ff1a2d" stopOpacity="0.26" />
            <stop offset="55%" stopColor="#990412" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id={gradient("cyanAmbient")}
            cx="72%"
            cy="48%"
            r="34%"
          >
            <stop offset="0%" stopColor="#00e1ff" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#2b3cff" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient
            id={gradient("redTop")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ff858f" />
            <stop offset="28%" stopColor="#ff1e32" />
            <stop offset="72%" stopColor="#b80615" />
            <stop offset="100%" stopColor="#590108" />
          </linearGradient>

          <linearGradient
            id={gradient("redHighlight")}
            x1="0%"
            y1="100%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#8a040f" />
            <stop offset="48%" stopColor="#f2182b" />
            <stop offset="100%" stopColor="#ff9aa2" />
          </linearGradient>

          <linearGradient
            id={gradient("redShadow")}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#7a030c" />
            <stop offset="55%" stopColor="#3b0106" />
            <stop offset="100%" stopColor="#170002" />
          </linearGradient>

          <linearGradient
            id={gradient("redBevel")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ffb3b9" />
            <stop offset="50%" stopColor="#ff2a3c" />
            <stop offset="100%" stopColor="#9c0512" />
          </linearGradient>

          <linearGradient
            id={gradient("chromeBright")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f5f8fc" />
            <stop offset="35%" stopColor="#9aa5b8" />
            <stop offset="75%" stopColor="#3d4452" />
            <stop offset="100%" stopColor="#181c24" />
          </linearGradient>

          <linearGradient
            id={gradient("graphiteMid")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#5b6475" />
            <stop offset="45%" stopColor="#282d38" />
            <stop offset="100%" stopColor="#0f1218" />
          </linearGradient>

          <linearGradient
            id={gradient("graphiteDeep")}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#222731" />
            <stop offset="60%" stopColor="#0e1117" />
            <stop offset="100%" stopColor="#050609" />
          </linearGradient>

          <linearGradient
            id={gradient("cyanAccent")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#a8faff" />
            <stop offset="45%" stopColor="#00c8ff" />
            <stop offset="100%" stopColor="#264dff" />
          </linearGradient>

          <linearGradient
            id={gradient("specular")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.04" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="58%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <linearGradient
            id={gradient("coolSpecular")}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#00c8ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#9ceeff" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#544bff" stopOpacity="0" />
          </linearGradient>

          <filter
            id={gradient("letterShadow")}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feDropShadow
              dx="0"
              dy="14"
              stdDeviation="14"
              floodColor="#000000"
              floodOpacity="0.85"
            />
          </filter>

          <filter
            id={gradient("neonGlow")}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <clipPath
            id={clipId}
            clipPathUnits="userSpaceOnUse"
          >
            <use href={`#${titleId}`} />
          </clipPath>
        </defs>

        <g
          id={titleId}
          transform="translate(115, 225)"
          filter={`url(#${gradient("letterShadow")})`}
        >
          <g className="sk-welcome-letter" transform="translate(0, 0)">
            <polygon className="sk-welcome-facet" points="0,0 38,0 62,152 34,152" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="38,0 52,0 72,152 62,152" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="0,0 10,0 42,152 34,152" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="78,0 108,0 68,152 48,152" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="78,0 108,0 126,92 98,92" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="108,0 120,0 136,92 126,92" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="118,0 148,0 112,152 86,152" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="148,0 182,0 134,152 102,152" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="172,0 182,0 142,152 134,152" fill={`url(#${gradient("redBevel")})`} />
            <line className="sk-welcome-facet" x1="19" y1="0" x2="48" y2="152" stroke="#ffd6da" strokeOpacity="0.55" strokeWidth="1.2" />
            <line className="sk-welcome-facet" x1="165" y1="0" x2="118" y2="152" stroke="#ffd6da" strokeOpacity="0.55" strokeWidth="1.2" />
          </g>

          <g className="sk-welcome-letter" transform="translate(202, 0)">
            <polygon className="sk-welcome-facet" points="0,0 116,0 98,30 28,30" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="0,0 116,0 106,10 10,10" fill="#ffffff" fillOpacity="0.35" />
            <polygon className="sk-welcome-facet" points="0,0 28,30 28,122 0,152" fill={`url(#${gradient("graphiteMid")})`} />
            <polygon className="sk-welcome-facet" points="28,30 42,30 42,122 28,122" fill={`url(#${gradient("graphiteDeep")})`} />
            <polygon className="sk-welcome-facet" points="28,58 96,58 82,88 28,88" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="28,58 96,58 90,66 28,66" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="0,152 28,122 104,122 120,152" fill={`url(#${gradient("graphiteMid")})`} />
            <polygon className="sk-welcome-facet" points="28,122 104,122 92,134 20,134" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="0,152 28,122 120,152 16,152" fill={`url(#${gradient("graphiteDeep")})`} />
          </g>

          <g className="sk-welcome-letter" transform="translate(342, 0)">
            <polygon className="sk-welcome-facet" points="0,0 34,0 34,118 0,152" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="0,0 10,0 10,142 0,152" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="34,0 46,0 46,118 34,118" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="0,152 34,118 118,118 100,152" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="34,118 118,118 108,130 24,130" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="0,152 34,118 100,152 12,152" fill={`url(#${gradient("redShadow")})`} />
          </g>

          <g className="sk-welcome-letter" transform="translate(476, 0)">
            <polygon className="sk-welcome-facet" points="22,0 122,0 102,30 34,30" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="22,0 34,30 34,118 0,152" fill={`url(#${gradient("graphiteMid")})`} />
            <polygon className="sk-welcome-facet" points="22,0 34,30 46,36 32,8" fill={`url(#${gradient("cyanAccent")})`} filter={`url(#${gradient("neonGlow")})`} />
            <polygon className="sk-welcome-facet" points="0,152 34,118 102,118 122,152" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="0,152 34,118 122,152 18,152" fill={`url(#${gradient("graphiteDeep")})`} />
            <polygon className="sk-welcome-facet" points="34,30 46,36 46,112 34,118" fill={`url(#${gradient("graphiteDeep")})`} />
          </g>

          <g className="sk-welcome-letter" transform="translate(616, 0)">
            <polygon className="sk-welcome-facet" points="22,0 106,0 88,30 38,30" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="106,0 128,0 128,152 96,118" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="128,0 108,30 96,118 128,152" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="22,0 38,30 38,118 0,152" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="0,152 38,118 96,118 112,152" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="38,30 96,30 88,42 46,42" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="46,42 88,42 88,106 46,106" fill="#07080d" />
            <polygon className="sk-welcome-facet" points="46,42 88,42 88,50 46,50" fill={`url(#${gradient("redShadow")})`} />
          </g>

          <g className="sk-welcome-letter" transform="translate(762, 0)">
            <polygon className="sk-welcome-facet" points="0,0 34,0 34,152 0,152" fill={`url(#${gradient("graphiteMid")})`} />
            <polygon className="sk-welcome-facet" points="0,0 10,0 10,152 0,152" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="34,0 72,72 46,82" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="110,0 72,72 98,82" fill={`url(#${gradient("graphiteMid")})`} />
            <polygon className="sk-welcome-facet" points="66,62 78,62 72,88" fill={`url(#${gradient("cyanAccent")})`} filter={`url(#${gradient("neonGlow")})`} />
            <polygon className="sk-welcome-facet" points="110,0 144,0 144,152 110,152" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="110,0 144,152 110,152" fill={`url(#${gradient("graphiteDeep")})`} />
          </g>

          <g className="sk-welcome-letter" transform="translate(924, 0)">
            <polygon className="sk-welcome-facet" points="0,0 116,0 98,30 28,30" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="0,0 116,0 106,10 10,10" fill={`url(#${gradient("redBevel")})`} />
            <polygon className="sk-welcome-facet" points="0,0 28,30 28,122 0,152" fill={`url(#${gradient("redHighlight")})`} />
            <polygon className="sk-welcome-facet" points="28,30 42,30 42,122 28,122" fill={`url(#${gradient("redShadow")})`} />
            <polygon className="sk-welcome-facet" points="28,58 96,58 82,88 28,88" fill={`url(#${gradient("chromeBright")})`} />
            <polygon className="sk-welcome-facet" points="0,152 28,122 104,122 120,152" fill={`url(#${gradient("redTop")})`} />
            <polygon className="sk-welcome-facet" points="0,152 28,122 120,152 16,152" fill={`url(#${gradient("redShadow")})`} />
          </g>
        </g>

        <g
          className="sk-welcome-underline"
          transform="translate(115, 412)"
        >
          <polygon className="sk-welcome-facet" points="0,0 310,0 298,5 12,5" fill={`url(#${gradient("redTop")})`} />
          <polygon className="sk-welcome-facet" points="326,0 440,0 434,5 332,5" fill={`url(#${gradient("chromeBright")})`} />
          <polygon className="sk-welcome-facet" points="456,0 514,0 510,5 460,5" fill={`url(#${gradient("cyanAccent")})`} filter={`url(#${gradient("neonGlow")})`} />
          <polygon className="sk-welcome-facet" points="530,0 644,0 638,5 536,5" fill={`url(#${gradient("chromeBright")})`} />
          <polygon className="sk-welcome-facet" points="660,0 970,0 958,5 672,5" fill={`url(#${gradient("redHighlight")})`} />
        </g>

        <g clipPath={`url(#${clipId})`} pointerEvents="none">
          <rect
            className="sk-welcome-sweep"
            x="0"
            y="210"
            width="1200"
            height="220"
            fill={`url(#${gradient("specular")})`}
            opacity="0"
          />
          <rect
            className="sk-welcome-sweep-cool"
            x="0"
            y="210"
            width="1200"
            height="220"
            fill={`url(#${gradient("coolSpecular")})`}
            opacity="0"
          />
        </g>
      </svg>
    </div>
  );
}
