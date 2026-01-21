import React, { useState, useCallback } from "react";

const Child = React.memo(({ onClick }) => {
  console.log("calling child");
  return <button onClick={onClick}>Increment</button>;
});

export default function UseCallBackUI() {
  const [count, setCount] = useState(0);
  const [newCount, setNewCount] = useState(0);

  const onClick = useCallback(() => {
    setCount(count + 1);
  }, [count]);

  return (
    <div className="App">
      {newCount}
      <button
        onClick={() => {
          setNewCount(newCount + 1);
        }}
      >
        Increment
      </button>
      <h1>useCallback</h1>
      {count}
      <Child onClick={onClick} />
    </div>
  );
}
