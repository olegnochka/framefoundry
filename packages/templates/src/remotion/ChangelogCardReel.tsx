import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface ChangelogCardReelProps {
  productName?: string;
  versionTag?: string;
  accentColor?: string;
  bulletOne?: string;
  bulletTwo?: string;
  bulletThree?: string;
  ctaText?: string;
}

export const ChangelogCardReel: React.FC<ChangelogCardReelProps> = ({
  productName = "Frame Foundry",
  versionTag = "v2.0 SHIPPED",
  accentColor = "#F59E0B",
  bulletOne = "12 studio-grade Remotion & embed templates",
  bulletTwo = "One-line shadcn CLI 3.0 registry install",
  bulletThree = "Native MCP server for coding agents",
  ctaText = "Try it live → framefoundrypc.com"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190 }
  });
  const cardSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 120 }
  });
  const ctaIn = spring({
    frame: frame - 85,
    fps,
    config: { damping: 16, stiffness: 150 }
  });

  const bullets = [bulletOne, bulletTwo, bulletThree];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 5.5,
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 20% 20%, ${accentColor}22 0%, transparent 45%), radial-gradient(circle at 85% 80%, ${accentColor}12 0%, transparent 40%)`
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "84%",
          borderRadius: unit * 2.6,
          border: "1px solid rgba(255,255,255,0.12)",
          backgroundColor: "#111114",
          padding: unit * 4.2,
          display: "flex",
          flexDirection: "column",
          gap: unit * 2.8,
          boxShadow: `0 ${unit * 3.5}px ${unit * 9}px rgba(0,0,0,0.65)`,
          transform: `scale(${interpolate(cardSpring, [0, 1], [0.94, 1])}) translateY(${interpolate(cardSpring, [0, 1], [unit * 4, 0])}px)`,
          opacity: interpolate(cardSpring, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: unit * 1.5 }}>
          <div style={{ fontSize: unit * 2.6, fontWeight: 700, letterSpacing: "-0.02em" }}>
            {productName}
          </div>
          <div
            style={{
              padding: `${unit * 0.8}px ${unit * 1.8}px`,
              borderRadius: 999,
              backgroundColor: `${accentColor}20`,
              border: `1px solid ${accentColor}66`,
              color: accentColor,
              fontSize: unit * 1.5,
              fontWeight: 700,
              letterSpacing: "0.1em",
              transform: `scale(${interpolate(badgeSpring, [0, 1], [0.6, 1])})`
            }}
          >
            {versionTag}
          </div>
        </div>

        <div style={{ fontSize: unit * 4.6, fontWeight: 700, letterSpacing: "-0.035em", lineHeight: 1.08 }}>
          What’s new in this release
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: unit * 1.8 }}>
          {bullets.map((text, idx) => {
            const p = spring({
              frame: frame - (28 + idx * 16),
              fps,
              config: { damping: 16, stiffness: 150 }
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: unit * 1.8,
                  padding: `${unit * 1.7}px ${unit * 2.2}px`,
                  borderRadius: unit * 1.4,
                  border: "1px solid rgba(255,255,255,0.08)",
                  backgroundColor: "#0B0B0E",
                  transform: `translateX(${interpolate(p, [0, 1], [-unit * 5, 0])}px)`,
                  opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                }}
              >
                <span
                  style={{
                    width: unit * 2.8,
                    height: unit * 2.8,
                    borderRadius: 999,
                    backgroundColor: accentColor,
                    color: "#09090B",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: unit * 1.5,
                    fontWeight: 800,
                    flexShrink: 0
                  }}
                >
                  {idx + 1}
                </span>
                <span style={{ fontSize: unit * 2.15, color: "#E4E4E7", fontWeight: 500 }}>
                  {text}
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: unit * 1,
            display: "flex",
            justifyContent: "flex-end",
            transform: `translateY(${interpolate(ctaIn, [0, 1], [14, 0])}px)`,
            opacity: interpolate(ctaIn, [0, 1], [0, 1])
          }}
        >
          <div
            style={{
              padding: `${unit * 1.25}px ${unit * 2.6}px`,
              borderRadius: unit * 1.1,
              backgroundColor: accentColor,
              color: "#09090B",
              fontSize: unit * 1.9,
              fontWeight: 700
            }}
          >
            {ctaText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
