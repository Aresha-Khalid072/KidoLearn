import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Categories() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
  }, [])

  return (
    <div className="container text-center py-5">
      <h1 className="mb-5">Choose a Category</h1>

      <div className="row g-4">
        {categories.map((cat) => (
          <div className="col-6 col-md-3" key={cat._id}>
            <Link to={`/lessons/${cat._id}`} className="text-decoration-none text-dark">
              <div
                className="card border-0 shadow p-4 rounded-4 hover-grow"
                style={{ backgroundColor: cat.color }}
              >
                <div style={{ fontSize: '60px' }}>{cat.emoji}</div>
                <h3>{cat.name}</h3>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories