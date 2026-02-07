import React, { useState } from "react";

const TextInput = ({ 
  label = "Enter Text", 
  maxLength = 50, 
  placeholder = "Type here..." 
}) => {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    if (e.target.value.length <= maxLength) {
      setValue(e.target.value);
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ display: "block", marginBottom: "5px" }}>
        {label}
      </label>

      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        maxLength={maxLength}
        style={{
          padding: "8px",
          width: "250px",
          border: "1px solid #ccc",
          borderRadius: "4px"
        }}
      />

      <div style={{ fontSize: "12px", marginTop: "5px" }}>
        {value.length} / {maxLength} characters
      </div>
    </div>
  );
};

export default TextInput;
