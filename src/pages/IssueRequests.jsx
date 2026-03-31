import { useNavigate } from "react-router-dom";

function IssueRequests() {
  const navigate = useNavigate();

  const data = [
    {
      memberId: "M101",
      name: "Java Programming",
      requestDate: "2026-03-10",
      fulfilledDate: "2026-03-12",
    },
    {
      memberId: "M102",
      name: "Python Basics",
      requestDate: "2026-03-15",
      fulfilledDate: "Pending",
    },
  ];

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

      <h2 style={{ textAlign: "center" }}>Issue Requests</h2>

      {/* Table */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "80%",
            textAlign: "center",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.2)",
          }}
        >
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>Membership Id</th>
              <th>Name of Book/Movie</th>
              <th>Requested Date</th>
              <th>Request Fulfilled Date</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d, i) => (
              <tr key={i}>
                <td>{d.memberId}</td>
                <td>{d.name}</td>
                <td>{d.requestDate}</td>
                <td>{d.fulfilledDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Back */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button onClick={() => navigate("/reports")}>Back</button>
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

export default IssueRequests;