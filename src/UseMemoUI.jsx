import React, { useMemo, useState } from "react";

export default function UseMemoUI() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      {count}
      <h1>useMemo</h1>
    </div>
  );
}
