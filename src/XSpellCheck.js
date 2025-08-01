import React, { useState } from "react";
import "./App.css"; // Keep existing styles if any

const customDictionary = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

function XSpellCheck() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const checkSpelling = (inputText) => {
    const words = inputText.split(/\s+/); // split by space or multiple spaces
    const lowerWords = words.map((word) => word.toLowerCase());

    for (let i = 0; i < lowerWords.length; i++) {
      const cleanWord = lowerWords[i].replace(/[^a-z]/gi, ""); // remove punctuation
      if (customDictionary[cleanWord]) {
        setSuggestion(`Did you mean: ${customDictionary[cleanWord]}?`);
        return;
      }
    }

    setSuggestion("");
  };

  const handleChange = (e) => {
    const input = e.target.value;
    setText(input);
    checkSpelling(input);
  };

  return (
    <div className="App">
      <h1>XSpellCheck</h1>
      <textarea
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
        rows="5"
        cols="40"
      />
      {suggestion && <p>{suggestion}</p>}
    </div>
  );
}

export default XSpellCheck;
