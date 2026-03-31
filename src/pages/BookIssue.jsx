import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BookIssue() {
  const navigate = useNavigate();
  const location = useLocation();

  // Data from previous page
  const { selectedBook } = location.state || {};

  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState("");

  const handleConfirm = () => {
    if (!issueDate || !returnDate) {
      setMessage("Please fill all required fields");
      return;
    }

    setMessage("");
    alert("Book Issued Successfully!");
    navigate("/transactions");
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Chart
        </span>

        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/transactions")}>
          Home
        </span>
      </div>

      <h2>Book Issue</h2>

      {/* Form */}
      <div style={{ marginTop: "20px" }}>

        <div>
          <label>Book Name:</label>
          <input value={selectedBook?.name || ""} disabled />
        </div>

        <div>
          <label>Author:</label>
          <input value={selectedBook?.author || ""} disabled />
        </div>

        <div>
          <label>Issue Date:</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => {
              const selectedDate = e.target.value;
              setIssueDate(selectedDate);

              //  AUTO CALCULATE RETURN DATE (+15 days)
              const date = new Date(selectedDate);
              date.setDate(date.getDate() + 15);

              const formatted = date.toISOString().split("T")[0];
              setReturnDate(formatted);
            }}
          />
        </div>

        <div>
          <label>Return Date:</label>
          <input type="date" value={returnDate} readOnly />
        </div>

        <div>
          <label>Remarks:</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
          />
        </div>

      </div>

      {/* Message */}
      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/search-results")}>Cancel</button>
        <button onClick={handleConfirm} style={{ marginLeft: "10px" }}>
          Confirm
        </button>
      </div>

      {/* Logout */}
      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Log Out
        </span>
      </div>

    </div>
  );
}

export default BookIssue;