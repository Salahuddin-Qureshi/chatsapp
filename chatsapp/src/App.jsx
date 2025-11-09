import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Investors from './pages/Investors'
import Platform from './pages/Platform'
import Chat from './pages/Chat'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Vision from './pages/Vision'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/workspace" element={<Chat />} />
        <Route path="/vision" element={<Vision />} />
        <Route path="/platform" element={<Platform />} />
        <Route path="/investors" element={<Investors />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
