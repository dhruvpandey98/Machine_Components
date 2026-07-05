import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <h1>Character Counter</h1>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <h2>Preview</h2>
      <p>{text || "Nothing types yet..."}</p>
    </div>
  );
}

export default App;