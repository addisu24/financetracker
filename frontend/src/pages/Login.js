import React, { useState } from 'react';
import { loginUser } from '../services/api';

const Login = ({ setToken, setUsername }) => {
  const [username, setUser] = useState('');
  const [password, setPass] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser({ username, password });
      setToken(data.token);
      setUsername(data.username);
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-page">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Username" value={username} onChange={e => setUser(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPass(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;