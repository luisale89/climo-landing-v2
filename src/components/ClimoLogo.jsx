import React, { useId } from "react";

export default function ClimoLogo({ variant = "light", size = 32 }) {
  const isDarkSurface = variant === "dark";
  const gradientId = useId();

  const wordmarkGradient = isDarkSurface
    ? "linear-gradient(90deg, #60A5FA 0%, #38BDF8 24%, #2DD4BF 48%, #5EEAD4 58%, #818CF8 78%, #C084FC 100%)"
    : "linear-gradient(90deg, #0E4276 0%, #116284 24%, #1C9B94 46%, #26AA99 56%, #455D96 76%, #532379 100%)";

  const signalColor = isDarkSurface ? "#5EEAD4" : "#2DD4BF";

  return (
    <span
      className={`climo-logo-lockup ${isDarkSurface ? "climo-logo-dark" : "climo-logo-light"}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.62rem",
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          flexShrink: 0,
          display: "block",
          filter: isDarkSurface
            ? "drop-shadow(0 0 10px rgba(45, 212, 191, 0.28)) drop-shadow(0 4px 10px rgba(0, 0, 0, 0.45))"
            : undefined,
        }}
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="4"
            y1="4"
            x2="60"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor={isDarkSurface ? "#123A6B" : "#0B132B"}
            />
            <stop
              offset="100%"
              stopColor={isDarkSurface ? "#1E60A8" : "#0E4276"}
            />
          </linearGradient>
        </defs>

        {/* Contenedor arquitectónico */}
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="15"
          fill={`url(#${gradientId})`}
        />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="14.25"
          stroke={
            isDarkSurface
              ? "rgba(45, 212, 191, 0.85)"
              : "rgba(45, 212, 191, 0.3)"
          }
          strokeWidth={isDarkSurface ? "1.75" : "1.5"}
        />

        {/* Arco "C" de contención térmica */}
        <path
          d="M 41.29 17.84 A 17.5 17.5 0 1 0 41.29 46.16"
          stroke="#FFFFFF"
          strokeWidth="6.2"
          strokeLinecap="round"
        />

        {/* Nodo sensor IoT central */}
        <circle cx="31" cy="32" r="4.5" fill={signalColor} />

        {/* Ondas concéntricas de telemetría y flujo */}
        <path
          d="M 41.43 28.51 A 11 11 0 0 1 41.43 35.49"
          stroke={signalColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity={isDarkSurface ? "0.78" : "0.6"}
        />
        <path
          d="M 46.99 24.88 A 17.5 17.5 0 0 1 46.99 39.12"
          stroke={signalColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <span
        style={{
          display: "inline-block",
          fontSize: size >= 34 ? "1.65rem" : "1.45rem",
          fontWeight: 800,
          letterSpacing: "-0.025em",
          lineHeight: 1.05,
          backgroundImage: wordmarkGradient,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }}
      >
        CLIMO
      </span>
    </span>
  );
}
