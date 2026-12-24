import { useState } from 'react'
import {Routes, Route, Navigate, useNavigate, Link} from "react-router-dom"
import './App.css'
import { useUser } from './hooks/useUser'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import FranchisePage from './pages/FranchisePage'

function Navbar() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  if (!user) return null;
  return (
    <div style={{ background: '#111827', color: '#fff', padding: '10px 20px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', padding: 0 }}>
        <div>
          <strong>Cricket Pool</strong>{' '}
          <span style={{ opacity: 0.7, fontSize: 13 }}>
            ({user.name} · {user.role})
          </span>
        </div>
        <div className="row">
          <Link to="/" style={{ color: '#93c5fd' }}>Dashboard</Link>
          <Link to="/franchises" style={{ color: '#93c5fd' }}>Franchises</Link>
          <button className="secondary" onClick={async () => { await logout(); navigate('/login'); }}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {

  return (
    <>
     <Navbar/>
     <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      {/* <ProtectedRoute><Route path='/' element={Dashboard}/></ProtectedRoute> */}
      <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/franchises" element={<ProtectedRoute><FranchisePage  /></ProtectedRoute>} />
      <Route path='*' element={<Navigate to="/login" replace/>}/>
     </Routes>
    </>
  )
}

export default App
