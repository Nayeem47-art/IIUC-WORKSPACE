import { useEffect, useState } from "react";
import {
  collection, query, where, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { packTitle, parseTitle } from "@/lib/catalogue";

// One collection: "notes". Fields: title, content, userId, createdAt.
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!db || !uid) return;
    const q = query(collection(db, "notes"), where("userId", "==", uid));
    return onSnapshot(q, (snap) => {
      const rows = snap.docs.map((d) => {
        const data = d.data({ serverTimestamps: "estimate" });
        const { path, title } = parseTitle(data.title);
        return { id: d.id, path, title, content: data.content, createdAt: data.createdAt?.toDate?.() || new Date() };
      });
      rows.sort((a, b) => b.createdAt - a.createdAt);
      setNotes(rows); setLoading(false); setError("");
    }, () => { setError("Could not load notes. Check your connection and Firestore rules."); setLoading(false); });
  }, [uid]);

  const addNote = (path, title, content) =>
    addDoc(collection(db, "notes"), { title: packTitle(path, title), content, userId: uid, createdAt: serverTimestamp() });
  const updateNote = (n, title, content) =>
    updateDoc(doc(db, "notes", n.id), { title: packTitle(n.path, title), content });
  const removeNote = (id) => deleteDoc(doc(db, "notes", id));

  return { notes, loading, error, addNote, updateNote, removeNote };
}
