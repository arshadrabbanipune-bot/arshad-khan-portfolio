import type { DetailedHTMLProps, HTMLAttributes } from "react";

// Lets TypeScript accept Microsoft's <ms-store-badge> web component in JSX.
declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "ms-store-badge": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        productid: string;
        productname?: string;
        "window-mode"?: "direct" | "full";
        theme?: "dark" | "light" | "auto";
        animation?: "on" | "off";
        language?: string;
        cid?: string;
      };
    }
  }
}
