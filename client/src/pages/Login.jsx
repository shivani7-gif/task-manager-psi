import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../slices/authSlice.js'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const { register: f, handleSubmit } = useForm()
  const dispatch = useDispatch()
  const nav = useNavigate()
  const { status, error } = useSelector(s => s.auth)

  const onSubmit = async (data) => {
    const res = await dispatch(login(data))
    if (res.meta.requestStatus === 'fulfilled') nav('/')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display:'grid', gap: 8, maxWidth: 320 }}>
      <h2>Login</h2>
      <input placeholder="Email" type="email" {...f('email', { required: true })} />
      <input placeholder="Password" type="password" {...f('password', { required: true })} />
      <button type="submit" disabled={status==='loading'}>{status==='loading' ? '...' : 'Login'}</button>
      {error && <div style={{ color:'red' }}>{error}</div>}
    </form>
  )
}
