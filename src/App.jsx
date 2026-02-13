import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const handlesubmit = () =>{
    alert("Form submitted successfully");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="text-center text-bold bg-orange-400">Hello this is react app for all</header>
      <div className="flex grow items-center justify-center">
        <form>
          <label>Enter your name</label><br></br>
          <input name="Enter you name" placeholder="Please enter your name"></input><br></br>
          <label>Enter your address</label><br></br>
          <input name="Enter your address" placeholder="Please enter your address"></input><br></br>
          <button className="bg-orage-500" onclick={handlesubmit}Submit></button>
        </form>
      </div>
      <footer className="text-center text-bold bg-orange-400">This is copyright for reatapp</footer>
    </div>
    
  )
}

export default App
