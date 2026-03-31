import { useNavigate } from "react-router-dom";

function AdminHomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Top Links */}
      <div style={styles.topBar}>
        <span style={styles.link} onClick={() => navigate("/chart")}>
        Chart
        </span>        
                <h3>Admin Home Page</h3>
        <span style={styles.link} onClick={() => navigate("/")}>
        Back
        </span>
      </div>

      {/* Navigation */}
      <div style={styles.nav}>
          <span
            style={styles.link}
            onClick={() => navigate("/maintenance")}
            onMouseOver={(e) => (e.target.style.color = "darkblue")}
            onMouseOut={(e) => (e.target.style.color = "#007bff")}
            >
            Maintenance
          </span>

          <span
            style={styles.link}
            onClick={() => navigate("/reports")}
            onMouseOver={(e) => (e.target.style.color = "darkblue")}
            onMouseOut={(e) => (e.target.style.color = "#007bff")}
            >
            Reports
            </span>

            <span
            style={styles.link}
            onClick={() => navigate("/transactions")}
            onMouseOver={(e) => (e.target.style.color = "darkblue")}
            onMouseOut={(e) => (e.target.style.color = "#007bff")}
            >
            Transactions
            </span>
      </div>

      {/* Table */}
      <h3>Product Details</h3>

      <table style={styles.table}>
        <thead>
            <tr>
            <th style={styles.th}>Code No From</th>
            <th style={styles.th}>Code No To</th>
            <th style={styles.th}>Category</th>
            </tr>
        </thead>

        <tbody>
            <tr>
            <td style={styles.td}>SC(B/M)000001</td>
            <td style={styles.td}>SC(B/M)000000</td>
            <td style={styles.td}>Science</td>
            </tr>
            <tr>
            <td style={styles.td}>EC(B/M)000001</td>
            <td style={styles.td}>EC(B/M)000000</td>
            <td style={styles.td}>Economics</td>
            </tr>
            <tr>
            <td style={styles.td}>FC(B/M)000001</td>
            <td style={styles.td}>FC(B/M)000000</td>
            <td style={styles.td}>Fiction</td>
            </tr>
            <tr>
            <td style={styles.td}>CH(B/M)000001</td>
            <td style={styles.td}>CH(B/M)000000</td>
            <td style={styles.td}>Children</td>
            </tr>
            <tr>
            <td style={styles.td}>PD(B/M)000001</td>
            <td style={styles.td}>PD(B/M)000000</td>
            <td style={styles.td}>Personal Development</td>
            </tr>
        </tbody>
        </table>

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
    fontFamily: "Arial",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  nav: {
    marginTop: "10px",
    display: "flex",
    gap: "20px",
  },
  link: {
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
    transition: "0.3s",
},
  table: {
    width: "70%",
    marginTop: "20px",
    borderCollapse: "collapse",
  },
  th: {
    border: "1px solid black",
    padding: "8px",
    backgroundColor: "#f0f0f0",
  },
  td: {
    border: "1px solid black",
    padding: "8px",
  },
  logout: {
    marginTop: "20px",
  },
};

export default AdminHomePage;