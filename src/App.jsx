import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Documentos from './pages/Documentos'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/documentos" element={<Documentos />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App