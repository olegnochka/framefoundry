import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig
} from "remotion";

export interface BenchmarkBarRaceProps {
  productName?: string;
  chartTitle?: string;
  metricUnit?: string;
  winnerMultiplier?: string;
  accentColor?: string;
}

export const BenchmarkBarRace: React.FC<BenchmarkBarRaceProps> = ({
  productName = "Frame Foundry",
  chartTitle = "Launch Trailer Production Speed",
  metricUnit = "fps score",
  winnerMultiplier = "4.8× faster",
  accentColor = "#F59E0B"
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const unit = Math.min(width, height) / 100;

  const rows = [
    { name: productName, value: 96, winner: true },
    { name: "Manual After Effects", value: 38, winner: false },
    { name: "Generic AI Video", value: 29, winner: false },
    { name: "Screen Recording", value: 20, winner: false }
  ];

  const badgeIn = spring({
    frame: frame - 78,
    fps,
    config: { damping: 14, stiffness: 180 }
  });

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
      <div style={{ width: "100%", maxWidth: "86%", display: "flex", flexDirection: "column", gap: unit * 3.2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: unit * 1.6 }}>
          <div>
            <div style={{ fontSize: unit * 1.45, color: accentColor, letterSpacing: "0.14em", fontWeight: 700 }}>
              BENCHMARK
            </div>
            <div style={{ fontSize: unit * 4.5, fontWeight: 700, letterSpacing: "-0.03em", marginTop: unit * 0.5 }}>
              {chartTitle}
            </div>
          </div>
          <div
            style={{
              padding: `${unit * 0.9}px ${unit * 2.0}px`,
              borderRadius: 999,
              border: `1px solid ${accentColor}77`,
              backgroundColor: `${accentColor}1E`,
              color: accentColor,
              fontSize: unit * 1.9,
              fontWeight: 700,
              transform: `scale(${interpolate(badgeIn, [0, 1], [0.7, 1])})`,
              opacity: interpolate(badgeIn, [0, 1], [0, 1])
            }}
          >
            ★ {winnerMultiplier}
          </div>
        </div>

        <div
          style={{
            borderRadius: unit * 2.2,
            border: "1px solid rgba(255,255,255,0.1)",
            backgroundColor: "#111114",
            padding: unit * 3.6,
            display: "flex",
            flexDirection: "column",
            gap: unit * 2.6
          }}
        >
          {rows.map((row, idx) => {
            const p = spring({
              frame: frame - (12 + idx * 10),
              fps,
              config: { damping: 18, stiffness: 80 }
            });
            const barWidth = interpolate(p, [0, 1], [0, row.value], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp"
            });
            return (
              <div key={row.name} style={{ display: "flex", flexDirection: "column", gap: unit * 0.9 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: unit * 2.15,
                      fontWeight: row.winner ? 700 : 500,
                      color: row.winner ? "#FAFAFA" : "#A1A1AA"
                    }}
                  >
                    {row.name}
                  </span>
                  <span
                    style={{
                      fontSize: unit * 2.0,
                      fontFamily: "monospace",
                      fontVariantNumeric: "tabular-nums",
                      color: row.winner ? accentColor : "#71717A",
                      fontWeight: 700
                    }}
                  >
                    {Math.round(barWidth)} {metricUnit}
                  </span>
                </div>
                <div
                  style={{
                    height: unit * 3.2,
                    borderRadius: unit * 0.9,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    overflow: "hidden"
                  }}
                >
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: "100%",
                      borderRadius: unit * 0.9,
                      background: row.winner
                        ? `linear-gradient(90deg, ${accentColor}CC 0%, ${accentColor} 100%)`
                        : "#27272A",
                      boxShadow: row.winner ? `0 0 ${unit * 2.2}px ${accentColor}55` : "none"
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
