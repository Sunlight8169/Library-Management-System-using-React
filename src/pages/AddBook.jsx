import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    type: "book",
    name: "",
    date: "",
    quantity: 1,
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = () => {
    const { name, date, quantity } = form;

    if (!name || !date || !quantity) {
      setMessage("All fields are required");
      return;
    }

    setMessage("Book/Movie added successfully!");
  };

  // Cancel
  const handleCancel = () => {
    setForm({
      type: "book",
      name: "",
      date: "",
      quantity: 1,
    });
    setMessage("");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Chart
        </span>

        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/admin-home")}>
          Home
        </span>
      </div>

      <h2>Add Book/Movie</h2>

      {/* Form */}
      <table style={{ marginTop: "20px" }}>
        <tbody>

          {/* Radio */}
          <tr>
            <td>Type</td>
            <td>
              <label>
                <input
                  type="radio"
                  name="type"
                  value="book"
                  checked={form.type === "book"}
                  onChange={handleChange}
                />
                Book
              </label>

              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="type"
                  value="movie"
                  onChange={handleChange}
                />
                Movie
              </label>
            </td>
          </tr>

          <tr>
            <td>Book/Movie Name</td>
            <td>
              <input name="name" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Date of Procurement</td>
            <td>
              <input type="date" name="date" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Quantity/Copies</td>
            <td>
              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
              />
            </td>
          </tr>

        </tbody>
      </table>

      {/* Message */}
      {message && <p style={{ color: "green" }}>{message}</p>}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleCancel}>Cancel</button>
        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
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

export default AddBook;