import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import'./ForgotPassword.css';


const ForgotPassword = () => {
    const [email, setEmail] = useState('');

    const handleForgot = async() =>{
        await axios.post('http://localhost:5000/api/auth/forgot-password', {email});
        alert('If user exists, reset email sent');
    };

  return (
    <div className="fp-container">
      <h2 className='fp-title'>Forgot Password</h2>
      <input className="fp-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <br />
      <button className='fp-btn' onClick={handleForgot}>Send Reset Link</button>
    </div>
  );
}

export default ForgotPassword
