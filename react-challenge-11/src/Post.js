export default function Post() {
  return (
    <article
      style={{
        padding: "20px",
        backgroundColor: "#ffffff",
        border: "2px solid #111111",
        borderRight: "8px solid #ff4d8d",
        borderRadius: "12px",
        margin: "20px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.08)",
      }}
    >
      <h2 style={{ color: "#111111", margin: "0 0 10px 0" }}>
        This is the post title
      </h2>
      <hr style={{ border: "none", borderTop: "1px solid #ffd1e2" }} />
      <p style={{ color: "#333333", margin: "12px 0 0 0", lineHeight: "1.6" }}>
        This is the post body with a fresh black, white, and pink theme.
      </p>
    </article>
  );
}
