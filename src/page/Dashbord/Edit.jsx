//components edit

import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Update from "./Update";

const Edit = () => {
  const { id } = useParams();
  const [gallery, setgallery] = useState();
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
  return (
    <div>
      <h1 className="text-center text-[34px] my-3">edit-cart-{id}</h1>
      <div className="flex justify-center">
        <Update gallery={gallery} />
      </div>
    </div>
  );
};

export default Edit;
