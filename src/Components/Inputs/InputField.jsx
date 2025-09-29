import React from "react";

function InputField({ label, name, value, onChange, required = false }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className={"block semi-bold"}>
        {label}
      </label>
      <input
        name={name}
        className={"w-full p-2 border rounded-lg"}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
}

export default InputField;
