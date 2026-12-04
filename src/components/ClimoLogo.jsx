import React from "react";

export default function ClimoLogo({ variant = "light", size = 32 }) {
  const isDarkSurface = variant === "dark";
  const wordmarkColor = isDarkSurface ? "#FFFFFF" : "#0B132B";
  const accentMColor = isDarkSurface ? "#2DD4BF" : "#0F8B87";
  const accentMShadow = isDarkSurface
    ? "0 0 14px rgba(45, 212, 191, 0.45), 0 2px 4px rgba(0, 0, 0, 0.35)"
    : "0 2px 8px rgba(15, 139, 135, 0.28), 0 1px 2px rgba(11, 19, 43, 0.12)";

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
        style={{ flexShrink: 0, display: "block" }}
      >
        <defs>
          <linearGradient
            id={`climoBadgeGrad-${variant}`}
            x1="4"
            y1="4"
            x2="60"
            y2="60"
            gradientUnits="userSpaceOnUse"
          >
            <stop
              offset="0%"
              stopColor={isDarkSurface ? "#102347" : "#0B132B"}
            />
            <stop
              offset="100%"
              stopColor={isDarkSurface ? "#0F8B87" : "#0E4276"}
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
          fill={`url(#climoBadgeGrad-${variant})`}
        />
        <rect
          x="2.75"
          y="2.75"
          width="58.5"
          height="58.5"
          rx="14.25"
          stroke={
            isDarkSurface
              ? "rgba(45, 212, 191, 0.45)"
              : "rgba(45, 212, 191, 0.3)"
          }
          strokeWidth="1.5"
        />

        {/* Arco "C" de contención térmica */}
        <path
          d="M 41.29 17.84 A 17.5 17.5 0 1 0 41.29 46.16"
          stroke="#FFFFFF"
          strokeWidth="6.2"
          strokeLinecap="round"
        />

        {/* Nodo sensor IoT central */}
        <circle cx="31" cy="32" r="4.5" fill="#2DD4BF" />

        {/* Ondas concéntricas de telemetría y flujo */}
        <path
          d="M 40.12 25.85 A 11 11 0 0 1 40.12 38.15"
          stroke="#2DD4BF"
          strokeWidth="4"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
        <path
          d="M 46.99 24.88 A 17.5 17.5 0 0 1 46.99 39.12"
          stroke="#2DD4BF"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <span
        style={{
          fontSize: size >= 34 ? "1.65rem" : "1.45rem",
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: wordmarkColor,
        }}
      >
        CLI<span style={{ color: accentMColor, textShadow: accentMShadow }}>M</span>O
      </span>
    </span>
  );
}
