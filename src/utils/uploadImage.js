import axios from "axios";

// Uploads an image File to imgBB and returns its hosted URL
const uploadImage = async (file) => {
  if (!file) return "";
  const formData = new FormData();
  formData.append("image", file);
  const { data } = await axios.post(
    `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_KEY}`,
    formData
  );
  if (!data?.success) throw new Error("Image upload failed");
  return data.data.display_url;
};

export default uploadImage;
