import { useState } from 'react'
import './App.css'
import Login from './componentt'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <div>
       <h1> hello my name is keshav sharma</h1>
       <h3> So this is react.js web app</h3>
      </div> */}
      <Login/>
    </>
  )
}

export default App
