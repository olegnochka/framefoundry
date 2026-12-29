import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface MetricCounterRevealProps {
  productName?: string;
  metricLabel?: string;
  targetNumber?: number;
  suffix?: string;
  deltaText?: string;
  accentColor?: string;
}

export const MetricCounterReveal: React.FC<MetricCounterRevealProps> = ({
  productName = "Frame Foundry",
  metricLabel = "Videos rendered by coding agents",
  targetNumber = 10480,
  suffix = "+",
  deltaText = "+240% MoM",
  accentColor = "#10B981"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;

  const countProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 24, stiffness: 55 }
  });
  const currentValue = Math.round(
    interpolate(countProgress, [0, 1], [0, targetNumber], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp"
    })
  );

  const deltaSpring = spring({
    frame: frame - 52,
    fps,
    config: { damping: 14, stiffness: 180 }
  });
  const ringPulse = interpolate(frame, [0, 150], [0.95, 1.15]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 6,
        overflow: "hidden"
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: `${unit * 4.5}px ${unit * 4.5}px`,
          opacity: 0.45
        }}
      />

      <div
        style={{
          position: "absolute",
          width: unit * 72,
          height: unit * 72,
          borderRadius: "9999px",
          border: `1px solid ${accentColor}26`,
          transform: `scale(${ringPulse})`
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: unit * 2.2,
          textAlign: "center"
        }}
      >
        <div
          style={{
            fontSize: unit * 1.55,
            letterSpacing: "0.18em",
            fontWeight: 600,
            color: "#A1A1AA"
          }}
        >
          {productName.toUpperCase()} · MILESTONE
        </div>

        <div
          style={{
            fontSize: unit * 15,
            fontWeight: 800,
            letterSpacing: "-0.05em",
            lineHeight: 0.96,
            fontVariantNumeric: "tabular-nums",
            color: "#FAFAFA",
            textShadow: `0 0 ${unit * 5}px ${accentColor}38`
          }}
        >
          {currentValue.toLocaleString("en-US")}
          <span style={{ color: accentColor }}>{suffix}</span>
        </div>

        <div
          style={{
            fontSize: unit * 3.1,
            color: "#A1A1AA",
            maxWidth: "80%"
          }}
        >
          {metricLabel}
        </div>

        <div
          style={{
            marginTop: unit * 1.0,
            padding: `${unit * 0.9}px ${unit * 2.2}px`,
            borderRadius: 999,
            border: `1px solid ${accentColor}66`,
            backgroundColor: `${accentColor}1A`,
            color: accentColor,
            fontSize: unit * 2.0,
            fontWeight: 700,
            transform: `scale(${interpolate(deltaSpring, [0, 1], [0.75, 1])})`,
            opacity: interpolate(deltaSpring, [0, 1], [0, 1])
          }}
        >
          ↑ {deltaText}
        </div>
      </div>
    </AbsoluteFill>
  );
};
