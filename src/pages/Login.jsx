import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';



const Login = () => {
    const [email, setEmail] = useState('');
    const [ password, setPassword] = useState('');
    const navigate = useNavigate('');

    const handelLogin = async () => {
        try {
            //send login request to backend
            const response = await axios.post('http://localhost:5000/api/auth/login', {email, password });
            alert('Login successful');
            navigate('/home')
            // redirect to homepage or dashboard after login (handle this later)
        }catch (error) {
            console.error('Login failed', error);
            alert('Failed to login');
        }
    };

  return (
    <div className='login-container'>
      <h2 className='login-title'>Login</h2>
      <input className='login-input'
      placeholder="Email" 
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <input className='login-input'
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)} 
      />
      <br />
      <button className='login-btn' onClick={handelLogin}> Login</button>
      <br />

      {/*forgot password link*/}
      <Link to="/forgot-password" style={{color:'blue'}}>
      Forgot Password?
      </Link>
    </div>
  );
}

export default Login;
