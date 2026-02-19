// src/SendEmailPage.js
import React, { useState } from 'react';

const SendEmailPage = ({ onSendEmail }) => {
  const [to, setTo] = useState('Admin');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && subject && message && to) {
      onSendEmail({
        to,
        email,
        subject,
        message,
        date: new Date().toLocaleString(),
      });
      setTo('Admin');
      setEmail('');
      setSubject('');
      setMessage('');
      alert(`Email sent to ${to}!`);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Send Email</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <label>
          To:
          <select value={to} onChange={(e) => setTo(e.target.value)} style={styles.select}>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="HR">HR</option>
          </select>
        </label>
        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={styles.input}
          required
        />
        <textarea
          placeholder="Your Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
          required
        />
        <button type="submit" style={styles.button}>Send Email</button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    maxWidth: '500px',
  },
  select: {
    padding: '10px',
    fontSize: '16px',
    marginTop: '5px',
    marginBottom: '10px',
    width: '100%',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
  },
  textarea: {
    padding: '10px',
    fontSize: '16px',
    minHeight: '100px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
  },
};

export default SendEmailPage;
