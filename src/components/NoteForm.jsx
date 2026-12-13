import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function NoteForm({ onSave, label = "Add note", initial }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [content, setContent] = useState(initial?.content || "");
  const [state, setState] = useState({ busy: false, msg: "", kind: "" });

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) return setState({ busy: false, kind: "destructive", msg: "Please write a title." });
    setState({ busy: true, msg: "", kind: "" });
    try {
      await onSave(title.trim(), content.trim());
      if (!initial) { setTitle(""); setContent(""); }
      setState({ busy: false, kind: "success", msg: initial ? "Note updated." : "Note saved." });
    } catch {
      setState({ busy: false, kind: "destructive", msg: "Could not save the note. Please try again." });
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-3" noValidate>
      <div>
        <label htmlFor="n-title" className="mb-1 block text-sm font-semibold">Title</label>
        <Input id="n-title" value={title} maxLength={150} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Chapter 3 summary" />
      </div>
      <div>
        <label htmlFor="n-content" className="mb-1 block text-sm font-semibold">Note</label>
        <Textarea id="n-content" value={content} maxLength={8000} onChange={(e) => setContent(e.target.value)} placeholder="Write your note here…" />
      </div>
      {state.msg && <Alert variant={state.kind}><AlertDescription>{state.msg}</AlertDescription></Alert>}
      <Button type="submit" disabled={state.busy} className="justify-self-start">
        <Plus className="h-4 w-4" /> {state.busy ? "Saving…" : label}
      </Button>
    </form>
  );
}
