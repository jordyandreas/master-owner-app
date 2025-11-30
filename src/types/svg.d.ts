// src/types/svg.d.ts
declare module "*.svg" {
  import type { FunctionComponent, SVGProps } from "react";
  import type { ViewProps } from "react-native";
  const content: FunctionComponent<
    SVGProps<SVGElement> & {
      width?: number | string;
      height?: number | string;
      fill?: string;
    } & ViewProps
  >;
  export default content;
}
