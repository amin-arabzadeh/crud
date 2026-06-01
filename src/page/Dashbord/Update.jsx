//components Updat

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const Update = ({ gallery }) => {
  const [img, setimg] = useState("");
  const [title, settitle] = useState("");
  const [body, setbody] = useState("");
  const navigate = useNavigate();
  const form = async (e) => {
    e.preventDefault();
    const update = async () => {
      try {
        let res = await axios.put(
          `http://localhost:3004/gallery/${gallery.id}`,
          {
            img,
            title,
            body,
          }
        );
        navigate("/dashbord");
      } catch (error) {
        console.log(error.meesage);
      }
    };
    update();
  };
  useEffect(() => {
    if (gallery) {
      setimg(gallery.img);
      settitle(gallery.title);
      setbody(gallery.body);
    }
  }, [gallery]);
  return (
    <form onSubmit={form} className="bg-gray-700 w-[300px] p-4 rounded-lg">
      <h2 className="text-center py-3 text-white">EDITE</h2>

      <input
        type="text"
        className="bg-white text-black ps-2 h-[40px] w-full mb-3"
        placeholder="img"
        defaultValue={img}
        onChange={(e) => setimg(e.target.value)}
      />
      <input
        type="text"
        className="bg-white text-black ps-2 h-[40px] w-full mb-3"
        placeholder="title"
        defaultValue={title}
        onChange={(e) => settitle(e.target.value)}
      />
      <textarea
        defaultValue={body}
        onChange={(e) => setbody(e.target.value)}
        placeholder="body"
        className="w-full bg-white text-black ps-2 resize-none h-[100px] overflow-y-auto"
      ></textarea>

      <button
        type="submit"
        className="mt-5 w-full bg-black text-white rounded-full h-[40px] flex justify-center items-center cursor-pointer"
      >
        CREATE
      </button>
    </form>
  );
};

export default Update;
