import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import PlacementStories from "./pages/PlacementStories";
import Login from "./pages/Login";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/placement-stories" element={<PlacementStories />} />
      <Route path="/login" element={<Login />} />
      

    </Routes>
  );
}

export default App;