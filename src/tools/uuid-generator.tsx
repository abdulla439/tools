import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CopyButton } from "@/components/copy-button";
import { RefreshCw } from "lucide-react";

function uuid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function UUIDGenerator() {
  const [count, setCount] = useState(5);
  const [list, setList] = useState<string[]>(() => Array.from({ length: 5 }, uuid));

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-3 flex-wrap">
        <div>
          <Label>Count</Label>
          <Input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))} className="mt-2 w-28" />
        </div>
        <Button onClick={() => setList(Array.from({ length: Math.min(100, Math.max(1, count)) }, uuid))} className="bg-gradient-primary border-0 shadow-elegant hover:opacity-90">
          <RefreshCw className="h-4 w-4 mr-2" /> Generate
        </Button>
        <CopyButton value={list.join("\n")} label="Copy all" />
      </div>
      <div className="rounded-xl border bg-muted/40 p-4 font-mono text-sm space-y-1 max-h-96 overflow-auto">
        {list.map((u, i) => (
          <div key={i} className="flex items-center justify-between gap-3 group">
            <span className="break-all">{u}</span>
            <CopyButton value={u} label="" />
          </div>
        ))}
      </div>
    </div>
  );
}
