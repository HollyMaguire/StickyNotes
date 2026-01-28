export type NoteColor = "yellow" | "pink" | "blue" | "green";

export type Note = {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
  zIndex: number;
  color: NoteColor;
};
