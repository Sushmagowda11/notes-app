"use client";

import { Note } from "../app/page";
import NoteCard from "./NoteCard";

type Props = {
  notes: Note[];
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
};

export default function NotesList({ notes, onDelete, onEdit }: Props) {
  if (notes.length === 0) {
    return (
      <p className="text-gray-500 text-sm text-center">
        No notes yet
      </p>
    );
  }

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
