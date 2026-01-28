# StickyNotes
A web-based interactive sticky notes board built with **React**, **TypeScript**  Users can create, move, resize, edit, and delete notes, with four colour options and layering.

# Architecture Overview

- **App (`src/App.tsx`)**: Main state container; manages all notes and global behavior such as creation, deletion, and z-index ordering.  
- **Note (`src/components/Note.tsx`)**: Handles all user interactions for a single note, including drag, resize, color selection, and text editing.  
- **Trash (`src/components/Trash.tsx`)**: Drop zone for deleting notes.  
- **Types (`src/types.ts`)**: Central TypeScript type definitions, including `Note` and `NoteColor`.  
- **Styles (`src/index.css`)**: Application styling separate from logic, including layout, note appearance, and resize handles.


## 💻 Installation & Setup

### Prerequisites
- Node.js >= 18.x  
- npm or yarn  

### Steps to run Locally
1. Clone the repository:
```bash
git clone https://github.com/HollyMaguire/StickyNotes.git
```
2. Enter Repo
```bash
cd StickyNotes
```
3. Install Packaged
```bash
npm install
```
4. Start Locally
```bash
npm run dev
```
