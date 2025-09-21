import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Personale_details from './components/Personale_details'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Personale_details/>
    </>
  )
}
export default App
