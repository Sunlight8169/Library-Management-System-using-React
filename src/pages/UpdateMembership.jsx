import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UpdateMembership() {
  const navigate = useNavigate();

  const [membershipId, setMembershipId] = useState("");
  const [memberData, setMemberData] = useState(null);
  const [action, setAction] = useState("extend");
  const [message, setMessage] = useState("");

  // Fetch membership (dummy)
  const handleFetch = () => {
    if (!membershipId) {
      setMessage("Please enter Membership Number");
      return;
    }

    // Dummy data
    setMemberData({
      name: "Suraj",
      type: "6 months",
    });

    setMessage("Membership data loaded");
  };

  // Confirm action
  const handleConfirm = () => {
    if (!memberData) {
      setMessage("Please fetch membership first");
      return;
    }

    if (action === "extend") {
      setMessage("Membership Extended by 6 months");
    } else {
      setMessage("Membership Cancelled");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Chart
        </span>

        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/admin-home")}
        >
          Home
        </span>
      </div>

      <h2>Update Membership</h2>

      {/* Membership ID */}
      <div>
        <label>Membership Number: </label>
        <input
          value={membershipId}
          onChange={(e) => setMembershipId(e.target.value)}
        />
        <button onClick={handleFetch}>Fetch</button>
      </div>

      {/* Auto-fill data */}
      {memberData && (
        <div style={{ marginTop: "20px" }}>
          <p>Name: {memberData.name}</p>
          <p>Membership Type: {memberData.type}</p>
        </div>
      )}

      {/* Options */}
      {memberData && (
        <div style={{ marginTop: "10px" }}>
          <label>
            <input
              type="radio"
              value="extend"
              checked={action === "extend"}
              onChange={(e) => setAction(e.target.value)}
            />
            Extend Membership (6 months)
          </label>

          <label style={{ marginLeft: "10px" }}>
            <input
              type="radio"
              value="cancel"
              checked={action === "cancel"}
              onChange={(e) => setAction(e.target.value)}
            />
            Cancel Membership
          </label>
        </div>
      )}

      {/* Message (IMPORTANT PART) */}
      {message && (
        <p style={{ marginTop: "10px", color: "green" }}>{message}</p>
      )}

      {/* Buttons */}
      <div style={{ marginTop: "20px" }}>
        <button onClick={handleConfirm}>Confirm</button>
      </div>

      {/* Logout */}
      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Log Out
        </span>
      </div>
    </div>
  );
}

export default UpdateMembership;