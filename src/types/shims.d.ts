declare module "lucide-react" {
  import * as React from "react";
  export const Plus: React.FC<{ size?: number; color?: string }>;
  export const Download: React.FC<{ size?: number; color?: string }>;
  export const ChevronDown: React.FC<{ size?: number; color?: string }>;
  export const ChevronRight: React.FC<{ size?: number; color?: string }>;
  export const Trash2: React.FC<{ size?: number; color?: string }>;
  export const GripVertical: React.FC<{ size?: number; color?: string }>;
}

declare module "html-to-image" {
  export function toPng(node: HTMLElement, options?: { cacheBust?: boolean; pixelRatio?: number }): Promise<string>;
}

declare module "jspdf" {
  export default class jsPDF {
    constructor(options?: { orientation?: string; unit?: string; format?: string });
    internal: { pageSize: { getWidth(): number; getHeight(): number } };
    addImage(imageData: string, format: string, x: number, y: number, width: number, height: number, alias?: string, compression?: string): void;
    save(filename?: string): void;
  }
}

declare module "@react-pdf/renderer";


