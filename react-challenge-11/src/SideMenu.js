import TagButton from "./TagButton";

export default function SideMenu() {
  return (
    <aside
      style={{
        margin: "20px",
        padding: "16px",
        backgroundColor: "#ffffff",
        border: "2px solid #111111",
        borderRadius: "12px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.08)",
      }}
    >
      <TagButton />
      <TagButton />
      <TagButton />
      <TagButton />
      <TagButton />
      <TagButton />
      <TagButton />
      <TagButton />
    </aside>
  );
}
