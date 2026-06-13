import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoanCalculator() {
  const [amount, setAmount] = useState("250000");
  const [rate, setRate] = useState("6.5");
  const [years, setYears] = useState("30");

  const result = useMemo(() => {
    const P = parseFloat(amount), R = parseFloat(rate) / 100 / 12, N = parseFloat(years) * 12;
    if (!P || !R || !N) return null;
    const M = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    return { monthly: M, total: M * N, interest: M * N - P };
  }, [amount, rate, years]);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <div><Label>Loan amount ($)</Label><Input type="number" value={amount} onChange={e => setAmount(e.target.value)} className="mt-2" /></div>
        <div><Label>Interest rate (%)</Label><Input type="number" step="0.01" value={rate} onChange={e => setRate(e.target.value)} className="mt-2" /></div>
        <div><Label>Term (years)</Label><Input type="number" value={years} onChange={e => setYears(e.target.value)} className="mt-2" /></div>
      </div>
      {result && (
        <div className="rounded-xl bg-gradient-mesh p-6">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Monthly payment</div>
            <div className="text-5xl font-bold text-gradient mt-1">${result.monthly.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg bg-card border p-4">
              <div className="text-xs text-muted-foreground">Total interest</div>
              <div className="font-semibold text-lg mt-1">${result.interest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
            <div className="rounded-lg bg-card border p-4">
              <div className="text-xs text-muted-foreground">Total paid</div>
              <div className="font-semibold text-lg mt-1">${result.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
