import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function Quiz() {
  const { categoryId } = useParams()
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [loading, setLoading] = useState(true)

  // Admin does not take quizzes
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isAdmin = user && user.role === 'admin'

  useEffect(() => {
    fetch(`http://localhost:5000/api/questions/category/${categoryId}`)
      .then((res) => res.json())
      .then((data) => setQuestions(Array.isArray(data) ? data : []))
      .catch(() => setQuestions([]))
      .finally(() => setLoading(false))
  }, [categoryId, isAdmin])

  if (loading) {
    return <h1 className="text-center py-5">Loading quiz... ⏳</h1>
  }

  if (questions.length === 0) {
    return (
      <div className="container text-center py-5">
        <h1>No questions in this category yet 😕</h1>
        <Link to="/categories" className="btn btn-success btn-lg rounded-pill px-4 mt-3">
          Back to Categories
        </Link>
      </div>
    )
  }

  // Admin only views the quiz (no score, no saving)
  if (isAdmin) {
    return (
      <div className="container py-5">
        <h1 className="text-center mb-2">View Quiz 👀</h1>
        <p className="text-center text-muted mb-4">
          Admin can only view questions. Quiz and scores are for users.
        </p>

        {questions.map((item, i) => (
          <div key={item._id} className="card shadow-sm border-0 rounded-4 p-4 mb-3">
            <h4 className="mb-3">
              {i + 1}. {item.question}
            </h4>
            <div className="d-flex flex-wrap gap-2">
              {item.options.map((option) => (
                <span
                  key={option}
                  className={
                    'badge rounded-pill fs-6 px-3 py-2 ' +
                    (option === item.answer ? 'bg-success' : 'bg-secondary')
                  }
                >
                  {option === item.answer ? '✅ ' : ''}
                  {option}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-4 d-flex justify-content-center gap-3">
          <Link to="/categories" className="btn btn-success btn-lg rounded-pill px-4">
            ⬅ Categories
          </Link>
          <Link to="/admin" className="btn btn-info btn-lg rounded-pill px-4 text-white">
            Admin Panel
          </Link>
        </div>
      </div>
    )
  }

  // Save the score in the database (only for a logged-in user)
  const saveResult = async (finalScore) => {
    const token = localStorage.getItem('token')

    if (!token) {
      setSaveMessage('Login to save your score 🔐')
      return
    }

    const res = await fetch('http://localhost:5000/api/results', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({
        category: categoryId,
        score: finalScore,
        total: questions.length,
      }),
    })

    if (res.ok) {
      setSaveMessage('Your score has been saved ✅')
    } else {
      setSaveMessage('Score was not saved, please login again')
    }
  }

  const handleAnswer = (option) => {
    let newScore = score
    if (option === questions[current].answer) {
      newScore = score + 1
      setScore(newScore)
    }
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setFinished(true)
      saveResult(newScore) // the state is not updated yet, so we send newScore
    }
  }

  const restart = () => {
    setCurrent(0)
    setScore(0)
    setFinished(false)
    setSaveMessage('')
  }

  if (finished) {
    return (
      <div className="container text-center py-5">
        <h1 className="display-4">Quiz Complete! 🎉</h1>
        <p className="fs-2 my-4">
          Your Score: {score} / {questions.length}
        </p>
        <p className="fs-1">
          {score === questions.length
            ? '🌟🌟🌟 Wow!'
            : score >= questions.length / 2
              ? '👍 Good Job!'
              : '💪 Keep Practicing!'}
        </p>
        <p className="fs-5 text-muted">{saveMessage}</p>
        <div className="d-flex justify-content-center gap-3 mt-4">
          <button onClick={restart} className="btn btn-warning btn-lg rounded-pill px-4">
            Try Again 🔄
          </button>
          <Link to="/categories" className="btn btn-success btn-lg rounded-pill px-4">
            More Categories
          </Link>
        </div>
      </div>
    )
  }

  const q = questions[current]

  return (
    <div className="container text-center py-5">
      <p className="fs-5">Question {current + 1} of {questions.length}</p>

      <div className="progress mb-4" style={{ height: '15px' }}>
        <div
          className="progress-bar bg-success"
          style={{ width: `${((current + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      <h1 className="mb-5">{q.question}</h1>

      <div className="d-grid gap-3 col-md-6 mx-auto">
        {q.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            className="btn btn-primary btn-lg rounded-pill py-3 fs-3"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Quiz