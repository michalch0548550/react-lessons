import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Books from './components/Books'
import PersonDetails from './components/PersonDetails'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Books/>
    <PersonDetails/>
    </>
  )
}
export default App
