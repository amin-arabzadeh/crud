// components home , home page

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const Home = () => {
  const [gallery, setgallery] = useState([]);
  const fechtgallery = async () => {
    try {
      let res = await axios.get("http://localhost:3004/gallery");
      setgallery(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fechtgallery();
  }, []);

  const navigate = useNavigate();
  const click = (id) => {
    navigate(`/dashbord/show/${id}`);
  };
  return (
    <div>
      <h1 className="text-center mt-3 text-[34px]">home-page</h1>
      <div className="flex flex-wrap gap-5 justify-center">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 text-white p-3 rounded-lg w-[300px]"
          >
            <img src={item.img} className="w-full h-[200px] " />
            <h2 className="text-xl mt-2">{item.title}</h2>
            <p className="text-gray-300 text-sm mt-1">{item.body}</p>
            <div>
              <button
                onClick={() => click(item.id)}
                className="mt-5 w-full bg-blue-600 text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer"
              >
                VIEW
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
