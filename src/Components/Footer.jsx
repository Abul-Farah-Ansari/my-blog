import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "80px",
        padding: "40px 20px",
        borderTop:
          "1px solid rgba(255,255,255,.08)",
        background:
          "rgba(255,255,255,.03)",
        backdropFilter: "blur(10px)",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          color: "#9333ea",
          marginBottom: "8px",
        }}
      >
        Farah
      </h2>

      <p
        style={{
          color: "#9ca3af",
          marginBottom: "25px",
        }}
      >
        Learning, building, and growing one project at a time.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          fontSize: "28px",
          marginBottom: "25px",
        }}
      >
        <a
          href="https://github.com/Abul-Farah-Ansari"
          target="_blank"
          rel="noreferrer"
          style={{ color: "grey" }}
        >
          <FaGithub />
        </a>

        <a
          href="https://www.instagram.com/mohammad_farah07?igsh=NDgxd3NieTU2cTFn"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#E1306C" }}
        >
          <FaInstagram />
        </a>

        <a
          href="https://www.linkedin.com/in/farah-ansari-78291026a/"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#0A66C2" }}
        >
          <FaLinkedin />
        </a>

        <a
          href="https://x.com/Md_Farah07"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#1DA1F2" }}
        >
          <FaTwitter />
        </a>
      </div>

      <p
  style={{
    color:"#9ca3af",
    fontSize:"14px",
    marginTop:"10px"
  }}
>
  © 2026 All Rights Reserved | Designed & Maintained by <span style={{color:"#9333ea",fontWeight:"bold"}}>Farah</span>
</p>
    </footer>
  );
}