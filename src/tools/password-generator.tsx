import { useCallback, useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";
import { RefreshCw } from "lucide-react";

const SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  number: "0123456789",
  symbol: "!@#$%^&*()-_=+[]{};:,.<>?/",
};

export function PasswordGenerator() {
  const [len, setLen] = useState(16);
  const [opts, setOpts] = useState({ lower: true, upper: true, number: true, symbol: true });
  const [pwd, setPwd] = useState("");

  const generate = useCallback(() => {
    const pool = Object.entries(opts).filter(([, v]) => v).map(([k]) => SETS[k as keyof typeof SETS]).join("");
    if (!pool) return setPwd("");
    const arr = new Uint32Array(len);
    crypto.getRandomValues(arr);
    setPwd(Array.from(arr, n => pool[n % pool.length]).join(""));
  }, [len, opts]);

  useEffect(() => { generate(); }, [generate]);

  const strength = pwd.length >= 16 && Object.values(opts).filter(Boolean).length >= 3 ? "Strong" : pwd.length >= 12 ? "Good" : "Weak";
  const strengthColor = strength === "Strong" ? "text-emerald-500" : strength === "Good" ? "text-amber-500" : "text-rose-500";

  return (
    <div className="space-y-6">
      <div className="relative">
        <div className="rounded-xl border bg-muted/50 p-4 pr-32 font-mono text-lg break-all">{pwd || "—"}</div>
        <div className="absolute top-1/2 -translate-y-1/2 right-3 flex gap-2">
          <Button variant="ghost" size="icon" onClick={generate}><RefreshCw className="h-4 w-4" /></Button>
          <CopyButton value={pwd} />
        </div>
      </div>
      <div className="text-sm">Strength: <span className={`font-semibold ${strengthColor}`}>{strength}</span></div>

      <div>
        <Label>Length: {len}</Label>
        <input type="range" min={6} max={64} value={len} onChange={e => setLen(Number(e.target.value))} className="w-full mt-2 accent-[color:var(--color-primary)]" />
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {(Object.keys(SETS) as (keyof typeof SETS)[]).map(k => (
          <label key={k} className="flex items-center gap-3 rounded-lg border bg-card p-3 cursor-pointer hover:bg-muted/50 transition">
            <Checkbox checked={opts[k]} onCheckedChange={(v) => setOpts(o => ({ ...o, [k]: !!v }))} />
            <span className="capitalize text-sm">{k}case / {k === "symbol" ? "symbols" : k + "s"}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
