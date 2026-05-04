import axios from "axios";

const BASE_URL = "https://api.jikan.moe/v4";

export const searchAnime = async (query) => {
  const res = await axios.get(`${BASE_URL}/anime?q=${query}`);
  return res.data.data;
};