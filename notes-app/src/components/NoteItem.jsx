function NoteItem({ note, deleteNote }) {
  return (
    <div className="note">
      <div>
        <h3>{note.title}</h3>
        <p>{note.text}</p>
      </div>

      <button onClick={() => deleteNote(note.id)}>❌</button>
    </div>
  );
}

export default NoteItem;
