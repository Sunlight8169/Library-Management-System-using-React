import { useNavigate } from "react-router-dom";

function ChartPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      
      {/* Top */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Library Chart</h2>

        <span
          style={{ color: "blue", cursor: "pointer" }}
          onClick={() => navigate(-1)}
        >
          Back
        </span>
      </div>

      {/* Image */}
      <img
        src="/chart.jpg"
        alt="Library Chart"
        style={{
            maxWidth: "900px",
            width: "100%",
            marginTop: "20px",
            border: "2px solid black",
        }}
      />

    </div>
  );
}

export default ChartPage;