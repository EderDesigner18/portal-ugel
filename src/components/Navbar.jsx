import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-4 flex gap-4">
      <Link to="/">Inicio</Link>
      <Link to="/documentos">Documentos</Link>
    </nav>
  )
}

export default Navbar