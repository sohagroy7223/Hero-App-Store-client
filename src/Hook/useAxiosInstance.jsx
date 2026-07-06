import axios from "axios";
import React from "react";

const instance = axios.create({
  baseURL: "https://hero-app-store-server.onrender.com",
});

const useAxiosInstance = () => {
  return instance;
};

export default useAxiosInstance;
