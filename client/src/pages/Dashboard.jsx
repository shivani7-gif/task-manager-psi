import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTasks, createTask } from '../slices/taskSlice.js'

export default function Dashboard(){
  const dispatch = useDispatch()
  const { list, status, error } = useSelector(s => s.tasks)

  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const onCreate = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    await dispatch(createTask(form))
    e.currentTarget.reset()
  }

  return (
    <div style={{ display:'grid', gap: 16 }}>
      <h2>My Tasks</h2>

      <form onSubmit={onCreate} style={{ display:'grid', gap: 8, maxWidth: 480, border:'1px solid #ddd', padding: 12 }}>
        <input name="title" placeholder="Title" required />
        <textarea name="description" placeholder="Description"></textarea>
        <select name="priority">
          <option value="LOW">LOW</option>
          <option value="MEDIUM" selected>MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
        <input name="dueDate" type="date" />
        <input name="documents" type="file" accept="application/pdf" multiple />
        <button type="submit">Create Task</button>
      </form>

      {status==='loading' && <div>Loading...</div>}
      {error && <div style={{color:'red'}}>{error}</div>}

      <ul style={{ display:'grid', gap: 8, padding: 0, listStyle:'none' }}>
        {list.map(t => (
          <li key={t._id} style={{ border:'1px solid #ddd', padding: 8 }}>
            <div><b>{t.title}</b> — {t.priority} — {t.status}</div>
            <div>{t.description}</div>
            <div style={{ display:'flex', gap: 8, flexWrap:'wrap' }}>
              {(t.documents||[]).map((d,i) => (
                <a key={i} href={import.meta.env.VITE_API_URL + d.path} target="_blank">PDF {i+1}</a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
