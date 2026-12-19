import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AdminQuestions from '../components/AdminQuestions'
import AdminCategories from '../components/AdminCategories'

const API = 'http://localhost:5000/api'

const emptyForm = { category: '', title: '', text: '', emoji: '' }

function Admin() {
  const [categories, setCategories] = useState([])
  const [lessons, setLessons] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('lessons') // lessons, questions or categories

  // Token and user saved at login
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isAdmin = user && user.role === 'admin'

  // Send the token with every request
  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token,
  }

  // Get lessons from the database
  const loadLessons = async () => {
    const res = await fetch(`${API}/lessons`)
    const data = await res.json()
    setLessons(data)
  }

  // Get categories (for the dropdown and the categories tab)
  const loadCategories = async () => {
    const res = await fetch(`${API}/categories`)
    const data = await res.json()
    setCategories(data)
    setForm((f) => ({ ...f, category: f.category || data[0]?._id || '' }))
  }

  useEffect(() => {
    // Only an admin can load the data
    if (!isAdmin) {
      return
    }

    loadCategories()
    loadLessons()
  }, [])

  // Update the form state when an input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    let res
    if (editingId) {
      // UPDATE
      res = await fetch(`${API}/lessons/${editingId}`, {
        method: 'PUT',
        headers: authHeaders,
        body: JSON.stringify(form),
      })
    } else {
      // CREATE
      res = await fetch(`${API}/lessons`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify(form),
      })
    }

    if (res.ok) {
      setEditingId(null)
      setForm({ ...emptyForm, category: categories[0]?._id || '' })
      loadLessons() // reload the table
    } else {
      const data = await res.json()
      setError(data.message)
    }
  }

  // Edit button: fill the form with the lesson data
  const handleEdit = (lesson) => {
    setEditingId(lesson._id)
    setForm({
      category: lesson.category?._id || '',
      title: lesson.title,
      text: lesson.text,
      emoji: lesson.emoji,
    })
  }

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this?')) {
      const res = await fetch(`${API}/lessons/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      })
      if (res.ok) {
        loadLessons()
      }
    }
  }

  const cancelEdit = () => {
    setEditingId(null)
    setForm({ ...emptyForm, category: categories[0]?._id || '' })
  }

  // If the user is not an admin, show a message instead of the panel
  if (!isAdmin) {
    return (
      <div className="container text-center py-5">
        <h1 className="mb-3">🔒 Admin Only</h1>
        <p className="fs-5">Please login with an admin account to open this page.</p>
        <Link to="/login" className="btn btn-info btn-lg rounded-pill px-4 text-white">
          Go to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🛠️ Admin Panel</h1>

      {/* TABS */}
      <div className="d-flex justify-content-center gap-2 mb-4">
        <button onClick={() => setTab('lessons')} className={'btn rounded-pill px-4 ' + (tab === 'lessons' ? 'btn-info text-white' : 'btn-outline-info')}>
          Lessons
        </button>
        <button onClick={() => setTab('questions')} className={'btn rounded-pill px-4 ' + (tab === 'questions' ? 'btn-info text-white' : 'btn-outline-info')}>
          Quiz Questions
        </button>
        <button onClick={() => setTab('categories')} className={'btn rounded-pill px-4 ' + (tab === 'categories' ? 'btn-info text-white' : 'btn-outline-info')}>
          Categories
        </button>
      </div>

      {tab === 'questions' && <AdminQuestions categories={categories} />}
      {tab === 'categories' && (
        <AdminCategories categories={categories} reloadCategories={loadCategories} />
      )}

      {tab === 'lessons' && (
      <>
      {/* FORM */}
      <div className="card shadow border-0 rounded-4 p-4 mb-5">
        <h4 className="mb-3">{editingId ? 'Edit Lesson' : 'Add New Lesson'}</h4>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Category</label>
              <select
                name="category"
                className="form-select"
                value={form.category}
                onChange={handleChange}
              >
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Title</label>
              <input
                name="title"
                className="form-control"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Text</label>
              <input
                name="text"
                className="form-control"
                value={form.text}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2">
              <label className="form-label">Emoji</label>
              <input
                name="emoji"
                className="form-control"
                value={form.emoji}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-success rounded-pill px-4 me-2">
              {editingId ? 'Update' : 'Add Lesson'}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="btn btn-secondary rounded-pill px-4">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABLE */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle bg-white">
          <thead className="table-info">
            <tr>
              <th>Emoji</th>
              <th>Category</th>
              <th>Title</th>
              <th>Text</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {lessons.map((lesson) => (
              <tr key={lesson._id}>
                <td className="fs-3">{lesson.emoji}</td>
                <td>{lesson.category?.name}</td>
                <td>{lesson.title}</td>
                <td>{lesson.text}</td>
                <td>
                  <button
                    onClick={() => handleEdit(lesson)}
                    className="btn btn-warning btn-sm me-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(lesson._id)}
                    className="btn btn-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      </>
      )}
    </div>
  )
}

export default Admin
