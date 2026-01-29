import React, { useState } from 'react';
function App() {
  const [count, setCount] = useState('');
  const [sequence, setSequence] = useState([]);
  const generateFibonacci = () => {
    const n = parseInt(count);
    if (!n || n <= 0) {
      setSequence([]);
      return;
    }
    // Logic to generate Fibonacci series
    let fib = [0, 1];
    if (n === 1) {
      fib = [0];
    } else {
      for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
      }
    }
    setSequence(fib);
  };
  return (
    <div style={{ fontFamily: '"Times New Roman", Times, serif', padding: '20px' }}>
      {/* Title */}
      <h1 style={{ color: 'black', fontWeight: 'bold' }}>
        Fibonacci Generator using useState
      </h1>
      {/* Input and Button */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          style={{ height: '30px', fontSize: '16px', width: '200px', marginRight: '5px' }}
        />
        <button
          onClick={generateFibonacci}
          style={{ height: '36px', fontSize: '16px', cursor: 'pointer', backgroundColor: '#efefef', border: '1px solid #767676' }}
        >
          Generate
        </button>
      </div>
      {/* Result Output */}
      <div>
        <h3 style={{ margin: '0 0 10px 0' }}>Sequence:</h3>
        <p style={{ fontSize: '18px', wordWrap: 'break-word', lineHeight: '1.5' }}>
          {sequence.join(', ')}
        </p>
      </div>
    </div>
  );
}
export default App;
