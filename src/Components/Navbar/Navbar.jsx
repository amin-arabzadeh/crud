// components navbar

import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-gray-700 flex justify-around py-3 text-white">
      <div>
        <h2 className="text-[24px]">LOGO</h2>
      </div>
      <div>
        <ul className="flex gap-3 items-center  h-full justify-center">
          <li className=" ">
            <Link className="text-[20px]" to="/">
              HOME
            </Link>
          </li>
          <li className=" ">
            <Link className="text-[20px]" to="/dashbord">
              DASHBORD
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
