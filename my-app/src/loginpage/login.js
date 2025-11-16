import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../loginpage/login.css';
import logo from '../images/logo2.png';
import Google from '../images/GGG.jpg';
import FB from '../images/FFF.jpg';
import X from '../images/XXX.jpg';
import Sitting from '../images/SITTING.jpg';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const GUEST_USERNAME = 'Guest';
const GUEST_PASSWORD = 'Guest@123';

function LoginPage() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({   //HOOKS
    identifier: '',
    password: '',
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });    
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const trimmedIdentifier = loginData.identifier.trim();

    if (trimmedIdentifier.toLowerCase() === GUEST_USERNAME.toLowerCase() && loginData.password === GUEST_PASSWORD) {
      navigate('/home');
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/api/login`, {
        identifier: trimmedIdentifier,
        password: loginData.password,
      });

      if (response.data.success) {
        navigate('/home');
      } else {
        alert('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Error during login:', error);
      const message =
        error.code === 'ERR_NETWORK'
          ? 'Unable to reach the login service. Ensure the backend is running or use the Guest credentials.'
          : 'Error during login. Please try again.';
      alert(message);
    }
  };

  return (
    <div>
      <div className="unique-header">
        <div>
          <img src={logo} alt="Logo" className="unique-logo" />
        </div>
        <h1 className="unique-heading" id="unique-heading">
          <center>
            <i>Career Crafter</i>
          </center>
        </h1>
      </div>
      <div className="unique-main-container">
        <div className="unique-logindiv">
          <img src={Sitting} alt="Left Image" width="700px" className="unique-left-image" />
        </div>
        <div className="unique-logininfo">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <div className="unique-input-group">
              <label htmlFor="unique-identifier">Username or Email:</label>
              <input
                type="text"
                id="unique-identifier"
                name="identifier"
                value={loginData.identifier}
                onChange={handleChange}
                placeholder="Guest"
                required
              />
            </div>
            <div className="unique-input-group">
              <label htmlFor="unique-password">Password:</label>
              <input
                type="password"
                id="unique-password"
                name="password"
                value={loginData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="default-credentials">
              <p>Default Username: <strong>Guest</strong></p>
              <p>Default Password: <strong>Guest@123</strong></p>
            </div>
            <div className="unique-button-group">
              <button type="submit">Sign In</button>
              <Link to="/signup">
                <button type="button">Sign Up</button>
              </Link>
            </div>
            <div className="unique-button-group">
              <a href="https://www.google.co.in/">
                <img src={Google} alt="Google Sign In" height="40px" />
              </a>
              <img src={FB} alt="Facebook Sign In" height="34px" id="unique-fb" />
              <img src={X} alt="X" height="33px" id="unique-x" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
