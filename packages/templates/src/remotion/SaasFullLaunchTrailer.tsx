import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface SaasFullLaunchTrailerProps {
  productName?: string;
  tagline?: string;
  hookText?: string;
  painText?: string;
  solutionText?: string;
  ctaUrl?: string;
  accentColor?: string;
}

export const SaasFullLaunchTrailer: React.FC<SaasFullLaunchTrailerProps> = ({
  productName = "Frame Foundry",
  tagline = "Your product deserves a cinema-grade launch.",
  hookText = "Static screenshots don't convert.",
  painText = "Agencies charge $5,000 and take 3 weeks.",
  solutionText = "Ship a 60fps trailer from code in minutes.",
  ctaUrl = "framefoundrypc.com",
  accentColor = "#F59E0B"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width * 1.15;

  const progressPct = interpolate(frame, [0, 360], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  const sceneLabel =
    frame < 65
      ? "01 · HOOK"
      : frame < 130
        ? "02 · CONTRAST"
        : frame < 215
          ? "03 · DEMO"
          : frame < 290
            ? "04 · FEATURES"
            : "05 · LAUNCH";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#09090B",
        color: "#FAFAFA",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        overflow: "hidden"
      }}
    >
      {/* Top timeline chrome */}
      <div
        style={{
          position: "absolute",
          top: unit * 3.5,
          left: unit * 5,
          right: unit * 5,
          zIndex: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: unit * 1.35,
          fontFamily: "monospace",
          color: "#71717A"
        }}
      >
        <span>{productName.toUpperCase()}</span>
        <span style={{ color: accentColor }}>{sceneLabel}</span>
      </div>

      {/* Scene 1: Bold Hook (0-65) */}
      <Sequence from={0} durationInFrames={65}>
        <TrailerHookScene hookText={hookText} accentColor={accentColor} unit={unit} />
      </Sequence>

      {/* Scene 2: Old vs New Split (65-130) */}
      <Sequence from={65} durationInFrames={65}>
        <TrailerContrastScene
          painText={painText}
          solutionText={solutionText}
          accentColor={accentColor}
          unit={unit}
          isVertical={isVertical}
        />
      </Sequence>

      {/* Scene 3: Zoomed Interactive Stage (130-215) */}
      <Sequence from={130} durationInFrames={85}>
        <TrailerStageScene
          productName={productName}
          tagline={tagline}
          accentColor={accentColor}
          unit={unit}
        />
      </Sequence>

      {/* Scene 4: 3 Rapid Feature Beats (215-290) */}
      <Sequence from={215} durationInFrames={75}>
        <TrailerFeaturesScene accentColor={accentColor} unit={unit} isVertical={isVertical} />
      </Sequence>

      {/* Scene 5: Outro Brand + CTA (290-360) */}
      <Sequence from={290} durationInFrames={70}>
        <TrailerOutroScene
          productName={productName}
          ctaUrl={ctaUrl}
          accentColor={accentColor}
          unit={unit}
        />
      </Sequence>

      {/* Bottom progress rail */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: Math.max(4, unit * 0.55),
          backgroundColor: "rgba(255,255,255,0.08)",
          zIndex: 20
        }}
      >
        <div
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: accentColor
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const TrailerHookScene: React.FC<{ hookText: string; accentColor: string; unit: number }> = ({
  hookText,
  accentColor,
  unit
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 16, stiffness: 150 } });
  const fadeOut = interpolate(frame, [52, 65], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 6,
        opacity: fadeOut
      }}
    >
      <div
        style={{
          position: "absolute",
          width: unit * 70,
          height: unit * 70,
          borderRadius: 9999,
          background: `radial-gradient(circle, ${accentColor}26 0%, transparent 65%)`,
          filter: "blur(32px)"
        }}
      />
      <div
        style={{
          position: "relative",
          textAlign: "center",
          fontSize: unit * 8.2,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          lineHeight: 1.05,
          maxWidth: "85%",
          transform: `translateY(${interpolate(p, [0, 1], [unit * 6, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
          opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }}
      >
        {hookText}
      </div>
    </AbsoluteFill>
  );
};

const TrailerContrastScene: React.FC<{
  painText: string;
  solutionText: string;
  accentColor: string;
  unit: number;
  isVertical: boolean;
}> = ({ painText, solutionText, accentColor, unit, isVertical }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftIn = spring({ frame, fps, config: { damping: 17, stiffness: 140 } });
  const rightIn = spring({ frame: frame - 16, fps, config: { damping: 16, stiffness: 145 } });
  const fadeOut = interpolate(frame, [52, 65], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 6,
        opacity: fadeOut
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "86%",
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "1fr 1fr",
          gap: unit * 2.5
        }}
      >
        <div
          style={{
            padding: unit * 4,
            borderRadius: unit * 2.2,
            border: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#121215",
            transform: `translateX(${interpolate(leftIn, [0, 1], [-unit * 5, 0])}px)`,
            opacity: interpolate(leftIn, [0, 0.4], [0, 0.68], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }}
        >
          <div style={{ fontSize: unit * 1.45, color: "#EF4444", fontWeight: 700, letterSpacing: "0.12em" }}>
            BEFORE
          </div>
          <div style={{ fontSize: unit * 3.8, fontWeight: 600, marginTop: unit * 1.4, color: "#A1A1AA", lineHeight: 1.2 }}>
            {painText}
          </div>
        </div>

        <div
          style={{
            padding: unit * 4,
            borderRadius: unit * 2.2,
            border: `1px solid ${accentColor}80`,
            background: `linear-gradient(145deg, ${accentColor}1E 0%, #111114 70%)`,
            transform: `translateX(${interpolate(rightIn, [0, 1], [unit * 5, 0])}px)`,
            opacity: interpolate(rightIn, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }}
        >
          <div style={{ fontSize: unit * 1.45, color: accentColor, fontWeight: 700, letterSpacing: "0.12em" }}>
            AFTER
          </div>
          <div style={{ fontSize: unit * 3.8, fontWeight: 700, marginTop: unit * 1.4, color: "#FAFAFA", lineHeight: 1.2 }}>
            {solutionText}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TrailerStageScene: React.FC<{
  productName: string;
  tagline: string;
  accentColor: string;
  unit: number;
}> = ({ productName, tagline, accentColor, unit }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stageIn = spring({ frame, fps, config: { damping: 18, stiffness: 115 } });
  const panScale = interpolate(frame, [0, 85], [0.96, 1.07], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [72, 85], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: unit * 5.5,
        opacity: fadeOut
      }}
    >
      <div
        style={{
          width: "84%",
          borderRadius: unit * 2.4,
          border: "1px solid rgba(255,255,255,0.14)",
          backgroundColor: "#111114",
          overflow: "hidden",
          boxShadow: `0 ${unit * 4}px ${unit * 10}px rgba(0,0,0,0.7)`,
          transform: `perspective(1200px) rotateX(${interpolate(stageIn, [0, 1], [10, 0])}deg) scale(${panScale})`
        }}
      >
        <div
          style={{
            padding: `${unit * 1.4}px ${unit * 2.4}px`,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            backgroundColor: "#16161B",
            display: "flex",
            justifyContent: "space-between",
            fontSize: unit * 1.35,
            fontFamily: "monospace",
            color: "#A1A1AA"
          }}
        >
          <span>{productName} Studio</span>
          <span style={{ color: "#10B981" }}>● LIVE PREVIEW</span>
        </div>
        <div style={{ padding: unit * 3.8, display: "flex", flexDirection: "column", gap: unit * 2.5 }}>
          <div style={{ fontSize: unit * 3.6, fontWeight: 700, letterSpacing: "-0.03em" }}>{tagline}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: unit * 1.8 }}>
            {["16:9 Launch", "1:1 Social", "9:16 Reels"].map((ratio, i) => (
              <div
                key={ratio}
                style={{
                  padding: unit * 2,
                  borderRadius: unit * 1.3,
                  border: `1px solid ${i === 0 ? accentColor : "rgba(255,255,255,0.08)"}`,
                  backgroundColor: i === 0 ? `${accentColor}16` : "#0B0B0E",
                  fontSize: unit * 2,
                  fontWeight: 600,
                  textAlign: "center"
                }}
              >
                {ratio}
              </div>
            ))}
          </div>
          <div
            style={{
              height: unit * 1.4,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.08)",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: `${interpolate(frame, [10, 70], [15, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                height: "100%",
                backgroundColor: accentColor,
                borderRadius: 999
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TrailerFeaturesScene: React.FC<{ accentColor: string; unit: number; isVertical: boolean }> = ({
  accentColor,
  unit,
  isVertical
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beats = [
    { label: "01", title: "Zod-Typed Props", sub: "Safe agent customization" },
    { label: "02", title: "shadcn Registry", sub: "Install straight to src/" },
    { label: "03", title: "MCP Ready", sub: "Zero-touch generation" }
  ];
  const fadeOut = interpolate(frame, [62, 75], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: unit * 5, opacity: fadeOut }}>
      <div
        style={{
          width: "86%",
          display: "grid",
          gridTemplateColumns: isVertical ? "1fr" : "repeat(3, 1fr)",
          gap: unit * 2.2
        }}
      >
        {beats.map((b, i) => {
          const p = spring({ frame: frame - i * 11, fps, config: { damping: 14, stiffness: 180 } });
          return (
            <div
              key={b.label}
              style={{
                padding: unit * 3.2,
                borderRadius: unit * 2,
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "#111114",
                transform: `translateY(${interpolate(p, [0, 1], [unit * 6, 0])}px)`,
                opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              }}
            >
              <div style={{ fontSize: unit * 1.5, fontFamily: "monospace", color: accentColor }}>{b.label}</div>
              <div style={{ fontSize: unit * 3.1, fontWeight: 700, marginTop: unit * 1.2, letterSpacing: "-0.02em" }}>
                {b.title}
              </div>
              <div style={{ fontSize: unit * 1.75, color: "#A1A1AA", marginTop: unit * 0.7 }}>{b.sub}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const TrailerOutroScene: React.FC<{
  productName: string;
  ctaUrl: string;
  accentColor: string;
  unit: number;
}> = ({ productName, ctaUrl, accentColor, unit }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 15, stiffness: 150 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: unit * 6 }}>
      <div
        style={{
          position: "absolute",
          width: unit * 72,
          height: unit * 72,
          borderRadius: 9999,
          background: `radial-gradient(circle, ${accentColor}30 0%, transparent 65%)`,
          filter: "blur(36px)"
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: unit * 2.4,
          transform: `scale(${interpolate(p, [0, 1], [0.88, 1])})`,
          opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        }}
      >
        <div style={{ fontSize: unit * 9.5, fontWeight: 800, letterSpacing: "-0.045em" }}>
          {productName}
        </div>
        <div
          style={{
            padding: `${unit * 1.4}px ${unit * 3.4}px`,
            borderRadius: 999,
            backgroundColor: accentColor,
            color: "#09090B",
            fontSize: unit * 2.4,
            fontWeight: 800
          }}
        >
          {ctaUrl} →
        </div>
      </div>
    </AbsoluteFill>
  );
};
