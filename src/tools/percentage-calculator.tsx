import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function PercentageCalculator() {
  return (
    <Tabs defaultValue="of">
      <TabsList>
        <TabsTrigger value="of">% of</TabsTrigger>
        <TabsTrigger value="is">is what %</TabsTrigger>
        <TabsTrigger value="change">% change</TabsTrigger>
      </TabsList>
      <TabsContent value="of"><PctOf /></TabsContent>
      <TabsContent value="is"><PctIs /></TabsContent>
      <TabsContent value="change"><PctChange /></TabsContent>
    </Tabs>
  );
}

function Result({ value }: { value: string }) {
  return <div className="mt-4 rounded-xl bg-gradient-mesh p-5 text-center text-3xl font-bold text-gradient">{value}</div>;
}

function PctOf() {
  const [p, setP] = useState("20"), [n, setN] = useState("150");
  const r = parseFloat(p) && parseFloat(n) ? (parseFloat(p) / 100) * parseFloat(n) : null;
  return (
    <div className="space-y-3 mt-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Label>What is</Label>
        <Input value={p} onChange={e => setP(e.target.value)} className="w-24" /><span>%</span>
        <Label>of</Label>
        <Input value={n} onChange={e => setN(e.target.value)} className="w-32" />
      </div>
      {r != null && <Result value={r.toLocaleString()} />}
    </div>
  );
}
function PctIs() {
  const [a, setA] = useState("30"), [b, setB] = useState("120");
  const r = parseFloat(a) && parseFloat(b) ? (parseFloat(a) / parseFloat(b)) * 100 : null;
  return (
    <div className="space-y-3 mt-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Input value={a} onChange={e => setA(e.target.value)} className="w-24" />
        <Label>is what % of</Label>
        <Input value={b} onChange={e => setB(e.target.value)} className="w-32" />
      </div>
      {r != null && <Result value={`${r.toFixed(2)}%`} />}
    </div>
  );
}
function PctChange() {
  const [a, setA] = useState("100"), [b, setB] = useState("130");
  const an = parseFloat(a), bn = parseFloat(b);
  const r = an ? ((bn - an) / an) * 100 : null;
  return (
    <div className="space-y-3 mt-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Label>From</Label>
        <Input value={a} onChange={e => setA(e.target.value)} className="w-28" />
        <Label>to</Label>
        <Input value={b} onChange={e => setB(e.target.value)} className="w-28" />
      </div>
      {r != null && <Result value={`${r > 0 ? "+" : ""}${r.toFixed(2)}%`} />}
    </div>
  );
}
