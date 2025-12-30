"use client";

import { useEffect, useState } from "react";

export type Note = {
  id: number;
  title: string;
  content: string;
  color: string; // this will be the Tailwind bg color class like "bg-yellow-300"
};

type Props = {
  onAdd: (title: string, content: string, color: string) => void;
  onUpdate: (id: number, title: string, content: string, color: string) => void;
  editingNote: Note | null;
  onCancel: () => void;
};

// Tailwind CSS background color classes
const colors = [
  "bg-yellow-300",
  "bg-indigo-300",
  "bg-green-300",
  "bg-red-300",
  "bg-amber-300",
];

export default function NoteForm({
  onAdd,
  onUpdate,
  editingNote,
  onCancel,
}: Props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState(colors[0]);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setColor(editingNote.color);
    } else {
      setTitle("");
      setContent("");
      setColor(colors[0]);
    }
  }, [editingNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    if (editingNote) {
      onUpdate(editingNote.id, title, content, color);
    } else {
      onAdd(title, content, color);
    }

    setTitle("");
    setContent("");
    setColor(colors[0]);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3 py-2 text-sm rounded-md bg-gray-100 text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <textarea
        rows={3}
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full px-3 py-2 text-sm rounded-md bg-gray-100 text-gray-800 border border-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      {/* Color Picker Bar */}
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">Choose color:</span>

          <div className="flex gap-2">
            {colors.map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-md border-2 ${
                  color === c
                    ? "ring-2 ring-indigo-500 border-indigo-500"
                    : "border-gray-300"
                } ${c}`}
                aria-label={`Choose color ${c}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          {editingNote && (
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 text-sm rounded-md bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </button>
          )}

          <button
            type="submit"
            className="px-4 py-1.5 text-sm rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
          >
            {editingNote ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </form>
  );
}
