"use client";

import React from "react";
import { getTemplateBySlug } from "@reelkit/templates";
import { RemotionPreview } from "./RemotionPreview";

export const HeroStagePreview: React.FC = () => {
  const tpl = getTemplateBySlug("hero-launch-reveal");
  if (!tpl) return null;
  return (
    <RemotionPreview
      component={tpl.component}
      inputProps={tpl.defaultProps}
      durationInFrames={tpl.durationInFrames}
      fps={tpl.fps}
      aspectRatio="16:9"
      controls
      autoPlay
      loop
      className="shadow-2xl shadow-black/60"
    />
  );
};
