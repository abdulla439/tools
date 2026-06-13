import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

export function CharacterCounter() {
  const [text, setText] = useState("");
  const chars = [...text].length;
  const noSpace = [...text.replace(/\s/g, "")].length;
  return (
    <div className="space-y-4">
      <Textarea value={text} onChange={e => setText(e.target.value)} rows={10} placeholder="Paste text…" />
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border bg-card p-5 text-center">
          <div className="text-3xl font-bold text-gradient">{chars}</div>
          <div className="text-xs text-muted-foreground mt-1">With spaces</div>
        </div>
        <div className="rounded-xl border bg-card p-5 text-center">
          <div className="text-3xl font-bold text-gradient">{noSpace}</div>
          <div className="text-xs text-muted-foreground mt-1">Without spaces</div>
        </div>
      </div>
    </div>
  );
}
