
import axios from "axios";
//import { Cookies } from "react-cookie";
let adminUrl = "http://localhost:4059/api/";

export const baseURL = adminUrl;
let axiosInstance = axios.create({
  baseURL,
});

export const product_pic = (media) => {
  return `http://localhost:4059/uploads/product/${media}`;
};
export const profile_pic = (media) => {
    return `http://localhost:4059/uploads/user/profile_pic/${media}`;
  };
axiosInstance.interceptors.request.use(
    async function (config) {
         const token = localStorage.getItem("token");
      if (token !== null || token !== undefined) {
        config.headers["x-access-token"] = token;
      }
      return config;
    },
    function (err) {
      return Promise.reject(err);
    }
  );
  
export default axiosInstance;
