import { useState } from "react";
import type { Note as NoteType } from "./types";
import Note from "./components/Note";
import { Trash } from "./components/Trash";

// Offset used so that newly created notes do not stack where it looks like there is only one note 
const NOTE_OFFSET = 20;
const START_X = 100;
const START_Y = 100;

export default function App() {
  // tracks notes
  const [notes, setNotes] = useState<NoteType[]>([]);
  // focused notes appear above others
  const [zCounter, setZCounter] = useState(1);
  const [newNoteCount, setNewNoteCount] = useState(0);

    //Creates a new note with a slight positional offset so they dont completly cover the old and just look like one note
  function createNote() {
    const x = START_X + (newNoteCount * NOTE_OFFSET) % 400;
    const y = START_Y + (newNoteCount * NOTE_OFFSET) % 400;

    setNotes(n => [
      ...n,
      {
        id: crypto.randomUUID(), 
        x,
        y,
        width: 200,
        height: 150,
        text: "",
        zIndex: zCounter,
        color: "yellow"
      }
    ]);

    // Advance z-index and creation counter for future notes
    setZCounter(z => z + 1);
    setNewNoteCount(c => c + 1);
  }

    // Updates a note by applying a partial patch updates localized and avoids unnecessary re-renders.
  function updateNote(id: string, patch: Partial<NoteType>) {
    setNotes(n =>
      n.map(note =>
        note.id === id ? { ...note, ...patch } : note
      )
    );
  }

  function deleteNote(id: string) {
    setNotes(n => n.filter(note => note.id !== id));
  }
    //Brings the selected note to the front 
  function bringToFront(id: string) {
    setZCounter(z => {
      updateNote(id, { zIndex: z });
      return z + 1;
    });
  }

  return (
    <div className="app">
      <button onClick={createNote}>➕ New note</button>
      {/* Render all notes  */}
      {notes.map(note => (
        <Note
          key={note.id}
          note={note}
          onUpdate={updateNote}
          onDelete={deleteNote}
          onFocus={bringToFront}
        />
      ))}
      <Trash />
    </div>
  );
}
