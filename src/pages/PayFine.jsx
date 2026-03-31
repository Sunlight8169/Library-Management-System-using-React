import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PayFine() {
  const navigate = useNavigate();

  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [serial, setSerial] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [actualReturnDate, setActualReturnDate] = useState("");
  const [fine, setFine] = useState(0);
  const [paid, setPaid] = useState(false);
  const [remarks, setRemarks] = useState("");

  //  Handle Issue Date
  const handleIssueDate = (e) => {
    const selected = e.target.value;
    setIssueDate(selected);

    // Auto Actual Return Date (+15 days)
    const d = new Date(selected);
    d.setDate(d.getDate() + 15);

    const formatted = d.toISOString().split("T")[0];
    setActualReturnDate(formatted);
  };

  //  Handle Return Date + Fine
  const handleReturnDate = (e) => {
    const rDate = e.target.value;
    setReturnDate(rDate);

    if (!actualReturnDate) return;

    const expected = new Date(actualReturnDate);
    const actual = new Date(rDate);

    const diff = Math.ceil((actual - expected) / (1000 * 60 * 60 * 24));

    if (diff > 0) {
      setFine(diff * 5); // ₹5 per day
    } else {
      setFine(0);
    }
  };

  const handleConfirm = () => {
    if (!issueDate || !returnDate) {
      alert("Please fill required fields");
      return;
    }

    if (fine > 0 && !paid) {
      alert("Please mark fine as paid");
      return;
    }

    alert("Transaction Completed!");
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

      <h2>Pay Fine</h2>

      {/* Form */}
      <div style={{ marginTop: "20px" }}>

        <input placeholder="Book Name" value={bookName} onChange={(e)=>setBookName(e.target.value)} />
        <br />

        <input placeholder="Author" value={author} onChange={(e)=>setAuthor(e.target.value)} />
        <br />

        <input placeholder="Serial No" value={serial} onChange={(e)=>setSerial(e.target.value)} />
        <br />

        <label>Issue Date:</label>
        <input type="date" value={issueDate} onChange={handleIssueDate} />
        <br />

        <label>Actual Return Date:</label>
        <input type="date" value={actualReturnDate} readOnly />
        <br />

        <label>Return Date:</label>
        <input type="date" value={returnDate} onChange={handleReturnDate} />
        <br />

        <label>Fine:</label>
        <input value={fine} readOnly />
        <br />

        <label>
          <input
            type="checkbox"
            checked={paid}
            onChange={(e)=>setPaid(e.target.checked)}
          />
          Fine Paid
        </label>
        <br />

        <textarea
          placeholder="Remarks"
          value={remarks}
          onChange={(e)=>setRemarks(e.target.value)}
        />

      </div>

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

export default PayFine;