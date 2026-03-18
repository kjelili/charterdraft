import React from "react";
import { Composition } from "remotion";
import { DraftsmanDemo } from "./scenes/DraftsmanDemo";

export const Root = () => {
  return (
    <Composition
      id="DraftsmanDemo"
      component={DraftsmanDemo}
      durationInFrames={450}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
