import { useNavigate } from "react-router-dom";

function Maintenance() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Top Bar */}
      <div style={styles.topBar}>
        <span
          style={styles.link}
          onClick={() => navigate("/")}
        >
          Chart
        </span>

        <span
          style={styles.link}
          onClick={() => navigate("/admin-home")}
        >
          Home
        </span>
      </div>

      <h2>Housekeeping</h2>

      {/* Table */}
        <table style={styles.table}>
        <tbody>
            <tr>
            <td style={styles.tdLabel}>Membership</td>
            <td style={styles.td}>
                <span
                style={styles.link}
                onClick={() => navigate("/add-membership")}
                >
                Add
                </span>
                &nbsp;&nbsp;
                <span
                style={styles.link}
                onClick={() => navigate("/update-membership")}
                >
                Update
                </span>
            </td>
            </tr>

            <tr>
            <td style={styles.tdLabel}>Books/Movies</td>
            <td style={styles.td}>
                <span
                style={styles.link}
                onClick={() => navigate("/add-book")}
                >
                Add
                </span>
                &nbsp;&nbsp;
                <span
                style={styles.link}
                onClick={() => navigate("/update-book")}
                >
                Update
                </span>
            </td>
            </tr>

            <tr>
            <td style={styles.tdLabel}>User Management</td>
            <td style={styles.td}>
                <span
                style={styles.link}
                onClick={() => navigate("/user-management")}
                >
                Add
                </span>
                &nbsp;&nbsp;
                <span
                style={styles.link}
                onClick={() => navigate("/user-management")}
                >
                Update
                </span>
            </td>
            </tr>
        </tbody>
        </table>

      {/* Logout */}
      <div style={styles.logout}>
        <span
          style={styles.link}
          onClick={() => navigate("/")}
        >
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
  },
  link: {
    color: "#007bff",
    cursor: "pointer",
    textDecoration: "underline",
  },
  table: {
    marginTop: "20px",
    borderCollapse: "collapse",
  },
  logout: {
    marginTop: "20px",
    textAlign: "right",
  },
    table: {
  marginTop: "20px",
  borderCollapse: "collapse",
  width: "40%",
},

td: {
  border: "1px solid black",
  padding: "10px",
},

tdLabel: {
  border: "1px solid black",
  padding: "10px",
  fontWeight: "bold",
  backgroundColor: "#f2f2f2",
},
};

export default Maintenance;