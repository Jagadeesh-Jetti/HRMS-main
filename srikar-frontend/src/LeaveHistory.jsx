import React, { useState } from "react";

const LeaveHistory = () => {
  const [search, setSearch] = useState("");

  const leaveRecords = [
    {
      id: 1,
      type: "Casual Leave",
      startDate: "2025-04-10",
      endDate: "2025-04-12",
      status: "Approved",
      reason: "Family trip",
    },
    {
      id: 2,
      type: "Sick Leave",
      startDate: "2025-03-02",
      endDate: "2025-03-04",
      status: "Rejected",
      reason: "Fever and rest",
    },
    {
      id: 3,
      type: "Earned Leave",
      startDate: "2025-02-15",
      endDate: "2025-02-17",
      status: "Pending",
      reason: "Personal work",
    },
  ];

  const filteredRecords = leaveRecords.filter((record) =>
    Object.values(record)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getStatusStyle = (status) => {
    const base = {
      padding: "6px 14px",
      borderRadius: "20px",
      fontWeight: "600",
      fontSize: "13px",
      display: "inline-block",
      textTransform: "uppercase",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      animation: "fadeIn 0.5s ease",
    };
    if (status === "Approved")
      return { ...base, backgroundColor: "#d4edda", color: "#2e7d32" };
    if (status === "Rejected")
      return { ...base, backgroundColor: "#f8d7da", color: "#c62828" };
    if (status === "Pending")
      return { ...base, backgroundColor: "#fff3cd", color: "#856404" };
    return base;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Leave History</h2>
      <p style={styles.subheading}>
        Track your submitted leave requests and their status.
      </p>

      <input
        type="text"
        placeholder="🔍 Search by type, status or reason..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Leave Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length > 0 ? (
              filteredRecords.map((record, index) => (
                <tr
                  key={record.id}
                  style={index % 2 === 0 ? styles.evenRow : styles.oddRow}
                  className="leave-row"
                >
                  <td>{record.type}</td>
                  <td>{record.startDate}</td>
                  <td>{record.endDate}</td>
                  <td>
                    <span style={getStatusStyle(record.status)}>
                      {record.status}
                    </span>
                  </td>
                  <td>{record.reason}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={styles.noData}>
                  No leave records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px 5%",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#f4f6fb",
    minHeight: "100vh",
    animation: "fadeIn 1s ease",
  },
  heading: {
    fontSize: "28px",
    color: "#0a66c2",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  subheading: {
    fontSize: "16px",
    color: "#555",
    marginBottom: "20px",
  },
  searchInput: {
    padding: "12px 14px",
    width: "100%",
    maxWidth: "420px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginBottom: "25px",
    fontSize: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
  },
  tableWrapper: {
    overflowX: "auto",
    backgroundColor: "#fff",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "750px",
  },
  evenRow: {
    backgroundColor: "#ffffff",
    transition: "background 0.3s ease",
  },
  oddRow: {
    backgroundColor: "#f9fbfd",
    transition: "background 0.3s ease",
  },
  noData: {
    textAlign: "center",
    padding: "25px",
    color: "#777",
    fontStyle: "italic",
  },
};

// Inject extra CSS for hover + sticky headers
if (typeof window !== "undefined" && !document.getElementById("leaveHistoryStyles")) {
  const styleTag = document.createElement("style");
  styleTag.id = "leaveHistoryStyles";
  styleTag.innerHTML = `
    @keyframes fadeIn {
      from {opacity: 0; transform: translateY(10px);}
      to {opacity: 1; transform: translateY(0);}
    }
    thead th {
      background-color: #0a66c2;
      color: white;
      padding: 14px;
      text-align: left;
      position: sticky;
      top: 0;
      z-index: 2;
    }
    tbody td {
      padding: 12px 14px;
      border-bottom: 1px solid #eee;
    }
    .leave-row:hover {
      background-color: #e9f3ff !important;
      transition: background 0.3s ease;
    }
  `;
  document.head.appendChild(styleTag);
}

export default LeaveHistory;
