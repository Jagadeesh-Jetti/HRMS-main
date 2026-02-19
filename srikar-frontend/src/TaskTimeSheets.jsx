import React, { useState } from 'react';

const TaskTimeSheets = () => {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [taskDate, setTaskDate] = useState('');
  const [status, setStatus] = useState('Pending');
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const calculateHours = (start, end) => {
    const startDate = new Date(`1970-01-01T${start}:00`);
    const endDate = new Date(`1970-01-01T${end}:00`);
    const diff = (endDate - startDate) / (1000 * 60 * 60);
    return diff > 0 ? diff.toFixed(2) : 0;
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskName.trim()) return setError('Task name is required.');
    if (!startTime || !endTime) return setError('Start and End times are required.');
    if (calculateHours(startTime, endTime) <= 0) return setError('End time must be after Start time.');

    const newTask = {
      id: Date.now(),
      taskName,
      startTime,
      endTime,
      hours: calculateHours(startTime, endTime),
      taskDate,
      status,
    };

    setTasks([...tasks, newTask]);
    setTaskName('');
    setStartTime('');
    setEndTime('');
    setTaskDate('');
    setStatus('Pending');
    setError('');
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all tasks?')) {
      setTasks([]);
    }
  };

  const handleExportCSV = () => {
    const csvContent = 'data:text/csv;charset=utf-8,' +
      ['Task,Start Time,End Time,Hours,Status,Date']
        .concat(
          tasks.map(t =>
            `${t.taskName},${t.startTime},${t.endTime},${t.hours},${t.status},${t.taskDate}`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'task_timesheet.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredTasks = tasks.filter(task =>
    task.taskName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalHours = filteredTasks.reduce((sum, task) => sum + parseFloat(task.hours), 0).toFixed(2);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📝 Task & Time Sheets</h2>

      <form style={styles.form} onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          style={styles.input}
        />
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          style={styles.input}
        />
        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={taskDate}
          onChange={(e) => setTaskDate(e.target.value)}
          style={styles.input}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={styles.input}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button type="submit" style={styles.button}>➕ Add Task</button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      <input
        type="text"
        placeholder="Search by task name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={styles.searchInput}
      />

      <button onClick={handleExportCSV} style={{ ...styles.button, backgroundColor: '#28a745', marginBottom: '15px' }}>
        ⬇️ Export to CSV
      </button>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Task</th>
            <th>Start</th>
            <th>End</th>
            <th>Hours</th>
            <th>Status</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.length > 0 ? (
            filteredTasks.map(({ id, taskName, startTime, endTime, hours, status, taskDate }) => (
              <tr key={id}>
                <td>{taskName}</td>
                <td>{startTime}</td>
                <td>{endTime}</td>
                <td>{hours}</td>
                <td>{status}</td>
                <td>{taskDate || '—'}</td>
                <td>
                  <button onClick={() => handleDelete(id)} style={styles.deleteBtn}>🗑️</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={styles.noData}>No tasks found.</td>
            </tr>
          )}
        </tbody>
        {filteredTasks.length > 0 && (
          <tfoot>
            <tr>
              <td colSpan="3" style={{ textAlign: 'right', fontWeight: 'bold' }}>Total Hours:</td>
              <td colSpan="4" style={{ fontWeight: 'bold' }}>{totalHours}</td>
            </tr>
          </tfoot>
        )}
      </table>

      {filteredTasks.length > 0 && (
        <div style={styles.summaryBox}>
          <p>📌 Total Tasks: <strong>{filteredTasks.length}</strong></p>
          <p>⏱️ Total Time Logged: <strong>{totalHours} hours</strong></p>
        </div>
      )}

      {tasks.length > 0 && (
        <div style={{ textAlign: 'right', marginTop: '20px' }}>
          <button onClick={handleClearAll} style={styles.clearBtn}>🧹 Clear All</button>
        </div>
      )}
    </div>
  );
};

// Styles
const styles = {
  container: {
    padding: '40px 5%',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f0f4f8',
    minHeight: '100vh',
  },
  heading: {
    fontSize: '28px',
    color: '#0a66c2',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    gap: '12px',
    marginBottom: '15px',
    flexWrap: 'wrap',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    flex: '1 1 160px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#0a66c2',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
  },
  searchInput: {
    padding: '10px',
    fontSize: '16px',
    width: '100%',
    marginBottom: '20px',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  error: {
    color: '#d32f2f',
    fontWeight: '500',
    marginBottom: '10px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '14px',
  },
  clearBtn: {
    padding: '8px 16px',
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500',
  },
  noData: {
    textAlign: 'center',
    padding: '20px',
    fontStyle: 'italic',
    color: '#888',
  },
  summaryBox: {
    marginTop: '20px',
    fontSize: '15px',
    color: '#333',
  },
};

export default TaskTimeSheets;
