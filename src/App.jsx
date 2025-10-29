import { useState, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export function Example({ things }) {
  const thing = things.find(thing => thing.something > 0);

  const [count, setCount] = useState(0);

  const label = thing.label.toLowerCase();
  
  const handleClick = useCallback(
    () => {
      setCount(count => count + 1);
    },
    [],
  );

  return <button onClick={handleClick}>{label}: {count}</button>;
};

function App() {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      
      <Example things={[{ label: 'First', something: 1 }, { label: 'Second', something: 0 }]} />
    </>
  )
}

export default App
