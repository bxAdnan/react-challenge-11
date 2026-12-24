import Header from "./Header";
import Post from "./Post";
import SideMenu from "./SideMenu";

function App() {
  return (
    <div
      className="App"
      style={{
        backgroundColor: "#f7f7f7",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      <Header />

      {/* حاوية المحتوى */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: "20px" }}>
        <div
          style={{
            display: "flex",
            width: "75%",
            maxWidth: "1100px",
            alignItems: "flex-start",
          }}
        >
          {/* المنشورات */}
          <div style={{ width: "68%" }}>
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </div>

          {/* القائمة الجانبية */}
          <div style={{ width: "32%" }}>
            <SideMenu />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
