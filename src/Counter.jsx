import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const handleAdd = () => {
    if (count >= 0 && count < 20) {
      setCount(count + 1);
    }
  };
  const handleSubtract = () => {
    if (count > 0 && count < 20) {
      setCount(count - 1);
    }
    const result= ()=>{
        if(count %2 ===1){
            "Even"
        } else{
            "Odd"
        }
    }
  };

  return (
    <div className="container">
      <h1>{count}</h1>
      <div className="buttons">
        <button onClick={handleAdd}>Add</button>
        <button onClick={handleSubtract}>Subtract</button>
        <h3></h3>
      </div>
    </div>
  );
};
export default Counter;
