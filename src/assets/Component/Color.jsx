import { useState } from "react";

const Color = () => {
  const [backgroundColor, setBackgroundColor] = useState("lightgray");
  const [colorCode, setColorCode] = useState("f2f2f2");
  const handleChangeColor = () => {
    let randomColor = `#${Math.floor(Math.random() * 16212777)
      .toFixed()
      .toString(16)}`;
    setBackgroundColor(randomColor);
    setColorCode(randomColor);
  };
  return (
    <div
      className="container"
      style={{
        backgroundColor: backgroundColor,
        border: "1px solid lightgray",
        width: "200px",
        height: "200px",
        margin: "20px auto",
        textAlign: "center",
        alignContent: "center",
      }}
    >
      <p>{colorCode}</p>
      <button onClick={handleChangeColor}>Change Color</button>
    </div>
  );
};

export default Color;
