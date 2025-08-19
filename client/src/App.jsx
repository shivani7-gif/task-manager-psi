import React from 'react'
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './slices/authSlice.js'

const Protected = ({ children }) => {
  const user = useSelector(s => s.auth.user)
  if (!user && !localStorage.getItem('token')) return <Navigate to="/login" />
  return children
}

export default function App(){
  const user = useSelector(s => s.auth.user)
  const dispatch = useDispatch()
  const nav = useNavigate()

  const onLogout = () => {
    dispatch(logout())
    nav('/login')
  }

  return (
    <div style={{ padding: 16 }}>
      <nav style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <Link to="/">Tasks</Link>
        {!user ? (<>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>) : (
          <button onClick={onLogout}>Logout</button>
        )}
      </nav>
      <Routes>
        <Route path="/" element={<Protected><Dashboard/></Protected>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
    </div>
  )
}
