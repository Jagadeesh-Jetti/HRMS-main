// src/HomePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
// import logo from './assets/rayden-icon.png'; // NEW IMAGE ADDED

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Background animation div */}
      <div style={styles.animatedBackground}></div>

      <h1 style={styles.heading}>RAYDEN HR Management System</h1>
      <p style={styles.subHeading}>
        Streamline Your HR, Payroll & Leave Management
      </p>

      {/* NEW IMAGE DISPLAYED */}
      {/* <img src={logo} alt="RAYDEN LOGO" style={styles.image} /> */}

      <button
        style={styles.button}
        onClick={() => navigate('/login')}
        className="homepage-button"
      >
        Login
      </button>
    </div>
  );
};

const styles = {
  container: {
    position: 'relative',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#e6f2ff',
    color: '#003366',
    overflow: 'hidden',
    padding: '0 20px',
    textAlign: 'center',
  },
  animatedBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '200%',
    height: '100%',
    backgroundImage: `repeating-linear-gradient(
      45deg,
      #3399ff 0px,
      #3399ff 10px,
      #66a3ff 10px,
      #66a3ff 20px
    )`,
    animation: 'moveStripes 20s linear infinite',
    opacity: 0.1,
    zIndex: 0,
    pointerEvents: 'none',
  },
  heading: {
    fontSize: '3.2rem',
    marginBottom: '10px',
    background: 'linear-gradient(90deg, #003366, #3399ff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    textShadow: '1px 1px 6px rgba(0,0,0,0.15)',
    animation: 'slideDown 1.5s ease forwards',
    zIndex: 1,
  },
  subHeading: {
    fontSize: '1.2rem',
    marginBottom: '30px',
    color: '#004080',
    animation: 'fadeIn 2s ease forwards',
    zIndex: 1,
  },
  image: {
    width: '200px',
    height: 'auto',
    borderRadius: '15px',
    marginBottom: '30px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
    objectFit: 'contain',
    zIndex: 1,
    backgroundColor: '#fff',
    padding: '10px',
  },
  button: {
    padding: '14px 40px',
    fontSize: '18px',
    borderRadius: '30px',
    border: 'none',
    backgroundColor: '#3399ff',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 8px 15px rgba(51, 153, 255, 0.4)',
    transition: 'all 0.3s ease',
    zIndex: 1,
  },
};

// Add keyframes & hover styles
const styleSheet = `
@keyframes fadeIn {
  0% {opacity: 0;}
  100% {opacity: 1;}
}
@keyframes slideDown {
  0% {transform: translateY(-30px); opacity: 0;}
  100% {transform: translateY(0); opacity: 1;}
}
@keyframes moveStripes {
  0% {background-position: 0 0;}
  100% {background-position: 1000px 0;}
}

/* Hover effect for button */
.homepage-button:hover {
  background-color: #66a3ff;
  transform: scale(1.05);
  box-shadow: 0 12px 20px rgba(51, 153, 255, 0.5);
}
`;

// Inject CSS keyframes into <head> only once
if (
  typeof window !== 'undefined' &&
  !document.getElementById('homePageAnimations')
) {
  const styleTag = document.createElement('style');
  styleTag.id = 'homePageAnimations';
  styleTag.innerHTML = styleSheet;
  document.head.appendChild(styleTag);
}

export default HomePage;
