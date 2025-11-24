import { useState } from 'react'
import './App.css'
import Modal from './components/Modal'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="main-con" onClick={() => setIsOpen(false)}>
      <h2>Modal</h2>
      <button type='button' className='btn' onClick={(e) => {
        e.stopPropagation()
        setIsOpen(true)
      }}>Open Modal</button>
      {isOpen && (
        <Modal handleClose={handleClose} />
      )}
    </div>
  )
}

export default App
