import React from "react";
import { Composition } from "remotion";
import { WaldRevealFrame } from "./WaldRevealFrame";

export const Root: React.FC = () => (
  <Composition
    id="WaldRevealFrame"
    component={WaldRevealFrame}
    durationInFrames={1}
    fps={30}
    width={1080}
    height={1920}
  />
);
