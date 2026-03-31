import { useNavigate } from "react-router-dom";

function Transactions() {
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

      <h2>Transactions</h2>

      {/* Links */}
      <div style={{ marginTop: "20px", lineHeight: "30px" }}>
        
        <p
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/book-available")}
        >
          Is book available?
        </p>

        <p
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/book-issue")}
        >
          Issue book?
        </p>

        <p
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/return-book")}
        >
          Return book?
        </p>

        <p
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate("/pay-fine")}
        >
          Pay Fine?
        </p>

      </div>

      {/* Logout */}
      <div style={{ marginTop: "40px", textAlign: "right" }}>
        <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/")}>
          Log Out
        </span>
      </div>

    </div>
  );
}

export default Transactions;