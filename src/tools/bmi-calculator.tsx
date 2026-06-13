import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function BMICalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [h, setH] = useState("");
  const [w, setW] = useState("");

  const bmi = useMemo(() => {
    const hn = parseFloat(h), wn = parseFloat(w);
    if (!hn || !wn) return null;
    const v = unit === "metric" ? wn / Math.pow(hn / 100, 2) : (wn / (hn * hn)) * 703;
    return v;
  }, [h, w, unit]);

  const cat = bmi == null ? null : bmi < 18.5 ? { label: "Underweight", color: "text-blue-500" } :
              bmi < 25 ? { label: "Normal weight", color: "text-emerald-500" } :
              bmi < 30 ? { label: "Overweight", color: "text-amber-500" } :
              { label: "Obese", color: "text-rose-500" };

  return (
    <div className="space-y-6">
      <Tabs value={unit} onValueChange={(v) => setUnit(v as "metric" | "imperial")}>
        <TabsList>
          <TabsTrigger value="metric">Metric (cm / kg)</TabsTrigger>
          <TabsTrigger value="imperial">Imperial (in / lb)</TabsTrigger>
        </TabsList>
        <TabsContent value="metric" />
        <TabsContent value="imperial" />
      </Tabs>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label>Height ({unit === "metric" ? "cm" : "in"})</Label>
          <Input type="number" value={h} onChange={e => setH(e.target.value)} placeholder={unit === "metric" ? "175" : "69"} className="mt-2" />
        </div>
        <div>
          <Label>Weight ({unit === "metric" ? "kg" : "lb"})</Label>
          <Input type="number" value={w} onChange={e => setW(e.target.value)} placeholder={unit === "metric" ? "70" : "154"} className="mt-2" />
        </div>
      </div>
      {bmi != null && cat && (
        <div className="rounded-xl bg-gradient-mesh p-6 text-center">
          <div className="text-5xl font-bold text-gradient">{bmi.toFixed(1)}</div>
          <div className={`mt-2 font-semibold ${cat.color}`}>{cat.label}</div>
          <p className="mt-3 text-sm text-muted-foreground">Healthy BMI range: 18.5 – 24.9</p>
        </div>
      )}
    </div>
  );
}
