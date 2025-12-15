import { useState } from "react";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim() && !text.trim()) return;

    addNote({ title, text });

    setTitle("");
    setText("");
  };

  return (
    <form onSubmit={submit} className="note-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title"
      />

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note..."
        rows="4"
      />

      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;
