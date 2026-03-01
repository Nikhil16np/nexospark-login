import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // Replace with real backend later
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;