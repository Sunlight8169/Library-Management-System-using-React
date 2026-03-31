import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddMembership() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    contactName: "",
    address: "",
    aadhaar: "",
    startDate: "",
    endDate: "",
    membership: "6 months",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validate form
  const handleSubmit = () => {
    const {
      firstName,
      lastName,
      contactName,
      address,
      aadhaar,
      startDate,
      endDate,
    } = form;

    if (
      !firstName ||
      !lastName ||
      !contactName ||
      !address ||
      !aadhaar ||
      !startDate ||
      !endDate
    ) {
      setError("All fields are required");
      setSuccess("");
      return;
    }

    setError("");
    setSuccess("Membership added successfully!");
  };

  const handleCancel = () => {
    setForm({
      firstName: "",
      lastName: "",
      contactName: "",
      address: "",
      aadhaar: "",
      startDate: "",
      endDate: "",
      membership: "6 months",
    });
    setError("");
    setSuccess("");
  };

  return (
    <div style={styles.container}>
      {/* Top */}
      <div style={styles.topBar}>
        <span style={styles.link} onClick={() => navigate("/")}>
          Chart
        </span>
        <span style={styles.link} onClick={() => navigate("/admin-home")}>
          Home
        </span>
      </div>

      <h2>Add Membership</h2>

      {/* Form Table */}
      <table style={styles.table}>
        <tbody>
          <tr>
            <td>First Name</td>
            <td>
              <input name="firstName" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Last Name</td>
            <td>
              <input name="lastName" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Contact Name</td>
            <td>
              <input name="contactName" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Contact Address</td>
            <td>
              <input name="address" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Aadhaar Card No</td>
            <td>
              <input name="aadhaar" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Start Date</td>
            <td>
              <input type="date" name="startDate" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>End Date</td>
            <td>
              <input type="date" name="endDate" onChange={handleChange} />
            </td>
          </tr>

          <tr>
            <td>Membership</td>
            <td>
              <label>
                <input
                  type="radio"
                  name="membership"
                  value="6 months"
                  checked={form.membership === "6 months"}
                  onChange={handleChange}
                />
                6 months
              </label>

              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="membership"
                  value="1 year"
                  onChange={handleChange}
                />
                1 Year
              </label>

              <label style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="membership"
                  value="2 years"
                  onChange={handleChange}
                />
                2 Years
              </label>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Messages */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {/* Buttons */}
      <div style={styles.buttons}>
        <button onClick={handleCancel}>Cancel</button>
        <button onClick={handleSubmit}>Confirm</button>
      </div>

      {/* Logout */}
      <div style={styles.logout}>
        <span style={styles.link} onClick={() => navigate("/")}>
          Log Out
        </span>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
  },
  link: {
    color: "blue",
    cursor: "pointer",
    textDecoration: "underline",
  },
  table: {
    marginTop: "20px",
    borderCollapse: "collapse",
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    gap: "10px",
  },
  logout: {
    marginTop: "20px",
    textAlign: "right",
  },
};

export default AddMembership;