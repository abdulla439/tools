import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AgeCalculator() {
  const today = new Date().toISOString().slice(0, 10);
  const [dob, setDob] = useState("");
  const [to, setTo] = useState(today);

  const result = useMemo(() => {
    if (!dob) return null;
    const a = new Date(dob);
    const b = new Date(to);
    if (b < a) return null;
    let y = b.getFullYear() - a.getFullYear();
    let m = b.getMonth() - a.getMonth();
    let d = b.getDate() - a.getDate();
    if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    const days = Math.floor((b.getTime() - a.getTime()) / 86400000);
    return { y, m, d, days, weeks: Math.floor(days / 7), months: y * 12 + m };
  }, [dob, to]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dob">Date of birth</Label>
          <Input id="dob" type="date" value={dob} onChange={e => setDob(e.target.value)} className="mt-2" />
        </div>
        <div>
          <Label htmlFor="to">Calculate age on</Label>
          <Input id="to" type="date" value={to} onChange={e => setTo(e.target.value)} className="mt-2" />
        </div>
      </div>
      {result && (
        <div className="rounded-xl bg-gradient-mesh p-6 text-center">
          <div className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-gradient">{result.y}</span> years <span className="text-gradient">{result.m}</span> months <span className="text-gradient">{result.d}</span> days
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <Stat label="Total months" value={result.months.toLocaleString()} />
            <Stat label="Total weeks" value={result.weeks.toLocaleString()} />
            <Stat label="Total days" value={result.days.toLocaleString()} />
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-card border p-3">
      <div className="text-lg font-semibold">{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </div>
  );
}
