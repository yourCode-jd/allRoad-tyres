import "./App.css";
import TopBar from "./components/layout/TopBar";
import Header from "./components/layout/Header";
import User from "./components/Home/Sections/User";

function App() {
  return (
    <>
      <TopBar />
      <Header />
      <User />
      {/* rest of app */}
    </>
  );
}

export default App;
