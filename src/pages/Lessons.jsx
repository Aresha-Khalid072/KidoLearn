import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function Lessons() {
  const { categoryId } = useParams()
  const [lessons, setLessons] = useState([])
  const [category, setCategory] = useState(null)

  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isAdmin = user && user.role === 'admin'

  useEffect(() => {
    fetch(`http://localhost:5000/api/lessons/category/${categoryId}`)
      .then((res) => res.json())
      .then((data) => setLessons(data))

    // Get the category name (for the heading)
    fetch('http://localhost:5000/api/categories')
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((c) => c._id === categoryId)
        setCategory(found)
      })
  }, [categoryId])

  return (
    <div className="container text-center py-5">
      {/* The heading changes with each category, e.g. "Learn Shapes 🔷" */}
      <h1 className="mb-5">
        {category ? `Learn ${category.name} ${category.emoji}` : 'Lessons 📚'}
      </h1>

      <div className="row g-4">
        {lessons.map((lesson) => (
          <div className="col-6 col-md-3" key={lesson._id}>
            <div className="card shadow border-warning border-3 p-4 rounded-4 h-100 hover-grow">
              <div style={{ fontSize: '50px' }}>{lesson.emoji}</div>
              <h2>{lesson.title}</h2>
              <p className="mb-0">{lesson.text}</p>
            </div>
          </div>
        ))}
      </div>

            <div className="mt-5 d-flex justify-content-center gap-3">
        <Link to="/categories" className="btn btn-success btn-lg rounded-pill px-4">
          ⬅ Back
        </Link>
        <Link to={`/quiz/${categoryId}`} className="btn btn-danger btn-lg rounded-pill px-4">
          {isAdmin ? 'View Quiz 👀' : 'Take Quiz 🧠'}
        </Link>
      </div>
    </div>
  )
}

export default Lessons