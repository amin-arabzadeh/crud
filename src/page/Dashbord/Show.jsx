//components show

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const Show = () => {
  const { id } = useParams();
  const [gallery, setgallery] = useState([]);
  const fetchGallery = async () => {
    try {
      let res = await axios.get(`http://localhost:3004/gallery/${id}`);
      setgallery(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);
  const navigate = useNavigate();
  const click = () => {
    navigate("/");
  };
  return (
    <div>
      <h1 className="text-center mt-3 text-[34px]">show-cart-{id}</h1>
      <div className="flex flex-wrap gap-5 justify-center">
        <div className="bg-gray-900 text-white p-3 rounded-lg w-[300px]">
          <img src={gallery.img} className="w-full h-[200px] " />
          <h2 className="text-xl mt-2">{gallery.title}</h2>
          <p className="text-gray-300 text-sm mt-1">{gallery.body}</p>
          <div>
            <button
              onClick={click}
              className="mt-5 w-full bg-blue-600 text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer"
            >
              BACK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Show;
