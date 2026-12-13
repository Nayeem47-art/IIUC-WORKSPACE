import { useMemo, useState } from "react";
import { ChevronRight, StickyNote } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import catalogue from "@/data/catalogue";
import { makePath } from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const Count = ({ n }) => (n ? <Badge className="ml-auto shrink-0">{n}</Badge> : null);
const sum = (counts, prefix) => Object.entries(counts).reduce((a, [p, n]) => a + (p.startsWith(prefix + " / ") ? n : 0), 0);

// Defined outside Tree so open/closed folders keep their state when you pick a course.
const Leaf = ({ path, name, counts, sel, setSel }) => (
  <li>
    <button type="button" onClick={() => setSel(path)} aria-current={sel === path}
      className={cn("flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm hover:bg-secondary", sel === path && "bg-primary/15 font-semibold text-primary")}>
      <span className="min-w-0 break-words">{name}</span><Count n={counts[path]} />
    </button>
  </li>
);
const Node = ({ title, count, children, level }) => (
  <details className="group">
    <summary className={cn("flex cursor-pointer list-none items-center gap-1.5 rounded px-2 py-1.5 hover:bg-secondary", level === 0 ? "font-semibold" : "text-sm")}>
      <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" />
      <span className="min-w-0 break-words">{title}</span><Count n={count} />
    </summary>
    <div className="ml-3 border-l border-border pl-2">{children}</div>
  </details>
);

// Faculty > Department > Semester > Course
function Tree({ counts, sel, setSel }) {
  const lp = { counts, sel, setSel };
  return (
    <div className="grid gap-0.5">
      {catalogue.map((f) => (
        <Node key={f.name} level={0} title={f.name} count={sum(counts, f.name)}>
          {f.departments.map((d) => {
            const dp = makePath(f.name, d.name);
            return (
              <Node key={d.name} level={1} title={d.name} count={sum(counts, dp)}>
                {d.notes.map((t, i) => <p key={i} className="px-2 py-1 text-xs italic text-muted-foreground">{t}</p>)}
                {d.semesters.map((s) => {
                  const sp = makePath(dp, s.label);
                  return (
                    <Node key={s.label} level={2} title={s.label} count={sum(counts, sp)}>
                      {s.note && <p className="px-2 py-1 text-xs italic text-muted-foreground">{s.note}</p>}
                      <ul className="grid gap-0.5">
                        {s.courses.map((c) => c.options ? (
                          <li key={c.name} className="mt-1">
                            <p className="px-2 text-xs font-semibold text-muted-foreground">{c.name}</p>
                            <ul className="ml-2 grid gap-0.5 border-l border-border pl-1">
                              {c.options.map((o) => <Leaf key={o} path={makePath(sp, o)} name={o} {...lp} />)}
                            </ul>
                          </li>
                        ) : <Leaf key={c.name} path={makePath(sp, c.name)} name={c.name} {...lp} />)}
                      </ul>
                    </Node>
                  );
                })}
              </Node>
            );
          })}
        </Node>
      ))}
    </div>
  );
}

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error, addNote, updateNote, removeNote } = useNotes(user.uid);
  const [sel, setSel] = useState(null); // null = all notes, "" = general, else a course path
  const [q, setQ] = useState("");

  const counts = useMemo(() => notes.reduce((m, n) => ({ ...m, [n.path]: (m[n.path] || 0) + 1 }), {}), [notes]);
  const shown = notes.filter((n) => (sel === null || n.path === sel) && (n.title + n.content).toLowerCase().includes(q.toLowerCase()));
  const crumbs = sel ? sel.split(" / ") : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageHeading title="My Notes" subtitle="Pick a course from your department, then add notes for it. Notes are private to your account." />
      {error && <Alert variant="destructive" className="mb-4"><AlertDescription>{error}</AlertDescription></Alert>}
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <Card className="h-fit lg:sticky lg:top-24">
          <CardHeader><CardTitle>Courses</CardTitle><CardDescription>Faculty → Department → Semester → Course</CardDescription></CardHeader>
          <CardContent>
            <div className="mb-2 grid gap-0.5">
              <button type="button" onClick={() => setSel(null)} className={cn("flex items-center rounded px-2 py-1.5 text-left text-sm font-semibold hover:bg-secondary", sel === null && "bg-primary/15 text-primary")}>All my notes<Count n={notes.length} /></button>
              <button type="button" onClick={() => setSel("")} className={cn("flex items-center rounded px-2 py-1.5 text-left text-sm font-semibold hover:bg-secondary", sel === "" && "bg-primary/15 text-primary")}>General (no course)<Count n={counts[""]} /></button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto pr-1"><Tree counts={counts} sel={sel} setSel={setSel} /></div>
          </CardContent>
        </Card>

        <div className="grid min-w-0 content-start gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{sel === null ? "All notes" : sel === "" ? "General notes" : crumbs[crumbs.length - 1]}</CardTitle>
              {sel && <CardDescription className="break-words">{crumbs.slice(0, -1).join(" › ")}</CardDescription>}
            </CardHeader>
            <CardContent>
              {sel === null ? (
                <p className="text-sm text-muted-foreground">Choose a course on the left to add a note for it, or pick “General” for a note without a course.</p>
              ) : (
                <NoteForm key={sel} onSave={(t, c) => addNote(sel, t, c)} />
              )}
            </CardContent>
          </Card>

          <input aria-label="Search notes" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notes…"
            className="h-10 w-full rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />

          {loading ? <p className="text-sm text-muted-foreground">Loading notes…</p>
            : shown.length === 0 ? (
              <div className="grid place-items-center gap-2 rounded-lg border border-dashed border-border py-12 text-center text-muted-foreground">
                <StickyNote className="h-8 w-8" /><p>No notes here yet.</p>
              </div>
            ) : shown.map((n) => (
              <NoteItem key={n.id} note={n} showPath={sel === null} onUpdate={updateNote} onDelete={removeNote} />
            ))}
        </div>
      </div>
    </div>
  );
}
