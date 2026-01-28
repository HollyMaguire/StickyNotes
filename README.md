# StickyNotes
A web-based interactive sticky notes board built with **React**, **TypeScript**  Users can create, move, resize, edit, and delete notes, with four colour options and layering.

# background info/task assignment
The task is to implement a single-page web application for sticky notes. You
are required to implement at least 3 of the following 4 features:
1. Create a new note of the specified size at the specified position.
2. Change note size by dragging.
3. Move a note by dragging.
4. Remove a note by dragging it over a predefined "trash" zone.
You are encouraged to think about the best UI for these features that is
possible to implement in the specified timeframe.
System requirements:
1. The web application is intended to be used on desktop. Minimum screen
resolution: 1024x768.
2. The following browsers should be supported: latest versions of Google Chrome
(Windows and Mac), Mozilla Firefox (all platforms), Microsoft Edge.
Technologies:
1. Language: Typescript.
2. You should use React without stock components.
The general idea is to avoid using readymade solutions, so that we can fully
assess how you design and engineer solutions in the scope of a small task like
this.
3. If your project requires building, provide the necessary instructions.
As a bonus, you can implement a few optional features:
I. Entering/editing note text.
II. Moving notes to front (in case of overlapping notes).
III. Saving notes to local storage (restoring them on page load).
IV. Different note colors.
V. Saving notes to REST API. Note: you're not required to implement the API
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

### Steps
1. Clone the repository:

```bash
git clone https://github.com/HollyMaguire/StickyNotes.git
cd StickyNotes

npm install

npm run dev