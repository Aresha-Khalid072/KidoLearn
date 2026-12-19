import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

// Stars by score: all correct = 3, half or more = 2, some correct = 1
const getStars = (score, total) => {
  if (score === total) return 3
  if (score >= total / 2) return 2
  if (score > 0) return 1
  return 0
}

function Progress() {
  const [results, setResults] = useState([])
  const navigate = useNavigate()

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  useEffect(() => {
    // If not logged in, send to the login page
    if (!token) {
      navigate('/login')
      return
    }

    // Admin has no quiz progress
    if (user && user.role === 'admin') {
      navigate('/admin')
      return
    }

    fetch('http://localhost:5000/api/results/my', {
      headers: { Authorization: 'Bearer ' + token },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setResults(data)
      })
  }, [])

  // Total of all stars
  const totalStars = results.reduce((sum, r) => sum + getStars(r.score, r.total), 0)

  return (
    <div className="container text-center py-5">
      <h1 className="mb-3">My Progress 🏆</h1>
      <p className="fs-3 mb-5">Total Stars: {totalStars} ⭐</p>

      {results.length === 0 ? (
        <div>
          <p className="fs-5">You have not taken any quiz yet.</p>
          <Link to="/categories" className="btn btn-danger btn-lg rounded-pill px-4">
            Start a Quiz 🧠
          </Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle bg-white">
            <thead className="table-info">
              <tr>
                <th>Category</th>
                <th>Score</th>
                <th>Stars</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r._id}>
                  <td>{r.category?.emoji} {r.category?.name}</td>
                  <td>{r.score} / {r.total}</td>
                  <td>{'⭐'.repeat(getStars(r.score, r.total)) || '—'}</td>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Progress