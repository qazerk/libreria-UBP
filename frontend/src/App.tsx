import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import MisLibros from './pages/MisLibros'

function App() {
  return (
    <Router>
      {/* La Navbar se muestra en todas las páginas */}
      <Navbar />
      
      {/* Definición de rutas del sitio */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path='/mis-libros' element={<MisLibros />} />
      </Routes>
    </Router>
  )
}

export default App