import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import{
  Route,
  Routes,
} from 'react-router-dom';

import ForgotPassword from './pages/ForgotPassword'
import RegisterPage from './pages/RegisterPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import Login from './pages/Login';
import Home from './pages/Home';

function App() {

  return (
  <div>
    <Routes>
      <Route path="/" element={<RegisterPage/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPasswordPage/>} />
      <Route path="/home" element={<Home/>} />
    </Routes>

    </div>
  )
}

export default App
