import { useState } from 'react';
import './Hidepass.css';

const Hidepass = () => {
  const [change, setchange] = useState("SHOW");
  const [show, setshow] = useState(false);

  function update() {
    setshow(!show);
    setchange(change === "SHOW" ? "HIDE" : "SHOW");
  }

  return (
    <div className="container">
      <div className="password-box">
        <input
          type={show ? "text" : "password"}
          placeholder="Enter Password"
        />

        <button onClick={update}>
          {change}
        </button>
      </div>
    </div>
  );
};

export default Hidepass;