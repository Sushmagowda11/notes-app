"use client";

import { Note } from "../app/page";

type Props = {
  note: Note;
  onDelete: (id: number) => void;
  onEdit: (note: Note) => void;
};

export default function NoteCard({ note, onDelete, onEdit }: Props) {
  return (
    <div
      className={`p-4 rounded-lg shadow-sm ${note.color} relative`}
    >
      <h3 className="font-semibold text-gray-800 mb-1">
        {note.title}
      </h3>

      <p className="text-sm text-gray-700 mb-2">
        {note.content}
      </p>

      <span className="text-xs text-gray-500">
        {note.createdAt}
      </span>

      <div className="absolute top-2 right-2 flex gap-2">
  <button
    onClick={() => onEdit(note)}
    title="Edit"
    className="p-1.5 rounded bg-white/70 hover:bg-white"
  >
    ✏️
  </button>

  <button
    onClick={() => onDelete(note.id)}
    title="Delete"
    className="p-1.5 rounded bg-white/70 hover:bg-white"
  >
    🗑️
  </button>
</div>
</div>
  );
}
