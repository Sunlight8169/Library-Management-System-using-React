import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UpdateBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    type: "book",
    name: "",
    serial: "",
    status: "",
    date: "",
  });

  const [message, setMessage] = useState("");

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit
  const handleSubmit = () => {
    const { name, serial, status, date } = form;

    if (!name || !serial || !status || !date) {
      setMessage("All fields are required");
      return;
    }

    if (form.type === "book") {
        setMessage("Book updated successfully!");
    } else {
        setMessage("Movie updated successfully!");
    }
  };

  // Cancel
  const handleCancel = () => {
    setForm({
      type: "book",
      name: "",
      serial: "",
      status: "",
      date: "",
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

      <h2>Update Book/Movie</h2>

      {/* Form */}
      <table style={{ marginTop: "20px" }}>
        <tbody>

          {/* Type */}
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
            <td>Serial No</td>
            <td>
              <input name="serial" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Status</td>
            <td>
              <select name="status" onChange={handleChange}>
                <option value="">Select</option>
                <option>Available</option>
                <option>Issued</option>
                <option>Lost</option>
              </select>
            </td>
          </tr>

          <tr>
            <td>Date</td>
            <td>
              <input type="date" name="date" onChange={handleChange} />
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

export default UpdateBook;