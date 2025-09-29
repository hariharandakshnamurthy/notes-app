import React from "react";

function Note({ note, deleteNote }) {
  return (
    <div
      className={`${
        note.priority === "high"
          ? "border-red-500"
          : note.priority === "medium"
          ? "border-amber-500"
          : "border-green-500"
      } p-4 bg-white rounded-lg shadow-md border-l-4`}
    >
      <h3 className="text-lg font-bold">{note.title}</h3>
      <p className="text-sm text-gray-600">
        <strong>Category: </strong>
        {note.category}
      </p>
      <p className="text-sm text-gray-600">
        <strong>Priority: </strong>
        {note.priority}
      </p>
      <p className="mt-2">{note.description}</p>
      <button
        onClick={() => deleteNote(note.id)}
        className={
          "mt-3 px-2 text-red-500 border rounded-lg cursor-pointer hover:border-red-700 hover:text-red-700"
        }
      >
        🗑️Delete
      </button>
    </div>
  );
}

export default Note;
