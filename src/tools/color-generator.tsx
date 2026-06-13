import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { RefreshCw } from "lucide-react";

function randHex() {
  return "#" + Array.from({ length: 6 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
}
function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHsl({ r, g, b }: { r: number; g: number; b: number }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function ColorGenerator() {
  const [color, setColor] = useState(randHex);
  const rgb = hexToRgb(color);
  const hsl = rgbToHsl(rgb);
  return (
    <div className="space-y-6">
      <div className="rounded-2xl shadow-elegant h-48 flex items-center justify-center text-3xl font-mono font-bold" style={{ backgroundColor: color, color: hsl.l > 60 ? "#000" : "#fff" }}>
        {color.toUpperCase()}
      </div>
      <div className="flex gap-2 justify-center">
        <Button onClick={() => setColor(randHex())} className="bg-gradient-primary border-0 shadow-elegant hover:opacity-90">
          <RefreshCw className="h-4 w-4 mr-2" /> Generate
        </Button>
      </div>
      <div className="grid sm:grid-cols-3 gap-3">
        <ColorRow label="HEX" value={color.toUpperCase()} />
        <ColorRow label="RGB" value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
        <ColorRow label="HSL" value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
      </div>
    </div>
  );
}

function ColorRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-card p-4 flex items-center justify-between gap-3">
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="font-mono text-sm font-medium">{value}</div>
      </div>
      <CopyButton value={value} label="" />
    </div>
  );
}
