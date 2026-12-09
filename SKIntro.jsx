
import { useLayoutEffect, useRef } from "react";
import metalLogo from "../assets/sk-metal-logo.png";
import "./SKIntro.css";

const brushStrokes = [
  "M 105 580 C 150 525 215 475 270 405 C 320 345 370 300 440 225",
  "M 180 685 C 240 620 285 545 365 485 C 435 430 500 355 610 280",
  "M 90 390 C 175 360 245 330 335 285 C 420 245 520 205 665 145",
  "M 205 135 C 255 205 320 275 395 350 C 465 425 555 515 665 610",
  "M 100 285 C 180 350 265 420 350 480 C 445 550 555 625 700 690",
  "M 295 85 C 345 175 410 265 485 355 C 555 440 630 535 700 660",
  "M 80 500 C 175 520 270 555 375 575 C 475 600 585 640 720 680",
  "M 160 720 C 235 635 325 550 420 455 C 515 365 615 270 710 175",
  "M 325 95 C 380 185 440 285 510 380 C 575 470 645 565 710 670",
  "M 85 350 C 195 320 295 295 405 260 C 515 225 615 195 725 165",
  "M 125 640 C 215 570 295 500 370 420 C 445 340 520 265 600 195",
  "M 240 745 C 310 650 380 560 455 475 C 535 380 610 295 690 220"
];

const brushEdges = [
  "M 130 575 C 205 485 280 410 365 325",
  "M 185 675 C 265 590 340 520 430 445",
  "M 105 385 C 220 350 325 305 430 260",
  "M 210 145 C 300 245 390 340 480 430",
  "M 110 290 C 230 385 345 475 465 550",
  "M 300 100 C 385 220 470 335 560 450",
  "M 90 510 C 215 540 330 570 455 600",
  "M 175 710 C 280 605 390 500 505 390"
];

