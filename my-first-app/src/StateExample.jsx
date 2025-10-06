import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(50);
  const [c, RsetCount] = useState(0);
  return (
    <div>
      <h1>Like Counter</h1>
      <p>Current Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Like</button>
      <button onClick={() => setCount(count - 1)}>UnLike</button>
      <button onClick={() => setCount(0)}>Reset</button>
     </div>
  );
}

export default Counter;
