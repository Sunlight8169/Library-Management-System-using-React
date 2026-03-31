import { useNavigate } from "react-router-dom";

function ReportMember() {
  const navigate = useNavigate();

  const data = [
    {
      id: "M101",
      name: "Rahul Sharma",
      contact: "9876543210",
      address: "Delhi",
      aadhar: "1234-5678-9012",
      startDate: "2026-01-01",
      endDate: "2026-07-01",
      status: "Active",
      fine: "0",
    },
    {
      id: "M102",
      name: "Amit Verma",
      contact: "9123456780",
      address: "Mumbai",
      aadhar: "9876-5432-1098",
      startDate: "2025-10-01",
      endDate: "2026-04-01",
      status: "Inactive",
      fine: "100",
    },
  ];

  return (
    <div style={{ padding: "20px" }}>

      {/* Top Navigation */}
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

      <h2 style={{ textAlign: "center", marginTop: "10px" }}>
        Master List of Memberships
      </h2>

      {/* Table */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "95%",
            textAlign: "center",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>Membership Id</th>
              <th>Name of Member</th>
              <th>Contact Number</th>
              <th>Contact Address</th>
              <th>Aadhar Card No</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
              <th>Amount Pending (Fine)</th>
            </tr>
          </thead>

          <tbody>
            {data.map((m, i) => (
              <tr key={i}>
                <td>{m.id}</td>
                <td>{m.name}</td>
                <td>{m.contact}</td>
                <td>{m.address}</td>
                <td>{m.aadhar}</td>
                <td>{m.startDate}</td>
                <td>{m.endDate}</td>
                <td>{m.status}</td>
                <td>{m.fine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button onClick={() => navigate("/reports")}>Back</button>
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

export default ReportMember;