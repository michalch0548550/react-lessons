import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Statuse_of_screen from './components/Statuse_of_screen'
import Input from './components/Input'
import PasswordStrengthIndicator from './components/PasswordStrengthIndicator '


function App() {

  return (
     <>
         {/* <Statuse_of_screen></Statuse_of_screen>; */}
     {/* <Input></Input> */}
     <PasswordStrengthIndicator></PasswordStrengthIndicator>
     </>
  )
}

export default App;
