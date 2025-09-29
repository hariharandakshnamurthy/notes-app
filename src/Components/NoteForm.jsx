import React, { useState } from "react";
import InputField from "./Inputs/InputField";
import SelectOption from "./Inputs/SelectOption";
import TextArea from "./Inputs/TextArea";

function NoteForm({ notes, setNotes }) {
  // used multiple states for managing will be changing as an object
  //   const [title, setTitle] = useState("");
  //   const [priority, setPriority] = useState("medium");
  //   const [category, setCategory] = useState("personal");
  //   const [description, setDescription] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    priority: "medium",
    category: "work",
    description: "",
  });
  const [isFormVisible, setIsFormVisible] = useState(false);
  const handleChange = (e) => {
    console.log([e.target.name], e.target.value);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    const newNote = { id: Date.now(), ...formData };

    setNotes([newNote, ...notes]);
    setFormData({
      title: "",
      priority: "medium",
      category: "work",
      description: "",
    });
  };
  return (
    <>
      {/* toggle button */}
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className={
          "w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 hover:border-purple-300 transition"
        }
      >
        {isFormVisible ? "✖️Hide Form" : "➕Add New Note"}
      </button>
      <br />
      {/* Form */}
      {isFormVisible && (
        <form className="mb-6" onSubmit={handleSubmit}>
          <InputField
            label={"Title"}
            name={"title"}
            value={formData.title}
            onChange={handleChange}
            required
          />
          <SelectOption
            label={"Priority"}
            name={"priority"}
            value={formData.priority}
            onChange={handleChange}
            options={[
              { value: "high", label: "🔴High" },
              { value: "medium", label: "🟡Medium" },
              { value: "low", label: "🟢Low" },
            ]}
          />
          <SelectOption
            label={"Category"}
            name={"category"}
            value={formData.category}
            onChange={handleChange}
            options={[
              { value: "work", label: "🧑‍💻Work" },
              { value: "personal", label: "🥷Personal" },
              { value: "ideas", label: "💡Ideas" },
            ]}
          />
          <TextArea
            label={"Description"}
            name={"description"}
            value={formData.description}
            onChange={handleChange}
            required
          />
          <button
            className={
              "w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover:bg-purple-600"
            }
          >
            ✒️Add Note
          </button>
        </form>
      )}
      <br />
    </>
  );
}

export default NoteForm;
