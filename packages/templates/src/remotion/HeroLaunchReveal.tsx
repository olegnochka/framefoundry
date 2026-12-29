import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface HeroLaunchRevealProps {
  productName?: string;
  tagline?: string;
  badgeText?: string;
  accentColor?: string;
  urlText?: string;
}

export const HeroLaunchReveal: React.FC<HeroLaunchRevealProps> = ({
  productName = "Frame Foundry",
  tagline = "Launch videos your coding agent can actually ship.",
  badgeText = "NOW SHIPPING · V2.0",
  accentColor = "#F59E0B",
  urlText = "framefoundrypc.com"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width * 1.15;

  const badgeProgress = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180 }
  });
  const titleProgress = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 130 }
  });
  const taglineProgress = interpolate(frame, [20, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const stageProgress = spring({
    frame: frame - 26,
    fps,
    config: { damping: 19, stiffness: 110 }
  });
  const pulse = 0.65 + Math.sin(frame / 9) * 0.35;
  const sweepX = interpolate(frame, [50, 150], [-40, 140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const floatY = Math.sin(frame / 20) * (unit * 0.7);
  const titleWords = productName.split(" ");

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
        padding: `${unit * 5}px`
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: `${unit * 6}px ${unit * 6}px`,
          maskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 35%, transparent 78%)"
        }}
      />

      {/* Controlled accent glow */}
      <div
        style={{
          position: "absolute",
          width: unit * 85,
          height: unit * 55,
          borderRadius: "9999px",
          background: `radial-gradient(circle, ${accentColor}29 0%, ${accentColor}08 45%, transparent 70%)`,
          top: isVertical ? "14%" : "4%",
          filter: "blur(24px)"
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: isVertical ? "92%" : "86%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: unit * 2.4
        }}
      >
        {/* Eyebrow pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: unit * 1.1,
            padding: `${unit * 0.8}px ${unit * 2.1}px`,
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.14)",
            backgroundColor: "rgba(24,24,27,0.88)",
            fontSize: Math.max(12, unit * 1.65),
            letterSpacing: "0.14em",
            fontWeight: 600,
            color: "#E4E4E7",
            transform: `translateY(${interpolate(badgeProgress, [0, 1], [16, 0])}px) scale(${interpolate(badgeProgress, [0, 1], [0.92, 1])})`,
            opacity: interpolate(badgeProgress, [0, 1], [0, 1])
          }}
        >
          <span
            style={{
              width: unit * 1.0,
              height: unit * 1.0,
              borderRadius: "9999px",
              backgroundColor: accentColor,
              boxShadow: `0 0 ${unit * 1.6}px ${accentColor}`,
              opacity: pulse
            }}
          />
          {badgeText}
        </div>

        {/* Kinetic split headline */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: `0 ${unit * 2.2}px`,
            fontSize: isVertical ? unit * 9.5 : unit * 8.6,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            textAlign: "center",
            overflow: "hidden",
            paddingBottom: unit * 0.6
          }}
        >
          {titleWords.map((word, index) => {
            const wordSpring = spring({
              frame: frame - 8 - index * 5,
              fps,
              config: { damping: 17, stiffness: 140 }
            });
            return (
              <span
                key={`${word}-${index}`}
                style={{
                  display: "inline-block",
                  transform: `translateY(${interpolate(wordSpring, [0, 1], [unit * 10, 0])}px)`,
                  opacity: interpolate(titleProgress, [0, 0.2], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp"
                  }),
                  color: index === titleWords.length - 1 && titleWords.length > 1 ? accentColor : "#FAFAFA"
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Tagline */}
        <p
          style={{
            margin: 0,
            maxWidth: "78%",
            textAlign: "center",
            fontSize: isVertical ? unit * 3.1 : unit * 2.75,
            lineHeight: 1.4,
            color: "#A1A1AA",
            opacity: taglineProgress,
            transform: `translateY(${interpolate(taglineProgress, [0, 1], [14, 0])}px)`
          }}
        >
          {tagline}
        </p>

        {/* Floating browser stage */}
        <div
          style={{
            marginTop: unit * 2.2,
            width: "100%",
            borderRadius: unit * 2.2,
            border: "1px solid rgba(255,255,255,0.12)",
            backgroundColor: "#111114",
            boxShadow: `0 ${unit * 3.5}px ${unit * 9}px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.03) inset`,
            overflow: "hidden",
            position: "relative",
            transform: `perspective(1200px) rotateX(${interpolate(stageProgress, [0, 1], [14, 2])}deg) translateY(${interpolate(stageProgress, [0, 1], [unit * 8, 0]) + floatY}px) scale(${interpolate(stageProgress, [0, 1], [0.92, 1])})`,
            opacity: interpolate(stageProgress, [0, 0.3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            })
          }}
        >
          {/* Specular sweep */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background: `linear-gradient(105deg, transparent ${sweepX - 18}%, rgba(255,255,255,0.06) ${sweepX}%, transparent ${sweepX + 18}%)`
            }}
          />

          {/* Browser chrome */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: `${unit * 1.4}px ${unit * 2.2}px`,
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              backgroundColor: "#141418"
            }}
          >
            <div style={{ display: "flex", gap: unit * 0.9 }}>
              {["#3F3F46", "#3F3F46", "#3F3F46"].map((dot, idx) => (
                <div
                  key={idx}
                  style={{
                    width: unit * 1.15,
                    height: unit * 1.15,
                    borderRadius: "9999px",
                    backgroundColor: dot
                  }}
                />
              ))}
            </div>
            <div
              style={{
                padding: `${unit * 0.45}px ${unit * 2.8}px`,
                borderRadius: unit * 0.8,
                backgroundColor: "#09090B",
                border: "1px solid rgba(255,255,255,0.07)",
                fontSize: Math.max(11, unit * 1.45),
                fontFamily: "monospace",
                color: "#71717A"
              }}
            >
              https://{urlText}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: unit * 0.7,
                fontSize: Math.max(11, unit * 1.35),
                color: "#10B981",
                fontWeight: 600
              }}
            >
              <span
                style={{
                  width: unit * 0.8,
                  height: unit * 0.8,
                  borderRadius: "9999px",
                  backgroundColor: "#10B981"
                }}
              />
              60fps
            </div>
          </div>

          {/* Stage body */}
          <div
            style={{
              padding: `${unit * 3.0}px`,
              display: "grid",
              gridTemplateColumns: isVertical ? "1fr" : "1.35fr 1fr",
              gap: unit * 2.4,
              alignItems: "stretch"
            }}
          >
            <div
              style={{
                borderRadius: unit * 1.4,
                border: "1px solid rgba(255,255,255,0.08)",
                background: `linear-gradient(145deg, ${accentColor}16 0%, rgba(24,24,27,0.85) 55%)`,
                padding: unit * 2.4,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: unit * 2.0
              }}
            >
              <div style={{ fontSize: unit * 1.4, letterSpacing: "0.1em", color: accentColor, fontWeight: 600 }}>
                AGENT PIPELINE
              </div>
              <div style={{ fontSize: unit * 2.9, fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.2 }}>
                From URL & brand tokens to studio trailer in 1 command.
              </div>
              <div style={{ display: "flex", gap: unit * 1.2 }}>
                <div
                  style={{
                    height: unit * 0.9,
                    flex: 1,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${interpolate(frame, [45, 130], [18, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                      height: "100%",
                      backgroundColor: accentColor,
                      borderRadius: 999
                    }}
                  />
                </div>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: unit * 1.4
              }}
            >
              {[
                { label: "EXPORT", value: "4K MP4" },
                { label: "FORMATS", value: "3 Ratios" },
                { label: "MOTION", value: "Spring" },
                { label: "INSTALL", value: "1 CLI" }
              ].map((stat, i) => {
                const cardOpacity = interpolate(frame, [48 + i * 7, 66 + i * 7], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp"
                });
                return (
                  <div
                    key={stat.label}
                    style={{
                      borderRadius: unit * 1.2,
                      border: "1px solid rgba(255,255,255,0.08)",
                      backgroundColor: "rgba(9,9,11,0.75)",
                      padding: unit * 1.6,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: unit * 0.4,
                      opacity: cardOpacity
                    }}
                  >
                    <span style={{ fontSize: unit * 1.2, color: "#71717A", letterSpacing: "0.08em" }}>
                      {stat.label}
                    </span>
                    <span style={{ fontSize: unit * 2.25, fontWeight: 700, color: "#FAFAFA" }}>
                      {stat.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
