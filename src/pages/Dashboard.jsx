import { Link } from "react-router-dom";
import { Building2, NotebookPen, BookOpen, Clock } from "lucide-react";
import PageHeading from "@/components/PageHeading";
import SummaryCard from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";
import { stats } from "@/lib/catalogue";

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const latest = notes[0];
  const courses = new Set(notes.filter((n) => n.path).map((n) => n.path)).size;
  const name = user.email.split("@")[0];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8 flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold">
        <Building2 className="h-4 w-4 text-primary" /> International Islamic University, Chattogram
      </div>
      <PageHeading title={`Welcome, ${name}`} subtitle="Your private campus workspace. Only you can see your notes." />
      {error && <Alert variant="destructive" className="mb-4"><AlertDescription>{error}</AlertDescription></Alert>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <SummaryCard icon={NotebookPen} label="Your notes" value={loading ? "…" : notes.length} hint={`${courses} course${courses === 1 ? "" : "s"} with notes`} />
        <SummaryCard icon={Clock} label="Latest note" value={latest ? latest.createdAt.toLocaleDateString([], { month: "short", day: "numeric" }) : "—"} hint={latest ? latest.title : "No notes yet"} />
        <SummaryCard icon={BookOpen} label="Course catalogue" value={stats.courses} hint={`${stats.departments} departments, ${stats.faculties} faculty groups`} />
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent notes</CardTitle>
          <CardDescription>Your newest three notes</CardDescription>
        </CardHeader>
        <CardContent>
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">You have no notes yet. Open My Notes, choose a course, and write your first one.</p>
          ) : (
            <ul className="grid gap-2">
              {notes.slice(0, 3).map((n) => (
                <li key={n.id} className="rounded-md bg-secondary px-3 py-2 text-sm">
                  <span className="font-semibold">{n.title}</span>
                  {n.path && <span className="block truncate text-xs text-muted-foreground">{n.path}</span>}
                </li>
              ))}
            </ul>
          )}
          <Button asChild className="mt-4"><Link to="/notes">Open My Notes</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}
