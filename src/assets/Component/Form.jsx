import { useState } from "react";

const Form = () => {
  const [userName, setUserName] = useState("");
  const [inputValue, setInputValue] = useState("");
  const handlesubmit = () => {
    if (inputValue.trim() !== "") {
      setUserName(inputValue);
    }
  };

  return (
    <div
      className="container"
      style={{
        border: "1px solid lightgray",
        width: "200px",
        height: "200px",
        margin: "20px auto",
        backgroundColor: "#a16c6c5e",
        textAlign: "center",
        alignContent: "center",
      }}
    >
      <input
        type="text"
        id="name"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        name="userName"
        placeholder="Enter your name"
      />
      <button onClick={handlesubmit}>Submit</button>
      <div>
        <h3>Hello, {userName}</h3>
      </div>
    </div>
  );
};

export default Form;
