export default function Contact() {
  return (
    <div style={{ textAlign: "center", backgroundColor: "#f0f8ff", padding: "50px", borderRadius:"15px" }}>
      <h1 style={{ color: "#1976d2", marginBottom: "20px" }}>Contact Us</h1>
      <form style={{ display: "flex", flexDirection: "column", maxWidth: "500px", margin: "0 auto", gap: "15px" }}>
        <input type="text" placeholder="Your Name" style={{ padding: "10px", borderRadius:"8px", border: "1px solid #ccc" }} />
        <input type="email" placeholder="Email" style={{ padding: "10px", borderRadius:"8px", border: "1px solid #ccc" }} />
        <textarea placeholder="Message" rows="5" style={{ padding: "10px", borderRadius:"8px", border: "1px solid #ccc" }}></textarea>
        <button type="submit" style={{ padding: "10px", backgroundColor:"#1a73e8", color:"white", border:"none", borderRadius:"8px", cursor:"pointer" }}>Send Message</button>
      </form>
    </div>
  );
}