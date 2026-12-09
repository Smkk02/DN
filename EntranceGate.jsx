
import { useEffect, useState } from "react";
import metalLogo from "../assets/sk-metal-logo.png";
import "./EntranceGate.css";
import "./ModernDialogs.css";

const snowParticles = Array.from({ length: 190 }, (_, i) => ({
  left: (i * 37.73) % 100,
  top: (i * 61.17) % 110,
  size: 1 + ((i * 13) % 7) * 0.42,
  duration: 10 + ((i * 17) % 19),
  delay: -((i * 7) % 28),
  opacity: 0.18 + ((i * 11) % 65) / 100,
  drift: ((i * 19) % 56) - 28,
  blur: i % 5 === 0 ? 1.2 : 0
}));

function WinterAtmosphere() {
  return (
    <div className="entry-winter-atmosphere" aria-hidden="true">
      <div className="entry-color-field">
        <span className="entry-color-blue" />
        <span className="entry-color-red" />
      </div>

      <div className="entry-winter-snow">
        {snowParticles.map((particle, index) => (
          <span
            key={index}
            className={`entry-snow-particle ${
              particle.blur ? "entry-snow-particle-soft" : ""
            }`}
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`,
              "--snow-drift": `${particle.drift}px`,
              "--snow-blur": `${particle.blur}px`
            }}
          />
        ))}
      </div>
    </div>
  );
}

function EntryMark() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M7 16h17M17 8l8 8-8 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M8 21v-3a12 12 0 0 1 24 0v3"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M8 20h3.5a2.5 2.5 0 0 1 2.5 2.5v4a2.5 2.5 0 0 1-2.5 2.5H10a3 3 0 0 1-3-3v-3a3 3 0 0 1 1-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M32 20h-3.5a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 2.5 2.5H30a3 3 0 0 0 3-3v-3a3 3 0 0 0-1-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M29 30c-1.8 2.2-4.8 3.5-9 3.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="18" cy="33.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

function DeviceIcon({ type }) {
  if (type === "pc") {
    return (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="5" y="6" width="30" height="21" rx="2.5" />
        <path d="M15 34h10M20 27v7M12 34h16" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="11" y="3.5" width="18" height="33" rx="4" />
      <path d="M17 8h6M18 31.5h4" />
    </svg>
  );
}

function EntrySurface() {
  return (
    <div className="entry-logo-stage" aria-hidden="true">
      <img
        className="entry-logo-image"
        src={metalLogo}
        alt=""
        draggable="false"
      />
      <span className="entry-logo-shine" />
      <span className="entry-logo-glow" />
    </div>
  );
}

export default function EntranceGate({ onEnter, onSupport }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedMode, setSelectedMode] = useState("phone");
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    try {
      const savedMode = localStorage.getItem("darknet-device-mode");

      if (savedMode === "pc" || savedMode === "phone") {
        setSelectedMode(savedMode);
        document.documentElement.dataset.deviceMode = savedMode;
      }
    } catch {
      // Хранилище может быть недоступно.
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const continueToSite = () => {
    if (isStarting) return;

    setIsStarting(true);

    try {
      localStorage.setItem("darknet-device-mode", selectedMode);
    } catch {
      // Выбор применяется в текущем сеансе.
    }

    document.documentElement.dataset.deviceMode = selectedMode;

    window.dispatchEvent(
      new CustomEvent("darknet:device-mode-change", {
        detail: { mode: selectedMode }
      })
    );

    setIsOpen(false);
    onEnter?.(selectedMode);
  };

  return (
    <>
      <WinterAtmosphere />
      <EntrySurface />

      <div className="entry-control">
        <button
          type="button"
          className="entry-main-action"
          onClick={() => setIsOpen(true)}
          disabled={isStarting}
          aria-label="Войти"
        >
          <span className="entry-main-copy">
            <span className="entry-main-title">Войти</span>
          </span>
        </button>

        <button
          type="button"
          className="entry-support-action"
          onClick={onSupport}
          disabled={isStarting}
          aria-label="Помощь"
        >
          <span className="entry-support-symbol" aria-hidden="true">
            <SupportIcon />
          </span>

          <span className="entry-support-copy">Помощь</span>
        </button>
      </div>

      {isOpen && (
        <div
          className="entry-dialog-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <div
            className="entry-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="entry-dialog-title"
          >
            <div className="entry-dialog-content">
              <div className="entry-dialog-heading">
                <span className="entry-dialog-eyebrow">DARKNET</span>
                <h2 id="entry-dialog-title">Войти</h2>
                <p>Выбери устройство для входа</p>
              </div>

              <div className="entry-device-list">
                <button
                  type="button"
                  className={`entry-device-option ${
                    selectedMode === "pc" ? "is-selected" : ""
                  }`}
                  onClick={() => setSelectedMode("pc")}
                  aria-pressed={selectedMode === "pc"}
                >
                  <span className="entry-device-icon">
                    <DeviceIcon type="pc" />
                  </span>

                  <span className="entry-device-text">
                    <span className="entry-device-name">Компьютер</span>
                  </span>

                  <span className="entry-device-indicator" />
                </button>

                <button
                  type="button"
                  className={`entry-device-option ${
                    selectedMode === "phone" ? "is-selected" : ""
                  }`}
                  onClick={() => setSelectedMode("phone")}
                  aria-pressed={selectedMode === "phone"}
                >
                  <span className="entry-device-icon">
                    <DeviceIcon type="phone" />
                  </span>

                  <span className="entry-device-text">
                    <span className="entry-device-name">Телефон</span>
                  </span>

                  <span className="entry-device-indicator" />
                </button>
              </div>

              <button
                type="button"
                className="entry-continue-button"
                onClick={continueToSite}
                disabled={isStarting}
              >
                <span>Продолжить</span>
                <EntryMark />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
