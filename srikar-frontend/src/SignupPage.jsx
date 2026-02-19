import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const [role, setRole] = useState('employee');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [focusedInput, setFocusedInput] = useState(null);

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!username || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    alert('Signup successful! You can now login.');
    navigate('/login');
  };

  // Styles (same as login page)
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '20px',
  };

  const formStyle = {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    padding: '40px 30px',
    boxSizing: 'border-box',
  };

  const headingStyle = {
    textAlign: 'center',
    marginBottom: '25px',
    color: '#222',
    fontWeight: '700',
    fontSize: '28px',
    letterSpacing: '1.2px',
  };

  const labelStyle = {
    display: 'block',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#444',
    fontSize: '14px',
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 15px',
    marginBottom: '20px',
    borderRadius: '8px',
    border: '1.8px solid #ccc',
    fontSize: '16px',
    transition: 'border-color 0.3s ease',
  };

  const inputFocusStyle = {
    borderColor: '#007bff',
    outline: 'none',
    boxShadow: '0 0 5px #007bff',
  };

  const buttonStyle = {
    width: '100%',
    padding: '14px',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  const errorStyle = {
    color: '#d32f2f',
    backgroundColor: '#ffcdd2',
    borderRadius: '6px',
    padding: '10px',
    marginBottom: '15px',
    textAlign: 'center',
    fontWeight: '600',
  };

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleSignup}>
        <h2 style={headingStyle}>SIGN UP</h2>

        {error && <div style={errorStyle}>{error}</div>}

        <label htmlFor="role" style={labelStyle}>Role:</label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            ...inputStyle,
            ...(focusedInput === 'role' ? inputFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('role')}
          onBlur={() => setFocusedInput(null)}
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <label htmlFor="username" style={labelStyle}>Username:</label>
        <input
          id="username"
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{    
            ...inputStyle,
            ...(focusedInput === 'username' ? inputFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('username')}
          onBlur={() => setFocusedInput(null)}
        />

        <label htmlFor="email" style={labelStyle}>Email:</label>
        <input
          id="email"
          type="email"      
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            ...inputStyle,
            ...(focusedInput === 'email' ? inputFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('email')}
          onBlur={() => setFocusedInput(null)}
        />

        <label htmlFor="password" style={labelStyle}>Password:</label>
        <input
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            ...inputStyle,
            ...(focusedInput === 'password' ? inputFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('password')}
          onBlur={() => setFocusedInput(null)}
        />

        <label htmlFor="confirmPassword" style={labelStyle}>Confirm Password:</label>
        <input
          id="confirmPassword"
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{
            ...inputStyle,
            ...(focusedInput === 'confirmPassword' ? inputFocusStyle : {}),
          }}
          onFocus={() => setFocusedInput('confirmPassword')}
          onBlur={() => setFocusedInput(null)}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={e => (e.target.style.backgroundColor = '#1e7e34')}
          onMouseLeave={e => (e.target.style.backgroundColor = '#28a745')}
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignupPage;
