import axiosInstance from "../../services/axiosInstance";

export const loginUserAPI = async (userData) => {
  const response = await axiosInstance.post("/posts", userData);
  return response.data;
};