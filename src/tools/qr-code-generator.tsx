import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export function QRCodeGenerator() {
  const [text, setText] = useState("https://dailytools.app");
  const [size, setSize] = useState(280);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !text) return;
    QRCode.toCanvas(canvasRef.current, text, { width: size, margin: 2, errorCorrectionLevel: "M" }).catch(() => {});
  }, [text, size]);

  const download = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url; a.download = "qrcode.png"; a.click();
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 items-center">
      <div className="space-y-4">
        <div>
          <Label>Text or URL</Label>
          <Input value={text} onChange={e => setText(e.target.value)} className="mt-2" />
        </div>
        <div>
          <Label>Size: {size}px</Label>
          <input type="range" min={120} max={500} step={20} value={size} onChange={e => setSize(Number(e.target.value))} className="w-full mt-2 accent-[color:var(--color-primary)]" />
        </div>
        <Button onClick={download} className="bg-gradient-primary border-0 shadow-elegant hover:opacity-90">
          <Download className="h-4 w-4 mr-2" /> Download PNG
        </Button>
      </div>
      <div className="flex justify-center">
        <div className="rounded-2xl bg-white p-4 shadow-elegant">
          <canvas ref={canvasRef} />
        </div>
      </div>
    </div>
  );
}
