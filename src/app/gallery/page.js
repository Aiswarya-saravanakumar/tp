import Image from "next/image";
import image1 from "../../../public/assets/img1.jpeg";
import image2 from "../../../public/assets/img2.jpeg";
import image3 from "../../../public/assets/img3.jpeg";
import image4 from "../../../public/assets/img4.jpeg";
import image5 from "../../../public/assets/img5.jpeg";
import image6 from "../../../public/assets/img6.jpeg";
import image7 from "../../../public/assets/img7.jpeg";
import image8 from "../../../public/assets/img8.jpeg";

export default function Gallery() {
  const images = [
    { src: image1, desc: "Queen Of hills – relaxing evening vibes" },
    { src: image2, desc: "Mountain trekking – adventure awaits!" },
    { src: image3, desc: "Peace on lake  – explore  beauty" },
    { src: image4, desc: "Sunset A Beach – peace awaits!" },
    { src: image5, desc: "Beach Walk – share time with loved ones" },
    { src: image6, desc: "Falls  – reconnect with nature" },
    { src: image7, desc: "City vibes – travel to London" },
    { src: image8, desc: "Trekking – explore hidden nature" },
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px", padding: "40px", justifyItems: "center", backgroundColor: "#e3f2fd", borderRadius: "20px" }}>
      {images.map((img, index) => (
        <div key={index} style={{ backgroundColor: "white", borderRadius: "15px", overflow: "hidden", textAlign: "center", width: "100%", maxWidth: "300px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
          <Image src={img.src} alt={`Travel ${index + 1}`} width={300} height={150} style={{ objectFit: "cover" }} />
          <div style={{ padding: "15px", fontSize: "14px", color: "#333" }}>{img.desc}</div>
        </div>
      ))}
    </div>
  );
}