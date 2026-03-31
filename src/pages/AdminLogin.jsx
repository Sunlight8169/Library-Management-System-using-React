import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (!userId || !password) {
      setError("Please enter User ID and Password");
      return;
    }

    // FIX: define id & pass
    const id = userId.trim().toLowerCase();
    const pass = password.trim().toLowerCase();

    if (id === "adm" && pass === "adm") {
      navigate("/admin-home");
    } else if (id === "user" && pass === "user") {
      navigate("/user-home");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleCancel = () => {
    setUserId("");
    setPassword("");
    setError("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Library Management System</h2>

        <input
          style={styles.input}
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={styles.buttonContainer}>
          <button style={styles.button} onClick={handleCancel}>
            Cancel
          </button>
          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e4e4e4",
  },
  box: {
    backgroundColor: "#79a0df",
    padding: "50px",
    borderRadius: "20px",
    width: "300px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "15px",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #cd9aea",
    fontSize: "14px",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
  },
  button: {
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#207de8",
    color: "#0f0303f0",
    fontSize: "14px",
  },
};

export default AdminLogin;