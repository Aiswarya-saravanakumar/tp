export default function ForeignPackages() {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Foreign Packages</h1>
      <p>Explore our exciting foreign travel packages.</p>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <div style={{ padding: "20px", backgroundColor: "white", borderRadius: "15px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", width: "250px" }}>
          <h3>Europe Tour</h3>
          <p>10 days of adventure across Europe.</p>
        </div>
        <div style={{ padding: "20px", backgroundColor: "white", borderRadius: "15px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", width: "250px" }}>
          <h3>Asia Explorer</h3>
          <p>Explore the wonders of Asia in 7 days.</p>
        </div>
      </div>
    </div>
  );
}