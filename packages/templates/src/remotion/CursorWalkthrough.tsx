import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface CursorWalkthroughProps {
  productName?: string;
  tagline?: string;
  accentColor?: string;
  stepOne?: string;
  stepTwo?: string;
  stepThree?: string;
}

export const CursorWalkthrough: React.FC<CursorWalkthroughProps> = ({
  productName = "Frame Foundry",
  tagline = "Three clicks from draft to launch trailer",
  accentColor = "#10B981",
  stepOne = "Connect Brand Tokens",
  stepTwo = "Select Motion Preset",
  stepThree = "Render 60fps MP4"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width * 1.15;

  const waypoints = [
    { frame: 0, x: 18, y: 78 },
    { frame: 36, x: isVertical ? 50 : 22, y: isVertical ? 32 : 52 },
    { frame: 82, x: isVertical ? 50 : 50, y: isVertical ? 54 : 52 },
    { frame: 132, x: isVertical ? 50 : 78, y: isVertical ? 76 : 52 },
    { frame: 185, x: 88, y: 84 }
  ];

  let cursorX = waypoints[0].x;
  let cursorY = waypoints[0].y;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const start = waypoints[i];
    const end = waypoints[i + 1];
    if (frame >= start.frame && frame <= end.frame) {
      const t = interpolate(frame, [start.frame, end.frame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp"
      });
      const eased = t * t * (3 - 2 * t);
      cursorX = start.x + (end.x - start.x) * eased;
      cursorY = start.y + (end.y - start.y) * eased;
      break;
    } else if (frame > end.frame) {
      cursorX = end.x;
      cursorY = end.y;
    }
  }

  const clickFrames = [44, 92, 142];
  const activeStep = frame >= 142 ? 2 : frame >= 92 ? 1 : frame >= 44 ? 0 : -1;

  const activeRipple = clickFrames.reduce((acc, cf) => {
    if (frame >= cf && frame <= cf + 22) {
      return Math.max(acc, (frame - cf) / 22);
    }
    return acc;
  }, 0);

  const stageZoom = interpolate(
    frame,
    [0, 36, 56, 86, 110, 140, 168, 200],
    [1, 1.05, 1.02, 1.05, 1.02, 1.06, 1.01, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const steps = [
    { num: "01", title: stepOne, desc: "Auto-sync palette, type & logo" },
    { num: "02", title: stepTwo, desc: "Deterministic spring timelines" },
    { num: "03", title: stepThree, desc: "Export 16:9, 1:1 & 9:16" }
  ];

  const intro = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 }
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
          inset: 0,
          background: `radial-gradient(circle at ${cursorX}% ${cursorY}%, ${accentColor}1E 0%, transparent 42%)`
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: isVertical ? "90%" : "88%",
          display: "flex",
          flexDirection: "column",
          gap: unit * 3.5,
          transform: `scale(${stageZoom * interpolate(intro, [0, 1], [0.95, 1])})`,
          opacity: interpolate(intro, [0, 0.3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp"
          })
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: unit * 2 }}>
          <div>
            <div style={{ fontSize: unit * 1.45, color: accentColor, letterSpacing: "0.14em", fontWeight: 600 }}>
              {productName.toUpperCase()} · WALKTHROUGH
            </div>
            <div style={{ fontSize: unit * 4.4, fontWeight: 700, letterSpacing: "-0.03em", marginTop: unit * 0.6 }}>
              {tagline}
            </div>
          </div>
          <div
            style={{
              padding: `${unit * 0.7}px ${unit * 1.6}px`,
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.12)",
              backgroundColor: "#141418",
              fontSize: unit * 1.5,
              fontFamily: "monospace",
              whiteSpace: "nowrap",
              flexShrink: 0,
              color: activeStep >= 0 ? accentColor : "#71717A"
            }}
          >
            {activeStep === -1 ? "READY" : `STEP ${activeStep + 1} / 3`}
          </div>
        </div>

        {/* Workspace frame */}
        <div
          style={{
            position: "relative",
            borderRadius: unit * 2.2,
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "#111114",
            padding: unit * 3,
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
            gap: unit * 2.2,
            boxShadow: `0 ${unit * 3}px ${unit * 8}px rgba(0,0,0,0.55)`
          }}
        >
          {steps.map((step, index) => {
            const isSelected = activeStep === index;
            const isCompleted = activeStep > index;
            const cardSpring = spring({
              frame: frame - clickFrames[index],
              fps,
              config: { damping: 14, stiffness: 200 }
            });
            const scaleBoost =
              frame >= clickFrames[index] && frame < clickFrames[index] + 24
                ? interpolate(cardSpring, [0, 0.5, 1], [1, 0.96, 1.02])
                : isSelected
                  ? 1.02
                  : 1;

            return (
              <div
                key={step.num}
                style={{
                  borderRadius: unit * 1.6,
                  border: `1px solid ${isSelected ? accentColor : isCompleted ? `${accentColor}66` : "rgba(255,255,255,0.08)"}`,
                  backgroundColor: isSelected ? `${accentColor}12` : "#0D0D10",
                  padding: unit * 2.6,
                  display: "flex",
                  flexDirection: "column",
                  gap: unit * 1.5,
                  minHeight: isVertical ? unit * 16 : unit * 28,
                  justifyContent: "space-between",
                  transform: `scale(${scaleBoost})`
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: unit * 1.45, fontFamily: "monospace", color: isSelected || isCompleted ? accentColor : "#71717A" }}>
                    {step.num}
                  </span>
                  <div
                    style={{
                      width: unit * 2.4,
                      height: unit * 2.4,
                      borderRadius: 999,
                      border: `1.5px solid ${isSelected || isCompleted ? accentColor : "#3F3F46"}`,
                      backgroundColor: isCompleted ? accentColor : "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: unit * 1.35,
                      fontWeight: 700,
                      color: "#09090B"
                    }}
                  >
                    {isCompleted ? "✓" : isSelected ? "●" : ""}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: unit * 2.4, fontWeight: 600, color: "#FAFAFA", letterSpacing: "-0.02em" }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: unit * 1.6, color: "#A1A1AA", marginTop: unit * 0.7, lineHeight: 1.4 }}>
                    {step.desc}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Click ripple */}
          {activeRipple > 0 && (
            <div
              style={{
                position: "absolute",
                left: `${cursorX}%`,
                top: `${cursorY}%`,
                width: unit * 8 * activeRipple,
                height: unit * 8 * activeRipple,
                borderRadius: "9999px",
                border: `2px solid ${accentColor}`,
                transform: "translate(-50%, -50%)",
                opacity: 1 - activeRipple,
                pointerEvents: "none"
              }}
            />
          )}

          {/* Cursor SVG */}
          <div
            style={{
              position: "absolute",
              left: `${cursorX}%`,
              top: `${cursorY}%`,
              transform: "translate(-2px, -2px)",
              pointerEvents: "none",
              zIndex: 10,
              filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.6))"
            }}
          >
            <svg width={unit * 4.2} height={unit * 4.2} viewBox="0 0 24 24" fill="none">
              <path
                d="M4 3L19 12L11.5 13.5L8.5 21L4 3Z"
                fill="#FAFAFA"
                stroke="#09090B"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
