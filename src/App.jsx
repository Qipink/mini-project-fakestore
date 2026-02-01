import { useState } from 'react'
import './App.css'
import ProductContainer from './container/ProductContainer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ProductContainer />
      </div>
    </>
  )
}

export default App
