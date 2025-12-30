"use client";

import { useState } from "react";
import Header from "../components/Header";
import NoteForm from "../components/NoteForm";
import NotesList from "../components/NotesList";

export type Note = {
  id: number;
  title: string;
  content: string;
  color: string;
  createdAt: string;
};

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const addNote = (title: string, content: string, color: string) => {
    setNotes((prev) => [
      {
        id: Date.now(),
        title,
        content,
        color,
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const updateNote = (
    id: number,
    title: string,
    content: string,
    color: string
  ) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, title, content, color } : note
      )
    );
    setEditingNote(null);
  };

  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />

      <section className="max-w-4xl mx-auto p-6">
        <div className="p-5 mb-8 rounded-xl bg-white/60 backdrop-blur shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-indigo-700">
            {editingNote ? "Edit Note" : "Add a New Note"}
          </h2>

          <NoteForm
            onAdd={addNote}
            onUpdate={updateNote}
            editingNote={editingNote}
            onCancel={() => setEditingNote(null)}
          />
        </div>

        <h2 className="text-lg font-semibold mb-4 text-gray-700">
          Your Notes
        </h2>

        <NotesList
          notes={notes}
          onDelete={deleteNote}
          onEdit={setEditingNote}
        />
      </section>
    </main>
  );
}
