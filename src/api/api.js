import axios from "axios";

const BASE_URL = "https://official-joke-api.appspot.com";

export const getRandomJoke = () => {
  return axios.get(`${BASE_URL}/random_joke`);
};
