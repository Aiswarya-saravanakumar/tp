export default function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#cce7ff", 
        padding: "80px",
        borderRadius:"15px",
      }}
    >
      <h1 style={{ color: "#1a73e8", fontSize: "36px", marginBottom: "20px" }}>
        Welcome to TravelPlanner ✈️
      </h1>

      <p style={{ fontSize: "18px", color: "#333", marginBottom: "30px" }}>
        Plan your dream trips Today!
      </p>
      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", width: "200px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#1a73e8" }}>Explore Destinations</h3>
          <p>Discover amazing travel spots around the world.</p>
        </div>
        
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", width: "200px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#1a73e8" }}>Affordable Packages</h3>
          <p>Choose travel plans that suit your budget.</p>
        </div>

        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "10px", width: "200px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#1a73e8" }}>Trip Planner</h3>
          <p>Plan your trip step by step with ease.</p>
        </div>
      </div>
      
    </div>
  );
}