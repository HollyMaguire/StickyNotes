import { useRef } from "react";
import type { Note, NoteColor } from "../types";

type Props = {
  note: Note;
  onUpdate: (id: string, patch: Partial<Note>) => void;
  onDelete: (id: string) => void;
  onFocus: (id: string) => void;
};

export default function NoteComponent({
  note,
  onUpdate,
  onDelete,
  onFocus,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  //  to track the location of the note when clicked and moved
  function startDrag(e: React.MouseEvent) {
    onFocus(note.id);
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;

    function move(ev: MouseEvent) {
      onUpdate(note.id, {
        x: note.x + ev.clientX - startX, // add difference in mouse start and finish to current
        y: note.y + ev.clientY - startY,
      });
    }
    // for deleting the note when moved to the trash
    function up(ev: MouseEvent) {
      const trash = document.getElementById("trash");
      if (trash) {
        const r = trash.getBoundingClientRect();
        if (
          ev.clientX > r.left &&
          ev.clientX < r.right &&
          ev.clientY > r.top &&
          ev.clientY < r.bottom
        ) {
          onDelete(note.id);
        }
      }
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }
  // for the resizing options from dragging to size
  function startResize(e: React.MouseEvent) {
    e.stopPropagation();
    onFocus(note.id);

    const startX = e.clientX;
    const startY = e.clientY;
//for expanding or shrinking height or width
    function move(ev: MouseEvent) {
      onUpdate(note.id, {
        width: Math.max(100, note.width + ev.clientX - startX),
        height: Math.max(80, note.height + ev.clientY - startY),
      });
    }

    function up() {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  }
  const colorScale = Math.max(
    0.5,
    Math.min(1, Math.min(note.width / 200, note.height / 150)),
  );

  return (
    <div
      ref={ref}
      className={`note note-${note.color || "yellow"}`}
      style={{
        left: note.x,
        top: note.y,
        width: note.width,
        height: note.height,
        zIndex: note.zIndex,
      }}
      onMouseDown={startDrag}
    >
      {/* for picking the colour of the stickynote  */}
      <div
        className="color-picker"
        style={{
          transform: `scale(${colorScale})`,
          transformOrigin: "top left",
        }}
      >
        {(["yellow", "pink", "blue", "green"] as const).map((color: NoteColor) => (
          <button
            key={color}
            className={`color-dot ${color}`}
            onClick={(e) => {
              e.stopPropagation();
              onUpdate(note.id, { color });
            }}
          />
        ))}
      </div>
      <textarea
        value={note.text}
        onChange={(e) => onUpdate(note.id, { text: e.target.value })}
      />
      <div className="resize-handle" onMouseDown={startResize}></div>
    </div>
  );
}
