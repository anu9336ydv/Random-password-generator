import { useState } from "react";
import "./App.css";
import { LC, NC, SC, UC } from "./data/passChar";
function App() {
  let [uppercase, setUppercase] = useState(false);
  let [lowercase, setLowercase] = useState(false);
  let [number, setNumber] = useState(false);
  let [symbol, setSymbol] = useState(false);
  let [passwordLen, setPasswordLen] = useState(10);
  let [finalPass, setFinalPass] = useState("");
  let createPassword = () => {
    let finalPass = "";
    let charSet = "";
    if (uppercase || lowercase || number || symbol) {
      if (uppercase) charSet += UC;
      if (lowercase) charSet += LC;
      if (number) charSet += NC;
      if (symbol) charSet += SC;
      for (let i = 0; i < passwordLen; i++) {
        finalPass += charSet.charAt(Math.floor(Math.random() * charSet.length));
      }
      setFinalPass(finalPass);
      console.log(finalPass);
    } else {
      alert("please selet one checkbox");
    }
  };
  let copyPass = () => {
    navigator.clipboard.writeText(finalPass);
  };
  return (
    <>
      <div className="passwordBox">
        <h2>Password Generator</h2>
        <div className="passwordBoxIn">
          <input type="text" value={finalPass} readOnly />
          <button onClick={copyPass}>copy</button>
        </div>
        <div className="passLength">
          <label>Password length</label>
          <input
            type="number"
            max={20}
            min={10}
            value={passwordLen}
            onChange={(event) => setPasswordLen(event.target.value)}
          />
        </div>

        <div className="passLength">
          <label>including uppercase</label>
          <input
            type="checkbox"
            checked={uppercase}
            onChange={(e) => setUppercase(!uppercase)}
          />
        </div>

        <div className="passLength">
          <label>including lowercase</label>
          <input
            type="checkbox"
            checked={lowercase}
            onChange={(e) => setLowercase(!lowercase)}
          />
        </div>

        <div className="passLength">
          <label>includong number</label>
          <input
            type="checkbox"
            checked={number}
            onChange={(e) => setNumber(!number)}
          />
        </div>

        <div className="passLength">
          <label>including symbol</label>
          <input
            type="checkbox"
            checked={symbol}
            onChange={(e) => setSymbol(!symbol)}
          />
        </div>

        <button className="btn" onClick={createPassword}>
          Generate Password
        </button>
      </div>
    </>
  );
}

export default App;
