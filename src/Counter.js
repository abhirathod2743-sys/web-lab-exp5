import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); 

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h1>My Counter</h1>
      <p>The current count is: {count}</p>

      <button 
          style={{ marginRight: "10px" }}
          onClick={() => setCount(count + 1)}>Increment
      </button>
      <button 
          style={{ marginRight: "10px" }}
          onClick={() => setCount(count - 1)}>Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;