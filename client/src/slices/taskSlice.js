import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../api.js'

export const fetchTasks = createAsyncThunk('tasks/fetch', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/tasks', { params })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Fetch failed')
  }
})

export const createTask = createAsyncThunk('tasks/create', async (formData, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/tasks', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    return data
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Create failed')
  }
})

const slice = createSlice({
  name: 'tasks',
  initialState: { list: [], total: 0, page: 1, limit: 10, status: 'idle', error: null },
  reducers: {},
  extraReducers: b => {
    b.addCase(fetchTasks.pending, s => { s.status = 'loading'; s.error = null })
     .addCase(fetchTasks.fulfilled, (s, a) => {
       s.status = 'succeeded'; s.list = a.payload.data; s.total = a.payload.total; s.page = a.payload.page; s.limit = a.payload.limit
     })
     .addCase(fetchTasks.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload })
     .addCase(createTask.fulfilled, (s, a) => { s.list.unshift(a.payload) })
  }
})

export default slice.reducer
