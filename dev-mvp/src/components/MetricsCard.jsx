export default function MetricsCard({ title, value }) {
  return (
    <div style={{ 
        border: "1px solid #333",
        padding: "16px",
        borderRadius: "10px",
        width: "180px",
        backgroundColor: "#1e1e1e",
        boxShadow: "0 2px 8px rgba(0,0,0,0.5)"
    }}>
      <h3 style={{ color: "#fff" }}>{title}</h3>
      <p style={{ color: "#ccc" }}>{value}</p>
    </div>
  );
}