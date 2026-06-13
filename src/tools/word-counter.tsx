import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";

export function WordCounter() {
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const sentences = trimmed ? (trimmed.match(/[.!?]+/g) || []).length || 1 : 0;
    const paragraphs = trimmed ? trimmed.split(/\n+/).filter(Boolean).length : 0;
    const minutes = Math.max(1, Math.ceil(words / 225));
    return { words, chars, charsNoSpace, sentences, paragraphs, minutes };
  }, [text]);

  return (
    <div className="space-y-4">
      <Textarea value={text} onChange={e => setText(e.target.value)} rows={10} placeholder="Start typing or paste your text…" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          ["Words", stats.words], ["Characters", stats.chars], ["No spaces", stats.charsNoSpace],
          ["Sentences", stats.sentences], ["Paragraphs", stats.paragraphs], ["Reading time", `${stats.minutes} min`],
        ].map(([l, v]) => (
          <div key={l as string} className="rounded-xl border bg-card p-4 text-center">
            <div className="text-2xl font-bold text-gradient">{v}</div>
            <div className="text-xs text-muted-foreground mt-1">{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
