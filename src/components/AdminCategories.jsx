import { useState } from 'react'

const API = 'http://localhost:5000/api'

const emptyForm = { name: '', emoji: '', color: '#95e06c' }

// categories and the reload function come from Admin.jsx (props)
function AdminCategories({ categories, reloadCategories }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')
  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token,
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const url = editingId ? `${API}/categories/${editingId}` : `${API}/categories`
    const res = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers: authHeaders,
      body: JSON.stringify(form),
    })

    if (res.ok) {
      resetForm()
      reloadCategories()
    } else {
      const data = await res.json()
      setError(data.message)
    }
  }

  const handleEdit = (c) => {
    setEditingId(c._id)
    setForm({ name: c.name, emoji: c.emoji, color: c.color })
  }

  const handleDelete = async (id) => {
    if (window.confirm('All lessons and questions in this category will also be deleted. Are you sure?')) {
      const res = await fetch(`${API}/categories/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      })
      if (res.ok) reloadCategories()
    }
  }

  return (
    <div>
      <div className="card shadow border-0 rounded-4 p-4 mb-5">
        <h4 className="mb-3">{editingId ? 'Edit Category' : 'Add New Category'}</h4>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-5">
              <label className="form-label">Name</label>
              <input name="name" className="form-control" value={form.name} onChange={handleChange} required />
            </div>
            <div className="col-md-3">
              <label className="form-label">Emoji</label>
              <input name="emoji" className="form-control" value={form.emoji} onChange={handleChange} required />
            </div>
            <div className="col-md-4">
              <label className="form-label">Color</label>
              <input type="color" name="color" className="form-control form-control-color w-100" value={form.color} onChange={handleChange} />
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-success rounded-pill px-4 me-2">
              {editingId ? 'Update' : 'Add Category'}
            </button>
            {editingId && (
              <button type="button" onClick={resetForm} className="btn btn-secondary rounded-pill px-4">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle bg-white">
          <thead className="table-info">
            <tr>
              <th>Emoji</th>
              <th>Name</th>
              <th>Color</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c._id}>
                <td className="fs-3">{c.emoji}</td>
                <td>{c.name}</td>
                <td>
                  <span className="badge" style={{ backgroundColor: c.color, color: '#000' }}>{c.color}</span>
                </td>
                <td>
                  <button onClick={() => handleEdit(c)} className="btn btn-warning btn-sm me-2">Edit</button>
                  <button onClick={() => handleDelete(c._id)} className="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminCategories
