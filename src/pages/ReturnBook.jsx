import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ReturnBook() {
  const navigate = useNavigate();

  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [serial, setSerial] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [message, setMessage] = useState("");

  const handleConfirm = () => {
    if (!bookName || !serial || !returnDate) {
      setMessage("Please fill required fields");
      return;
    }
    setMessage("");
    alert("Book Returned Successfully!");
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

      <h2>Return Book</h2>

      {/* Form */}
      <div style={{ marginTop: "20px" }}>

        <div>
          <label>Book Name:</label>
          <input value={bookName} onChange={(e) => setBookName(e.target.value)} />
        </div>

        <div>
          <label>Author:</label>
          <textarea value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>

        <div>
          <label>Serial No:</label>
          <input value={serial} onChange={(e) => setSerial(e.target.value)} />
        </div>

        <div>
          <label>Issue Date:</label>
          <input value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
        </div>

        <div>
          <label>Return Date:</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
        </div>

        <div>
          <label>Remarks:</label>
          <textarea value={remarks} onChange={(e) => setRemarks(e.target.value)} />
        </div>

      </div>

      {/* Message */}
      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/transactions")}>Cancel</button>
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

export default ReturnBook;