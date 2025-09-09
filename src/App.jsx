import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Dashbord from "./pages/dashbord";
// import Home from "./Components/comanComponent/home";
function App() {
  return (
  <div>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/dashbord" element={<Dashbord />} />
        {/* <Route path="/dashbord/:name" element={<Dashbord />} /> */}
        </Routes>
    </Router>
  </div>
  );
}

export default App;
