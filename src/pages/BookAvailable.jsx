import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

function BookAvailable() {
  const navigate = useNavigate();
  const location = useLocation();

  const [book, setBook] = useState("");
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");

    const handleSearch = () => {
    if (!book && !author) {
        setMessage("Please select Book or Author");
        return;
    }

    setMessage("");

    // Passing data to next page
    navigate("/search-results", {
        state: { book, author }
    });
    };

  return (
    <div style={{ padding: "20px" }}>

      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Chart
        </span>

        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/transactions")}>
          Back
        </span>
      </div>

      <h2>Book Availability</h2>

      {/* Form */}
      <table style={{ marginTop: "20px" }}>
        <tbody>

          <tr>
            <td>Enter Book Name</td>
            <td>
              <select value={book} onChange={(e) => setBook(e.target.value)}>
                <option value="">Select</option>
                <option>Java</option>
                <option>Python</option>
                <option>React</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Enter Author</td>
            <td>
              <select value={author} onChange={(e) => setAuthor(e.target.value)}>
                <option value="">Select</option>
                <option>James</option>
                <option>John</option>
                <option>Robin</option>
              </select>
            </td>
          </tr>

        </tbody>
      </table>

      {/* Message */}
      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/transactions")}>Back</button>
        <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
          Search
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

export default BookAvailable;