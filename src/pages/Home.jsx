import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-3 fw-bold">Welcome to KidoLearn! 🎉</h1>
      <p className="fs-4 my-4">Learn, play and have fun!</p>
      <Link to="/categories" className="btn btn-danger btn-lg rounded-pill px-5">
        Start Learning 🚀
      </Link>

      {/* Feature cards start here */}
      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <div className="card shadow border-0 rounded-4 p-4 h-100">
            <div style={{ fontSize: '50px' }}>📚</div>
            <h4>Fun Lessons</h4>
            <p className="mb-0">Learn alphabets, numbers, colors and animals.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 rounded-4 p-4 h-100">
            <div style={{ fontSize: '50px' }}>🧠</div>
            <h4>Easy Quizzes</h4>
            <p className="mb-0">Check your score with short quizzes.</p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 rounded-4 p-4 h-100">
            <div style={{ fontSize: '50px' }}>🏆</div>
            <h4>Earn Stars</h4>
            <p className="mb-0">Give correct answers and win stars!</p>
          </div>
        </div>
      </div>
      {/* Feature cards end here */}
    </div>
  )
}

export default Home