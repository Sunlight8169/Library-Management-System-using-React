import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserManagement() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("new"); // new / existing
  const [name, setName] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name) {
      setMessage("Name is required");
      return;
    }

    if (mode === "new") {
      setMessage("New user added successfully!");
    } else {
      setMessage("User updated successfully!");
    }
  };

  const handleCancel = () => {
    setName("");
    setIsActive(false);
    setIsAdmin(false);
    setMessage("");
    setMode("new");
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

      <h2>User Management</h2>

      {/* Form */}
      <table style={{ marginTop: "20px" }}>
        <tbody>

          {/* Mode */}
          <tr>
            <td>User Type</td>
            <td>
              <label>
                <input
                  type="radio"
                  value="new"
                  checked={mode === "new"}
                  onChange={(e) => setMode(e.target.value)}
                />
                New User
              </label>

              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  value="existing"
                  onChange={(e) => setMode(e.target.value)}
                />
                Existing User
              </label>
            </td>
          </tr>

          {/* Name */}
          <tr>
            <td>Name</td>
            <td>
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </td>
          </tr>

          {/* Status */}
          <tr>
            <td>Status</td>
            <td>
              <label>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={() => setIsActive(!isActive)}
                />
                Active
              </label>
            </td>
          </tr>

          {/* Admin */}
          <tr>
            <td>Admin</td>
            <td>
              <label>
                <input
                  type="checkbox"
                  checked={isAdmin}
                  onChange={() => setIsAdmin(!isAdmin)}
                />
                Admin
              </label>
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

export default UserManagement;