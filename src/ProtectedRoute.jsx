import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {

  const userinfo = localStorage.getItem('userinfo')

  if (!userinfo) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute