"use client";

import React, { useEffect, useState } from "react";
import { Player } from "@remotion/player";
import {
  ASPECT_DIMENSIONS,
  type AspectRatioPreset
} from "@reelkit/templates";

export interface RemotionPreviewProps {
  component: React.ComponentType<Record<string, unknown>>;
  inputProps: Record<string, unknown>;
  durationInFrames: number;
  fps: number;
  aspectRatio?: AspectRatioPreset;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  className?: string;
}

export const RemotionPreview: React.FC<RemotionPreviewProps> = ({
  component,
  inputProps,
  durationInFrames,
  fps,
  aspectRatio = "16:9",
  controls = true,
  autoPlay = true,
  loop = true,
  className = ""
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const dims = ASPECT_DIMENSIONS[aspectRatio];

  if (!mounted) {
    return (
      <div
        className={`flex w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 font-mono text-xs text-zinc-500 ${className}`}
        style={{ aspectRatio: `${dims.width} / ${dims.height}` }}
      >
        Initializing Remotion stage...
      </div>
    );
  }

  return (
    <div
      className={`relative mx-auto w-full overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 ${className}`}
      style={{
        aspectRatio: `${dims.width} / ${dims.height}`,
        maxHeight: aspectRatio === "9:16" ? "560px" : undefined
      }}
    >
      <Player
        component={component}
        inputProps={inputProps}
        durationInFrames={durationInFrames}
        fps={fps}
        compositionWidth={dims.width}
        compositionHeight={dims.height}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        acknowledgeRemotionLicense
        style={{
          width: "100%",
          height: "100%"
        }}
      />
    </div>
  );
};
