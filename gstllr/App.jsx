import React, { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 }}>
      <h1>React + Parcel (Session 1)</h1>
      <p>
        MPA reloads pages. SPA updates UI using JS without full reload.
      </p>
      <button onClick={() => setCount(count + 1)}>
        Clicked: {count}
      </button>
    </div>
  );
}
