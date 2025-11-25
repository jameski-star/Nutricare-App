import React, { useState } from 'react'
import { useAppContext } from '../contexts/AppContext'
import RegistrationGate from './RegistrationGate'

const ProtectedRoute = ({ children }) => {
  const { user } = useAppContext()
  const [showGate, setShowGate] = useState(true)
  
  const handleClose = () => {
    setShowGate(false)
  }
  
  // Show registration gate if user is not authenticated
  if (!user && showGate) {
    return <RegistrationGate onClose={handleClose} />
  }
  
  // Render children if user is authenticated or gate is closed
  return children
}

export default ProtectedRoute