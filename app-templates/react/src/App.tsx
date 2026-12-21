import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="app">
      <h1>React Starter</h1>
      <p>Built with React, TypeScript and JSX. React loads from the HummingOS shared runtime.</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        Count is {count}
      </button>
    </main>
  );
}
