import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface TerminalCliDemoProps {
  productName?: string;
  commandText?: string;
  accentColor?: string;
  tagline?: string;
}

export const TerminalCliDemo: React.FC<TerminalCliDemoProps> = ({
  productName = "Frame Foundry",
  commandText = "npx shadcn@latest add @framefoundry/hero-launch-reveal",
  accentColor = "#22C55E",
  tagline = "Ready in 1.2s · Zero boilerplate"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;

  const entry = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 }
  });

  const typedLength = Math.floor(
    interpolate(frame, [14, 72], [0, commandText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    })
  );
  const typedCommand = commandText.slice(0, typedLength);
  const cursorBlink = frame < 78 ? (Math.floor(frame / 10) % 2 === 0 ? 1 : 0) : 0;

  const logs = [
    { start: 82, text: `Resolving registry @${productName.toLowerCase().replace(/\s+/g, "")}...`, color: "#A1A1AA" },
    { start: 96, text: "✓ Downloaded component & Zod prop schema", color: "#E4E4E7" },
    { start: 112, text: "✓ Installed remotion + motion dependencies", color: "#E4E4E7" },
    { start: 128, text: "✓ Wrote components/framefoundry/hero-launch-reveal.tsx", color: accentColor }
  ];

  const barProgress = interpolate(frame, [80, 128], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const toastSpring = spring({
    frame: frame - 134,
    fps,
    config: { damping: 15, stiffness: 180 }
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 5,
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          width: unit * 80,
          height: unit * 50,
          borderRadius: "9999px",
          background: `radial-gradient(circle, ${accentColor}1C 0%, transparent 70%)`,
          filter: "blur(30px)"
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "88%",
          borderRadius: unit * 2.2,
          border: "1px solid rgba(255,255,255,0.12)",
          backgroundColor: "#111114",
          boxShadow: `0 ${unit * 3.5}px ${unit * 9}px rgba(0,0,0,0.65)`,
          overflow: "hidden",
          transform: `translateY(${interpolate(entry, [0, 1], [unit * 6, 0])}px) scale(${interpolate(entry, [0, 1], [0.95, 1])})`,
          opacity: interpolate(entry, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }}
      >
        {/* Terminal header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: `${unit * 1.6}px ${unit * 2.4}px`,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#151519"
          }}
        >
          <div style={{ display: "flex", gap: unit * 0.9 }}>
            <span style={{ width: unit * 1.2, height: unit * 1.2, borderRadius: 999, backgroundColor: "#52525B" }} />
            <span style={{ width: unit * 1.2, height: unit * 1.2, borderRadius: 999, backgroundColor: "#52525B" }} />
            <span style={{ width: unit * 1.2, height: unit * 1.2, borderRadius: 999, backgroundColor: "#52525B" }} />
          </div>
          <div style={{ fontSize: unit * 1.45, fontFamily: "monospace", color: "#71717A" }}>
            {productName.toLowerCase()} — zsh
          </div>
          <div style={{ fontSize: unit * 1.35, color: "#71717A", fontFamily: "monospace" }}>CLI 3.0</div>
        </div>

        {/* Terminal body */}
        <div
          style={{
            padding: unit * 3.4,
            fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
            display: "flex",
            flexDirection: "column",
            gap: unit * 2.0,
            minHeight: unit * 38
          }}
        >
          <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: unit * 1.1, fontSize: unit * 2.25 }}>
            <span style={{ color: accentColor, fontWeight: 700 }}>$</span>
            <span style={{ color: "#FAFAFA" }}>{typedCommand}</span>
            <span
              style={{
                display: "inline-block",
                width: unit * 1.15,
                height: unit * 2.45,
                backgroundColor: accentColor,
                opacity: cursorBlink
              }}
            />
          </div>

          {frame >= 80 && (
            <div
              style={{
                height: unit * 0.7,
                width: "100%",
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden"
              }}
            >
              <div
                style={{
                  width: `${barProgress}%`,
                  height: "100%",
                  backgroundColor: accentColor,
                  borderRadius: 999
                }}
              />
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: unit * 1.15 }}>
            {logs.map((line) => {
              const lineOpacity = interpolate(frame, [line.start, line.start + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              });
              const lineY = interpolate(frame, [line.start, line.start + 10], [8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp"
              });
              if (frame < line.start) return null;
              return (
                <div
                  key={line.text}
                  style={{
                    fontSize: unit * 1.85,
                    color: line.color,
                    opacity: lineOpacity,
                    transform: `translateY(${lineY}px)`
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Completion toast */}
      {frame >= 134 && (
        <div
          style={{
            position: "absolute",
            bottom: unit * 6.5,
            display: "inline-flex",
            alignItems: "center",
            gap: unit * 1.2,
            padding: `${unit * 1.2}px ${unit * 2.5}px`,
            borderRadius: 999,
            border: `1px solid ${accentColor}66`,
            backgroundColor: "#0D1A12",
            color: accentColor,
            fontSize: unit * 1.85,
            fontWeight: 600,
            boxShadow: `0 ${unit * 1.5}px ${unit * 4}px rgba(0,0,0,0.6)`,
            transform: `translateY(${interpolate(toastSpring, [0, 1], [unit * 4, 0])}px) scale(${interpolate(toastSpring, [0, 1], [0.9, 1])})`,
            opacity: interpolate(toastSpring, [0, 1], [0, 1])
          }}
        >
          <span>●</span>
          <span>{tagline}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
