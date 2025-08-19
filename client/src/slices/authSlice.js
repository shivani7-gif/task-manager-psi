import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api.js'

export const login = createAsyncThunk('auth/login', async (body, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', body)
    localStorage.setItem('token', data.token)
    return data.user
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Login failed')
  }
})

export const register = createAsyncThunk('auth/register', async (body, { rejectWithValue }) => {
  try {
    await api.post('/auth/register', body)
    return true
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Register failed')
  }
})

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle', error: null },
  reducers: {
    logout: (s) => { s.user = null; localStorage.removeItem('token') }
  },
  extraReducers: b => {
    b.addCase(login.pending, s => { s.status = 'loading'; s.error = null })
     .addCase(login.fulfilled, (s, a) => { s.status = 'succeeded'; s.user = a.payload })
     .addCase(login.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload })
     .addCase(register.rejected, (s, a) => { s.error = a.payload })
  }
})

export const { logout } = slice.actions
export default slice.reducer
