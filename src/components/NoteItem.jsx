import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import NoteForm from "@/components/NoteForm";

export default function NoteItem({ note, onUpdate, onDelete, showPath }) {
  const when = note.createdAt.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
  const course = note.path.split(" / ").slice(-1)[0];
  return (
    <Card>
      <CardHeader>
        {showPath && note.path && <Badge className="w-fit max-w-full truncate" title={note.path}>{course}</Badge>}
        <CardTitle>{note.title}</CardTitle>
        <CardDescription>{when}</CardDescription>
      </CardHeader>
      <CardContent>
        {note.content && <p className="whitespace-pre-wrap break-words text-sm">{note.content}</p>}
        <div className="mt-4 flex gap-2">
          <Dialog>
            <DialogTrigger asChild><Button variant="outline" size="sm"><Pencil className="h-3.5 w-3.5" /> Edit</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Edit note</DialogTitle><DialogDescription>{note.path || "General note"}</DialogDescription></DialogHeader>
              <NoteForm initial={note} label="Save changes" onSave={(t, c) => onUpdate(note, t, c)} />
            </DialogContent>
          </Dialog>
          <Dialog>
            <DialogTrigger asChild><Button variant="ghost" size="sm" className="text-red-300"><Trash2 className="h-3.5 w-3.5" /> Delete</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Delete this note?</DialogTitle><DialogDescription>“{note.title}” will be removed for good.</DialogDescription></DialogHeader>
              <DialogFooter>
                <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                <DialogClose asChild><Button variant="destructive" onClick={() => onDelete(note.id)}>Delete</Button></DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
