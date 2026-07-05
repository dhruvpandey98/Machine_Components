import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <h1>Character Counter</h1>

      <textarea
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={100}
      />

      <p>Characters: {text.length}</p>
      <p>Words: {text.trim() === "" ? 0 : text.trim().split(/\s+/).length}</p>
      <p>Remaining: {100 - text.length}</p>
    </div>
  );
}

export default App;