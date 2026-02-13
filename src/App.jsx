import {BrowserRouter, Routes, Route} from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import About from "./pages/About"
import Login from "./pages/login"
import MainLayout from "./layouts/MainLayout"
import Register from "./pages/Register"

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register /> } />
    
      <Route element={<MainLayout />} >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
    </BrowserRouter>

  )
}

export default App
