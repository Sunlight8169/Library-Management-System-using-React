import { useNavigate } from "react-router-dom";

function ActiveIssues() {
  const navigate = useNavigate();

  const data = [
    {
      serial: "B101",
      name: "Java Programming",
      memberId: "M101",
      issueDate: "2026-03-01",
      returnDate: "2026-03-15",
    },
    {
      serial: "B102",
      name: "Python Basics",
      memberId: "M102",
      issueDate: "2026-03-05",
      returnDate: "2026-03-20",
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
        Active Issues
      </h2>

      {/* Table */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "90%",
            textAlign: "center",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>Serial No Book/Movie</th>
              <th>Name of Book/Movie</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.serial}</td>
                <td>{d.name}</td>
                <td>{d.memberId}</td>
                <td>{d.issueDate}</td>
                <td>{d.returnDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Back Button */}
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

export default ActiveIssues;