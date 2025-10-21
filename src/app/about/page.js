export default function About() {
  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#f0f8ff", 
        padding: "70px ",
        borderRadius:"15px",
        minHeight: "50vh",
        color: "#333",
      }}
    >
      <h1 style={{ color: "#1976d2", marginBottom: "20px" }}>About TravelPlanner</h1>
      <p style={{ fontSize: "18px", maxWidth: "700px", margin: "0 auto", lineHeight: "1.6" }}>
        Welcome to TravelPlanner! We are here to make your travel planning simple and enjoyable. 
        With our platform, you can explore exciting destinations, find the best hotels, and organize 
        your trips effortlessly. TravelPlanner is designed for anyone who loves to travel and wants 
        a smooth, stress-free experience.
      </p>
      <p style={{ fontSize: "18px", maxWidth: "700px", margin: "30px auto 0 auto", lineHeight: "1.6" }}>
        Our goal is to help you plan your dream trips confidently. Whether it's a weekend getaway or 
        a long vacation, TravelPlanner provides all the tools you need to make your journey memorable.
      </p>
      <h3> Start your adventure today with TravelPlanner!</h3>
    </div>
  );
}