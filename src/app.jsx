import { useState } from 'react'

import './app.css'
import Header from './layout/header';

function App() {
  const [count, setCount] = useState(100)

  return (
    <div id="app">
      <Header />
      <section id="game">
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 100)}
        >
          Count is {count}
        </button>
      </section>
      <div id="footer-gradient" />
    </div>
  )
}

export default App
