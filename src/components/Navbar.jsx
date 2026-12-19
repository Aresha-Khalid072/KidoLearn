import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  // User saved at login (null if not logged in)
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand bg-info px-4">
      <Link to="/" className="navbar-brand text-white fw-bold fs-3">
        🌈 KidoLearn
      </Link>
      <div className="navbar-nav ms-auto">
        <Link to="/" className="nav-link text-white">Home</Link>
        <Link to="/categories" className="nav-link text-white">Categories</Link>

        {user ? (
          <>
            {user.role === 'admin' ? (
              <Link to="/admin" className="nav-link text-white">Admin</Link>
            ) : (
              <Link to="/progress" className="nav-link text-white">My Progress</Link>
            )}
            <span className="nav-link text-white">Hi, {user.name} 👋</span>
            <button onClick={handleLogout} className="btn btn-light btn-sm rounded-pill ms-2">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link text-white">Login</Link>
            <Link to="/signup" className="nav-link text-white">Signup</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar