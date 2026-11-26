import { useState } from "react";

const Text = () => {
  const [name, setName] = useState("");
  const [btn, setBtn] = useState(true);

  const handleBtnChange = () => {
    setBtn(!btn);
    if (btn === true) {
      setName("Hello, World");
    } else {
      setName("");
    }
  };
  return (
    <div
      className="textApp"
      style={{
        width: "200px",
        height: "200px",
        margin: "20px auto",
        backgroundColor: "lightgray",
        textAlign: "center",
        alignContent: "center"
      }}
    >
      <p style={{
        color: "black",
        fontSize: "32px"
      }}>{name}</p>
      <button
        onClick={handleBtnChange}
        style={{
          borderRadius: "8px",
          backgroundColor: "blue",
          border: "none",
          padding: " 5px 10px",
        }}
      >
        {btn ? "Show" : "Hide"}
      </button>
    </div>
  );
};

export default Text;
