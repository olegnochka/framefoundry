import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface MobileApp3dOrbitProps {
  productName?: string;
  tagline?: string;
  notificationOne?: string;
  notificationTwo?: string;
  accentColor?: string;
}

export const MobileApp3dOrbit: React.FC<MobileApp3dOrbitProps> = ({
  productName = "Frame Foundry",
  tagline = "Pocket-ready demos & mobile reels",
  notificationOne = "Trailer exported · 4K 60fps",
  notificationTwo = "New license · Pro Solo ($149)",
  accentColor = "#10B981"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width * 1.15;

  const phoneIn = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 110 }
  });
  const orbitY = Math.sin(frame / 28) * 10;
  const orbitX = 4 + Math.cos(frame / 36) * 3;
  const cardOne = spring({ frame: frame - 26, fps, config: { damping: 15, stiffness: 140 } });
  const cardTwo = spring({ frame: frame - 48, fps, config: { damping: 15, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        padding: unit * 5
      }}
    >
      <div
        style={{
          position: "absolute",
          width: unit * 72,
          height: unit * 72,
          borderRadius: 9999,
          background: `radial-gradient(circle, ${accentColor}28 0%, transparent 62%)`,
          filter: "blur(36px)"
        }}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: isVertical ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: unit * 6
        }}
      >
        {/* Left copy block */}
        {!isVertical && (
          <div style={{ maxWidth: "38%", display: "flex", flexDirection: "column", gap: unit * 1.6 }}>
            <div style={{ fontSize: unit * 1.45, color: accentColor, letterSpacing: "0.14em", fontWeight: 700 }}>
              MOBILE SHOWCASE
            </div>
            <div style={{ fontSize: unit * 5.2, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
              {productName}
            </div>
            <div style={{ fontSize: unit * 2.35, color: "#A1A1AA", lineHeight: 1.4 }}>{tagline}</div>
          </div>
        )}

        {/* 3D Phone Frame */}
        <div
          style={{
            position: "relative",
            width: isVertical ? unit * 52 : unit * 36,
            height: isVertical ? unit * 98 : unit * 68,
            borderRadius: unit * 5,
            border: "2px solid rgba(255,255,255,0.22)",
            background: "linear-gradient(160deg, #18181B 0%, #09090B 60%)",
            boxShadow: `0 ${unit * 4}px ${unit * 10}px rgba(0,0,0,0.75), 0 0 ${unit * 4}px ${accentColor}22`,
            padding: unit * 2.2,
            display: "flex",
            flexDirection: "column",
            gap: unit * 1.8,
            transform: `perspective(1200px) rotateY(${orbitY}deg) rotateX(${orbitX}deg) scale(${interpolate(phoneIn, [0, 1], [0.88, 1])})`,
            opacity: interpolate(phoneIn, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }}
        >
          {/* Notch */}
          <div
            style={{
              width: "36%",
              height: unit * 2.0,
              borderRadius: 999,
              backgroundColor: "#000000",
              alignSelf: "center"
            }}
          />

          <div
            style={{
              flex: 1,
              borderRadius: unit * 3,
              border: "1px solid rgba(255,255,255,0.08)",
              background: `linear-gradient(180deg, ${accentColor}22 0%, #0E0E11 55%)`,
              padding: unit * 2.4,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <div style={{ fontSize: unit * 1.35, color: accentColor, fontFamily: "monospace" }}>LIVE FEED</div>
              <div style={{ fontSize: unit * 3.0, fontWeight: 700, marginTop: unit * 0.8 }}>{productName}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: unit * 1.2 }}>
              {[72, 92, 58].map((w, idx) => (
                <div
                  key={idx}
                  style={{
                    height: unit * 1.4,
                    width: `${w}%`,
                    borderRadius: 999,
                    backgroundColor: idx === 1 ? accentColor : "rgba(255,255,255,0.14)"
                  }}
                />
              ))}
            </div>
            <div
              style={{
                padding: `${unit * 1.2}px`,
                borderRadius: unit * 1.4,
                backgroundColor: accentColor,
                color: "#09090B",
                fontWeight: 700,
                textAlign: "center",
                fontSize: unit * 1.75
              }}
            >
              Ship Update
            </div>
          </div>

          {/* Floating notification card 1 */}
          <div
            style={{
              position: "absolute",
              top: "18%",
              left: isVertical ? "-10%" : "-28%",
              padding: `${unit * 1.4}px ${unit * 2.0}px`,
              borderRadius: unit * 1.6,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(17,17,20,0.92)",
              boxShadow: "0 16px 32px rgba(0,0,0,0.5)",
              fontSize: unit * 1.65,
              fontWeight: 600,
              whiteSpace: "nowrap",
              transform: `translateX(${interpolate(cardOne, [0, 1], [-24, 0])}px)`,
              opacity: interpolate(cardOne, [0, 1], [0, 1])
            }}
          >
            <span style={{ color: accentColor, marginRight: unit * 0.8 }}>●</span>
            {notificationOne}
          </div>

          {/* Floating notification card 2 */}
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              right: isVertical ? "-8%" : "-26%",
              padding: `${unit * 1.4}px ${unit * 2.0}px`,
              borderRadius: unit * 1.6,
              border: `1px solid ${accentColor}66`,
              backgroundColor: "rgba(17,17,20,0.92)",
              boxShadow: "0 16px 32px rgba(0,0,0,0.5)",
              fontSize: unit * 1.65,
              fontWeight: 600,
              whiteSpace: "nowrap",
              transform: `translateX(${interpolate(cardTwo, [0, 1], [24, 0])}px)`,
              opacity: interpolate(cardTwo, [0, 1], [0, 1])
            }}
          >
            <span style={{ color: accentColor, marginRight: unit * 0.8 }}>✓</span>
            {notificationTwo}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
