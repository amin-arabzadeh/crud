//components routerdashbord

import { Route, Routes } from "react-router";
import Dashbord from "./Dashbord";
import Edit from "./Edit";
import Show from "./Show";

const Routerdashbord = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashbord />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/show/:id" element={<Show />} />
      </Routes>
    </>
  );
};

export default Routerdashbord;
