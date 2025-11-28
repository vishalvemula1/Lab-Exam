import { Routes, Route, NavLink } from 'react-router-dom'
import AddInternship from './pages/AddInternship'
import ManageInternships from './pages/ManageInternships'

function App() {
  return (
    <div className="app-wrapper">
      <nav>
        <div className="nav-brand">
          <span>🎓</span>
          Internship Portal
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Add Internship</NavLink>
          <NavLink to="/manage" className={({ isActive }) => isActive ? 'active' : ''}>Manage</NavLink>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<AddInternship />} />
        <Route path="/manage" element={<ManageInternships />} />
      </Routes>
    </div>
  )
}

export default App
