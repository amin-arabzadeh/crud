//components App

import { BrowserRouter, Route, Routes } from "react-router";
import Home from "./page/Home/Home";
import Navbar from "./Components/Navbar/Navbar";
import Routerdashbord from "./page/Dashbord/Routerdashbord";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashbord/*" element={<Routerdashbord />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
