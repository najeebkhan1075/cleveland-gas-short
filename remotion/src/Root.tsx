import React from "react";
import { Composition } from "remotion";
import { ClevelandGasShort, CLEVELAND_GAS_FRAMES } from "./videos/cleveland-gas/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="ClevelandGasShort" component={ClevelandGasShort} durationInFrames={CLEVELAND_GAS_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
