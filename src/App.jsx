import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Lessons from './pages/Lessons'
import Quiz from './pages/Quiz'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Admin from './pages/Admin'
import Progress from './pages/Progress'
import Footer from './components/Footer'

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/lessons/:categoryId" element={<Lessons />} />
          <Route path="/quiz/:categoryId" element={<Quiz />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/progress" element={<Progress />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App