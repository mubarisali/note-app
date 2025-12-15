import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  // Load notes from localStorage
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // ✅ FIXED addNote
  const addNote = (note) => {
    if (!note.title.trim() && !note.text.trim()) return;

    setNotes((prevNotes) => [
      ...prevNotes,
      {
        id: Date.now(),
        title: note.title,
        text: note.text,
      },
    ]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // ✅ Search title + text
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>📝 Notes App</h1>

      <input
        placeholder="Search notes..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <NoteForm addNote={addNote} />
      <NoteList notes={filteredNotes} deleteNote={deleteNote} />
    </div>
  );
}

export default App;
