// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';
import EmployerDashboard from './EmployerDashboard';
import AdminDashboard from './AdminDashboard';
import ApplyLeave from './ApplyLeave';
import LeaveHistory from './LeaveHistory';
import LeaveStatus from './LeaveStatus';
import ManageRequests from './ManageRequests';
import ManageEmployees from './ManageEmployees';
import Reports from './Reports';
import Settings from './Settings';
import NotFound from './NotFound';
import SendEmailPage from './SendEmailPage';
import ViewEmailsPage from './ViewEmailsPage';
import Payslips from './Payslips'; 
import TaskTimeSheets from './TaskTimeSheets';  

function App() {
  const [emails, setEmails] = useState([]);

  const handleSendEmail = (email) => {
    setEmails((prevEmails) => [...prevEmails, email]);
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/employer-dashboard" element={<EmployerDashboard />} />
        <Route path="/apply-leave" element={<ApplyLeave />} />
        <Route path="/leave-history" element={<LeaveHistory />} />
        <Route path="/leave-status" element={<LeaveStatus />} />
         <Route path="/payslips" element={<Payslips />} />
        <Route path="/task-time-sheets" element={<TaskTimeSheets />} /> {/* Task & Time Sheets route */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin/requests" element={<ManageRequests />} />
        <Route path="/admin/employees" element={<ManageEmployees />} />
        <Route path="/admin/reports" element={<Reports />} />
        <Route path="/admin/settings" element={<Settings />} />
        <Route path="/send-email" element={<SendEmailPage onSendEmail={handleSendEmail} />} />
        <Route path="/admin/emails" element={<ViewEmailsPage emails={emails} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
