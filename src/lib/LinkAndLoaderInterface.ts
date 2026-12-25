import { ElementType } from "react";

export interface LinkAndLoader {
  text: string;
  loader: ElementType;
}

export type SectionLinks = Map<string, LinkAndLoader>;
