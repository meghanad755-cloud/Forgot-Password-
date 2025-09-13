import './RegisterPage.css';
import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';


const RegisterPage = () => {
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();// Initialize

    const handleRegister = async () =>{
      try{
        //send POST request to backend for registration
        await axios.post('http://localhost:5000/api/auth/register', {email, password});
        alert('User registered successfully!');

        //after successful registration, redirect to the login page 
        navigate('/login');//redirect to login page
     }catch(error){
      console.error('Error during registration ', error);
     }
    };

  return (
    <div className="reg-container">
      <h2 className="reg-title">Register</h2>
      <input className="reg-input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value) } />
        <br />
        <input className="reg-input" type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />
        <button className="reg-btn" onClick={handleRegister}> Register</button>
    </div>
  );
}

export default RegisterPage
