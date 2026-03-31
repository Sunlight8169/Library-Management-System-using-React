import { useNavigate } from "react-router-dom";

function Reports() {
  const navigate = useNavigate();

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

      <h2>Available Reports</h2>

      <div style={{ marginTop: "20px" }}>
        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-books")}>
          Master List of Books
        </p>

        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-movies")}>
          Master List of Movies
        </p>

        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-members")}>
          Master List of Memberships
        </p>

        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-issues")}>
          Active Issues
        </p>

        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-overdue")}>
          Overdue Returns
        </p>

        <p style={{ cursor: "pointer", color: "blue" }} onClick={()=>navigate("/report-pending")}>
          Pending Issue Requests
        </p>
      </div>

      {/* Logout */}
      <div style={{ marginTop: "30px", textAlign: "right" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Log Out
        </span>
      </div>

    </div>
  );
}

export default Reports;