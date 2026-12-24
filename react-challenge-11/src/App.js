import Header from "./Header";
import Post from "./Post";
import SideMenu from "./SideMenu";

function App() {
  return (
    <div className="App">
      <Header />

      {/* حاوية المحتوى */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        {/* عمود المنشورات + القائمة الجانبية */}
        <div
          style={{
            display: "flex",
            width: "60%",
          }}
        >
          {/* المنشورات */}
          <div style={{ width: "70%" }}>
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </div>

          {/* القائمة الجانبية */}
          <div style={{ width: "30%" }}>
            <SideMenu />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
