//components dashbord

import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

const Dashbord = () => {
  const [img, setimg] = useState("");
  const [title, settitle] = useState("");
  const [body, setbody] = useState("");
  const [gallery, setgallery] = useState([]);
  const ref_img = useRef();
  const ref_title = useRef();
  const ref_body = useRef();

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await axios.get("http://localhost:3004/gallery");
        setgallery(res.data);
      } catch (error) {
        console.log("Error fetching gallery:", error.message);
      }
    };
    fetchGallery();
  }, []);
  const form = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3004/gallery", { img, title, body });
      const res = await axios.get("http://localhost:3004/gallery");
      setgallery(res.data);

      ref_img.current.value = "";
      ref_title.current.value = "";
      ref_body.current.value = "";
    } catch (error) {
      console.log("Error creating item:", error.message);
    }
  };
  const delet = async (id) => {
    try {
      let res = await axios.delete(`http://localhost:3004/gallery/${id}`);
      setgallery((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error.message);
    }
  };

  const navigate = useNavigate();
  const edit = async (id) => {
    navigate(`/dashbord/edit/${id}`);
  };

  return (
    <div>
      <h1 className="text-center mt-3 text-[34px]">DASHBORD</h1>

      <div className="flex justify-center">
        <form onSubmit={form} className="bg-gray-700 w-[300px] p-4 rounded-lg">
          <h2 className="text-center py-3 text-white">CREATE</h2>

          <input
            ref={ref_img}
            onChange={(e) => setimg(e.target.value)}
            type="text"
            className="bg-white text-black ps-2 h-[40px] w-full mb-3"
            placeholder="img"
          />
          <input
            ref={ref_title}
            onChange={(e) => settitle(e.target.value)}
            type="text"
            className="bg-white text-black ps-2 h-[40px] w-full mb-3"
            placeholder="title"
          />
          <textarea
            ref={ref_body}
            onChange={(e) => setbody(e.target.value)}
            placeholder="body"
            className="w-full bg-white text-black ps-2 resize-none h-[100px] overflow-y-auto"
          ></textarea>

          <button className="mt-5 w-full bg-blue-600 text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer">
            CREATE
          </button>
        </form>
      </div>

      <div className=" py-5 mt-4">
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
                  onClick={() => delet(item.id)}
                  className="mt-5 w-full bg-red-500 text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer"
                >
                  DELET
                </button>
                <button
                  onClick={() => edit(item.id)}
                  className="mt-5 w-full bg-yellow-500 text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer"
                >
                  EDIT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