export default function SKIntro({ onComplete }) {
  const rootRef = useRef(null);
  const logoRef = useRef(null);
  const maskRectRef = useRef(null);
  const brushRefs = useRef([]);
  const edgeRefs = useRef([]);
  const shineGroupRef = useRef(null);
  const onCompleteRef = useRef(onComplete);

  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const logo = logoRef.current;
    const shine = shineGroupRef.current;

    if (!root || !logo || !shine) return;

    const gsap = window.gsap;
    let timeline;
    let fallback;
    let completed = false;

    const finish = () => {
      if (completed) return;
      completed = true;

      root.style.pointerEvents = "none";
      root.style.visibility = "hidden";

      onCompleteRef.current?.();
    };

    const brushes = brushRefs.current.filter(Boolean);
    const edges = edgeRefs.current.filter(Boolean);

    if (!gsap) {
      if (maskRectRef.current) {
        maskRectRef.current.setAttribute("fill", "white");
      }

      root.classList.add("sk-intro-no-gsap");

      fallback = window.setTimeout(() => {
        root.style.opacity = "0";
        finish();
      }, 1800);

      return () => window.clearTimeout(fallback);
    }

    [...brushes, ...edges].forEach((path) => {
      const length = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length
      });
    });

    gsap.set(root, {
      opacity: 1,
      visibility: "visible",
      pointerEvents: "all"
    });

    gsap.set(logo, {
      opacity: 1,
      scale: 0.97,
      transformOrigin: "50% 50%"
    });

    gsap.set(shine, {
      opacity: 0,
      x: -1000
    });

    timeline = gsap.timeline({
      onComplete: finish
    });

    // Проявление логотипа.
    timeline.to(
      brushes,
      {
        strokeDashoffset: 0,
        duration: 0.95,
        stagger: {
          each: 0.045,
          from: "random"
        },
        ease: "power2.inOut"
      },
      0.15
    );

    timeline.to(
      edges,
      {
        strokeDashoffset: 0,
        duration: 0.7,
        stagger: {
          each: 0.055,
          from: "random"
        },
        ease: "power2.out"
      },
      0.48
    );

    timeline.to(
      logo,
      {
        scale: 1,
        duration: 0.65,
        ease: "power3.out"
      },
      0.85
    );

    // Пауза, затем металлический блик.
    timeline.to(
      shine,
      {
        opacity: 1,
        duration: 0.25,
        ease: "power1.out"
      },
      1.75
    );

    timeline.to(
      shine,
      {
        x: 1000,
        duration: 1.25,
        ease: "power2.inOut"
      },
      1.8
    );

    timeline.to(
      shine,
      {
        opacity: 0,
        duration: 0.3,
        ease: "power2.out"
      },
      2.85
    );

    // Плавное завершение интро.
    timeline.to(
      root,
      {
        opacity: 0,
        duration: 0.55,
        ease: "power2.inOut"
      },
      3.3
    );

    return () => {
      window.clearTimeout(fallback);
      timeline?.kill();
    };
  }, []);

  return (
    <div className="sk-intro-overlay" ref={rootRef}>
      <div className="sk-intro-backdrop" />

      <div className="sk-intro-logo-area">
        <div className="sk-intro-logo" ref={logoRef}>
          <svg
            className="sk-intro-logo-svg"
            viewBox="0 0 800 800"
            preserveAspectRatio="xMidYMid meet"
            aria-label="Логотип SK"
            role="img"
          >
            <defs>
              <mask
                id="sk-intro-brush-mask"
                maskUnits="userSpaceOnUse"
                maskContentUnits="userSpaceOnUse"
              >
                <rect
                  ref={maskRectRef}
                  width="800"
                  height="800"
                  fill="black"
                />

                <g>
                  {brushStrokes.map((path, index) => (
                    <path
                      key={`brush-${index}`}
                      ref={(element) => {
                        brushRefs.current[index] = element;
                      }}
                      d={path}
                      fill="none"
                      stroke="white"
                      strokeWidth={[132, 148, 116, 154][index % 4]}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}

                  {brushEdges.map((path, index) => (
                    <path
                      key={`edge-${index}`}
                      ref={(element) => {
                        edgeRefs.current[index] = element;
                      }}
                      d={path}
                      fill="none"
                      stroke="white"
                      strokeWidth={index % 2 === 0 ? 34 : 21}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>
              </mask>

              <mask
                id="sk-intro-logo-alpha"
                maskUnits="userSpaceOnUse"
                maskContentUnits="userSpaceOnUse"
                style={{ maskType: "alpha" }}
              >
                <image
                  href={metalLogo}
                  x="0"
                  y="0"
                  width="800"
                  height="800"
                  preserveAspectRatio="xMidYMid meet"
                />
              </mask>

              <linearGradient
                id="sk-intro-shine-gradient"
                x1="0"
                y1="0"
                x2="1"
                y2="0"
              >
                <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="0.35" stopColor="#b9d9ff" stopOpacity="0.08" />
                <stop offset="0.46" stopColor="#d9eaff" stopOpacity="0.45" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.54" stopColor="#d9eaff" stopOpacity="0.45" />
                <stop offset="0.65" stopColor="#a9cefa" stopOpacity="0.1" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              <filter
                id="sk-intro-shine-blur"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>

            <image
              href={metalLogo}
              x="0"
              y="0"
              width="800"
              height="800"
              preserveAspectRatio="xMidYMid meet"
              mask="url(#sk-intro-brush-mask)"
            />
          </svg>

          <svg
            className="sk-intro-shine"
            viewBox="0 0 800 800"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <g
              ref={shineGroupRef}
              mask="url(#sk-intro-logo-alpha)"
              transform="rotate(-22 400 400)"
            >
              <rect
                x="0"
                y="0"
                width="800"
                height="800"
                fill="url(#sk-intro-shine-gradient)"
                filter="url(#sk-intro-shine-blur)"
                opacity="0.55"
              />

              <rect
                x="0"
                y="0"
                width="800"
                height="800"
                fill="url(#sk-intro-shine-gradient)"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
