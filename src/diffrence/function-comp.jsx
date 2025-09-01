import { useState } from "react";
const FunctionComp = (props) => {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <h3>{props.title}</h3>
      </div>

      <div>
        <button onClick={() => setCount(count - 1)}>-</button>

        <span>{count}</span>

        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
    </>
  );
};
export default FunctionComp;
