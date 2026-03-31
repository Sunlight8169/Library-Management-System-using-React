import { useNavigate } from "react-router-dom";

function ReportBooks() {
  const navigate = useNavigate();

  const data = [
    {
      name: "Java",
      author: "James",
      category: "Programming",
      status: "Available",
      cost: "500",
      date: "2026-03-01",
    },
    {
      name: "Python",
      author: "John",
      category: "Programming",
      status: "Issued",
      cost: "600",
      date: "2026-03-05",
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

      <h2 style={{ textAlign: "center" }}>Master List of Books</h2>

      {/* Center Table */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <table
          border="1"
          cellPadding="10"
          style={{
            borderCollapse: "collapse",
            width: "80%",
            textAlign: "center",
          }}
        >
          <thead style={{ backgroundColor: "#f2f2f2" }}>
            <tr>
              <th>Name of Movie</th>
              <th>Author Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Cost</th>
              <th>Procurement Date</th>
            </tr>
          </thead>

          <tbody>
            {data.map((b, i) => (
              <tr key={i}>
                <td>{b.name}</td>
                <td>{b.author}</td>
                <td>{b.category}</td>
                <td>{b.status}</td>
                <td>{b.cost}</td>
                <td>{b.date}</td>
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
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Log Out
        </span>
      </div>

    </div>
  );
}

export default ReportBooks;