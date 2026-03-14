import axios from "axios";
// import { getToken } from "../utils/jwtHandler";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

//en caso de que la peticion este privada a un token

// apiClient.interceptors.request.use((config) => {
//   const token = getToken();
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// })

export default apiClient;