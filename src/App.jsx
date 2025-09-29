import React, { useState, useEffect } from "react";
import NoteForm from "./Components/NoteForm";
import NoteList from "./Components/NoteList";

function MyApp() {
  const [notes, setNotes] = useState(() => {
    const notes = JSON.parse(localStorage.getItem("notes"));
    return notes || [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  const handleDelete = (id) => {
    const deleteConfirm = window.confirm("Are you sure to delete the note?");
    if (deleteConfirm) {
      setNotes(notes.filter((note) => note.id !== id));
    }
  };
  return (
    <div
      className={"max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg"}
    >
      <h2 className={"text-2xl font-bold mb-4 text-center"}>📝 My Notes App</h2>
      <NoteForm notes={notes} setNotes={setNotes} />
      <NoteList notes={notes} deleteNote={handleDelete} />
    </div>
  );
}

export default MyApp;
