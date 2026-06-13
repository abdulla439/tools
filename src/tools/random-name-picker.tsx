import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Shuffle } from "lucide-react";

export function RandomNamePicker() {
  const [names, setNames] = useState("Alice\nBob\nCharlie\nDana\nEve");
  const [picked, setPicked] = useState<string | null>(null);

  const pick = () => {
    const list = names.split("\n").map(s => s.trim()).filter(Boolean);
    if (!list.length) return setPicked(null);
    setPicked(list[Math.floor(Math.random() * list.length)]);
  };

  return (
    <div className="space-y-4">
      <Textarea value={names} onChange={e => setNames(e.target.value)} rows={8} placeholder="One name per line…" />
      <Button onClick={pick} className="bg-gradient-primary border-0 shadow-elegant hover:opacity-90">
        <Shuffle className="h-4 w-4 mr-2" /> Pick a winner
      </Button>
      {picked && (
        <div className="rounded-2xl bg-gradient-mesh p-8 text-center">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Winner</div>
          <div className="mt-2 text-4xl font-bold text-gradient">{picked}</div>
        </div>
      )}
    </div>
  );
}
