import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/copy-button";

const transforms: { label: string; fn: (s: string) => string }[] = [
  { label: "UPPERCASE", fn: s => s.toUpperCase() },
  { label: "lowercase", fn: s => s.toLowerCase() },
  { label: "Title Case", fn: s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase()) },
  { label: "Sentence case", fn: s => s.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, c => c.toUpperCase()) },
  { label: "camelCase", fn: s => s.toLowerCase().replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
  { label: "snake_case", fn: s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") },
  { label: "kebab-case", fn: s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") },
];

export function TextCaseConverter() {
  const [text, setText] = useState("");
  return (
    <div className="space-y-4">
      <Textarea value={text} onChange={e => setText(e.target.value)} rows={6} placeholder="Type or paste text…" />
      <div className="flex flex-wrap gap-2">
        {transforms.map(t => (
          <Button key={t.label} variant="outline" size="sm" onClick={() => setText(t.fn(text))}>{t.label}</Button>
        ))}
      </div>
      {text && <div className="flex justify-end"><CopyButton value={text} /></div>}
    </div>
  );
}
