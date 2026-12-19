import { useState, useEffect } from 'react'

const API = 'http://localhost:5000/api'

function AdminQuestions({ categories }) {
  const [questions, setQuestions] = useState([])
  const [form, setForm] = useState({ category: '', question: '', options: '', answer: '' })
  const [editingId, setEditingId] = useState(null)
  const [error, setError] = useState('')

  const token = localStorage.getItem('token')
  const authHeaders = {
    'Content-Type': 'application/json',
    Authorization: 'Bearer ' + token,
  }

  // Get questions from the database
  const loadQuestions = async () => {
    const res = await fetch(`${API}/questions`, { headers: authHeaders })
    const data = await res.json()
    if (res.ok) setQuestions(data)
  }

  useEffect(() => {
    loadQuestions()
  }, [])

  // When categories arrive, select the first one in the dropdown
  useEffect(() => {
    if (categories.length > 0 && !form.category) {
      setForm((f) => ({ ...f, category: categories[0]._id }))
    }
  }, [categories])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const resetForm = () => {
    setEditingId(null)
    setForm({ category: categories[0]?._id || '', question: '', options: '', answer: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Split the options by comma to make an array: "Lion, Fish, Cat" -> ['Lion','Fish','Cat']
    const optionsArray = form.options.split(',').map((o) => o.trim()).filter((o) => o !== '')

    const body = {
      category: form.category,
      question: form.question,
      options: optionsArray,
      answer: form.answer.trim(),
    }

    const url = editingId ? `${API}/questions/${editingId}` : `${API}/questions`
    const res = await fetch(url, {
      method: editingId ? 'PUT' : 'POST',
      headers: authHeaders,
      body: JSON.stringify(body),
    })

    if (res.ok) {
      resetForm()
      loadQuestions()
    } else {
      const data = await res.json()
      setError(data.message)
    }
  }

  const handleEdit = (q) => {
    setEditingId(q._id)
    setForm({
      category: q.category?._id || '',
      question: q.question,
      options: q.options.join(', '),
      answer: q.answer,
    })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this?')) {
      const res = await fetch(`${API}/questions/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      })
      if (res.ok) loadQuestions()
    }
  }

  return (
    <div>
      <div className="card shadow border-0 rounded-4 p-4 mb-5">
        <h4 className="mb-3">{editingId ? 'Edit Question' : 'Add New Question'}</h4>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-3">
              <label className="form-label">Category</label>
              <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="col-md-9">
              <label className="form-label">Question</label>
              <input name="question" className="form-control" value={form.question} onChange={handleChange} required />
            </div>

            <div className="col-md-8">
              <label className="form-label">Options (separate with commas)</label>
              <input
                name="options"
                className="form-control"
                placeholder="Lion, Fish, Cat"
                value={form.options}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Correct Answer</label>
              <input
                name="answer"
                className="form-control"
                placeholder="Lion"
                value={form.answer}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-success rounded-pill px-4 me-2">
              {editingId ? 'Update' : 'Add Question'}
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
              <th>Category</th>
              <th>Question</th>
              <th>Options</th>
              <th>Correct Answer</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q._id}>
                <td>{q.category?.name}</td>
                <td>{q.question}</td>
                <td>{q.options.join(', ')}</td>
                <td>{q.answer}</td>
                <td>
                  <button onClick={() => handleEdit(q)} className="btn btn-warning btn-sm me-2">Edit</button>
                  <button onClick={() => handleDelete(q._id)} className="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminQuestions
