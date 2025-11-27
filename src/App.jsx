import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Countries from './component/Countries'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h3>World Country Tour With Sultana</h3>
      <Countries></Countries>
    </>
  )
}

export default App
