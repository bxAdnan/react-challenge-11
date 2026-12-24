export default function Header() {
  return (
    <header
      style={{
        width: "100%",
        backgroundColor: "#111111",
        height: "140px",
        color: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "26px",
        letterSpacing: "1px",
        borderBottom: "5px solid #ff4d8d",
        boxShadow: "0px 6px 16px rgba(0, 0, 0, 0.25)",
      }}
    >
      <h1>Adnan's React Hub</h1>
    </header>
  );
}
