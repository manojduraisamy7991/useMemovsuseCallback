import { useMemo, useState } from "react";

export default function UseMemoUI() {
  const [count, setCount] = useState(0);

  const randomNumer = useMemo(() => {
    console.log("run...");
    return count * 2;
  }, [count]);

  return (
    <div className="App">
      random- {randomNumer} ----- count-{count}
      <h1>useMemo</h1>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
}
