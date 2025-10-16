import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Calendar from './components/Calendar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        
      </div>
      
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          
        </button>
        <p>
          
        </p>
      </div>

      {/* Interactive Calendar component */}
      <Calendar />

      <p className="read-the-docs">
        
      </p>
    </>
  )
}

export default App
