import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function SearchResults() {
  const navigate = useNavigate();
  const location = useLocation();

  const { book, author } = location.state || {};

  const [selected, setSelected] = useState("");
  const [message, setMessage] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  // Dummy data (Excel style)
  const books = [
    { id: 1, name: "Java", author: "James", serial: "S1", available: "Y" },
    { id: 2, name: "Python", author: "John", serial: "S2", available: "Y" },
    { id: 3, name: "React", author: "Robin", serial: "S3", available: "Y" },
    { id: 4, name: "Node", author: "Alex", serial: "S4", available: "N" },
  ];

  const handleNext = () => {
    if (!selectedBook) {
      setMessage("Please select a book");
      return;
    }
    navigate("/book-issue", {
      state: { selectedBook: selectedBook},
    });
  };

  return (
    <div style={{ padding: "20px" }}>

      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Chart
        </span>

        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/book-available")}>
          Back
        </span>
      </div>

      <h2>Search Results</h2>

      {/* Table */}
      <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>Book Name</th>
            <th>Author Name</th>
            <th>Serial Number</th>
            <th>Available</th>
            <th>Select to issue the book</th>
          </tr>
        </thead>

        <tbody>
        {books.map((book, index) => (
        <tr key={index}>
            <td>{book.name}</td>
            <td>{book.author}</td>
            <td>{book.serial}</td>
            <td>{book.available}</td>

            <td>
            {book.available === "Y" ? (
                <input
                type="radio"
                name="selectBook"
                onChange={() => setSelectedBook(book)} // 🔥 yaha store ho rha hai
                />
            ) : (
                "Not Available"
            )}
            </td>
        </tr>
        ))}
        </tbody>
      </table>

      {/* Message */}
      {message && <p style={{ color: "red" }}>{message}</p>}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/book-available")}>Cancel</button>
        <button onClick={handleNext} style={{ marginLeft: "10px" }}>
          Next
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

export default SearchResults;