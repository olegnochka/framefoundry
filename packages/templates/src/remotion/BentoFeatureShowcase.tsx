import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface BentoFeatureShowcaseProps {
  productName?: string;
  tagline?: string;
  accentColor?: string;
  cardOne?: string;
  cardTwo?: string;
  cardThree?: string;
  cardFour?: string;
}

export const BentoFeatureShowcase: React.FC<BentoFeatureShowcaseProps> = ({
  productName = "Frame Foundry",
  tagline = "Built for fast product launches",
  accentColor = "#F59E0B",
  cardOne = "Remotion 60fps Engine",
  cardTwo = "AI Agent Skill",
  cardThree = "shadcn CLI 3.0",
  cardFour = "Interactive Web Embeds"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width * 1.15;

  const headerIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140 }
  });

  const bars = [34, 52, 46, 74, 62, 88, 95, 82];

  const makeCardStyle = (delay: number): React.CSSProperties => {
    const p = spring({
      frame: frame - delay,
      fps,
      config: { damping: 16, stiffness: 130 }
    });
    return {
      borderRadius: unit * 2,
      border: "1px solid rgba(255,255,255,0.1)",
      backgroundColor: "#111114",
      padding: unit * 2.6,
      position: "relative",
      overflow: "hidden",
      transform: `translateY(${interpolate(p, [0, 1], [unit * 4, 0])}px) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
      opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
    };
  };

  const highlightIdx = Math.floor(interpolate(frame, [45, 165], [0, 3.99], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        padding: unit * 5.2,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: isVertical ? "92%" : "88%",
          display: "flex",
          flexDirection: "column",
          gap: unit * 2.8
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            transform: `translateY(${interpolate(headerIn, [0, 1], [16, 0])}px)`,
            opacity: interpolate(headerIn, [0, 1], [0, 1])
          }}
        >
          <div>
            <div style={{ fontSize: unit * 1.4, letterSpacing: "0.14em", color: accentColor, fontWeight: 600 }}>
              {productName.toUpperCase()}
            </div>
            <div style={{ fontSize: unit * 4.5, fontWeight: 700, letterSpacing: "-0.03em", marginTop: unit * 0.4 }}>
              {tagline}
            </div>
          </div>
          <div style={{ fontSize: unit * 1.5, color: "#71717A", fontFamily: "monospace" }}>
            04 MODULES
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
            gridAutoRows: isVertical ? `${unit * 17}px` : `${unit * 24}px`,
            gap: unit * 1.8
          }}
        >
          {/* Card 1: Wide feature card with sparkline */}
          <div
            style={{
              ...makeCardStyle(10),
              gridColumn: isVertical ? "span 1" : "span 2",
              borderColor: highlightIdx === 0 ? `${accentColor}88` : "rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <div style={{ fontSize: unit * 1.3, color: accentColor, fontFamily: "monospace" }}>01 · CORE</div>
              <div style={{ fontSize: unit * 3.0, fontWeight: 600, letterSpacing: "-0.02em", marginTop: unit * 0.6 }}>
                {cardOne}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: unit * 1.0, height: unit * 8.5 }}>
              {bars.map((val, idx) => {
                const barGrow = spring({
                  frame: frame - 24 - idx * 4,
                  fps,
                  config: { damping: 14, stiffness: 120 }
                });
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: `${val * barGrow}%`,
                      borderRadius: `${unit * 0.6}px ${unit * 0.6}px 0 0`,
                      background: idx >= 6 ? accentColor : "rgba(255,255,255,0.14)"
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Card 2 */}
          <div
            style={{
              ...makeCardStyle(18),
              borderColor: highlightIdx === 1 ? `${accentColor}88` : "rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div style={{ fontSize: unit * 1.3, color: "#71717A", fontFamily: "monospace" }}>02 · SKILL</div>
            <div>
              <div style={{ fontSize: unit * 2.5, fontWeight: 600, letterSpacing: "-0.02em" }}>{cardTwo}</div>
              <div style={{ fontSize: unit * 1.45, color: "#A1A1AA", marginTop: unit * 0.6 }}>
                Claude Code, Cursor & Antigravity ready
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div
            style={{
              ...makeCardStyle(26),
              borderColor: highlightIdx === 2 ? `${accentColor}88` : "rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div style={{ fontSize: unit * 1.3, color: "#71717A", fontFamily: "monospace" }}>03 · REGISTRY</div>
            <div>
              <div style={{ fontSize: unit * 2.5, fontWeight: 600, letterSpacing: "-0.02em" }}>{cardThree}</div>
              <div style={{ fontSize: unit * 1.45, color: "#A1A1AA", marginTop: unit * 0.6 }}>
                Private token-gated installs
              </div>
            </div>
          </div>

          {/* Card 4: Wide */}
          <div
            style={{
              ...makeCardStyle(34),
              gridColumn: isVertical ? "span 1" : "span 2",
              borderColor: highlightIdx === 3 ? `${accentColor}88` : "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: unit * 2,
              background: `linear-gradient(125deg, #111114 55%, ${accentColor}18 100%)`
            }}
          >
            <div>
              <div style={{ fontSize: unit * 1.3, color: accentColor, fontFamily: "monospace" }}>04 · LIVE UI</div>
              <div style={{ fontSize: unit * 3.0, fontWeight: 600, letterSpacing: "-0.02em", marginTop: unit * 0.6 }}>
                {cardFour}
              </div>
              <div style={{ fontSize: unit * 1.55, color: "#A1A1AA", marginTop: unit * 0.6 }}>
                Drop matching motion/react stages straight into your hero
              </div>
            </div>
            <div
              style={{
                padding: `${unit * 1.2}px ${unit * 2.2}px`,
                borderRadius: 999,
                backgroundColor: accentColor,
                color: "#09090B",
                fontWeight: 700,
                fontSize: unit * 1.65,
                whiteSpace: "nowrap"
              }}
            >
              MIT + Pro
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
