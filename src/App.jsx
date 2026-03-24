import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { useDoubts } from './hooks/useDoubts'
import Login from './pages/Login'
import Home from './pages/Home'
import Subject from './pages/Subject'
import Chapter from './pages/Chapter'

export default function App() {
  const { user, loading: authLoading, login, logout } = useAuth()
  const { doubts, loading: doubtsLoading, addDoubt, updateDoubt, deleteDoubt, getSubjectCount } = useDoubts(user)

  if (authLoading) {
    return (
      <div className="app-shell" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="app-shell">
        <Login login={login} />
      </div>
    )
  }

  const sharedProps = { doubts, addDoubt, updateDoubt, deleteDoubt, getSubjectCount }

  return (
    <div className="app-shell">
      {doubtsLoading ? (
        <div className="spinner" />
      ) : (
        <Routes>
          <Route path="/" element={<Home {...sharedProps} user={user} logout={logout} />} />
          <Route path="/subject/:subject" element={<Subject {...sharedProps} />} />
          <Route path="/chapter/:subject/:chapter" element={<Chapter {...sharedProps} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </div>
  )
}
