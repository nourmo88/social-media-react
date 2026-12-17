import axios from "axios";


const axiosInstance = axios.create({
    baseURL: "https://route-posts.routemisr.com",
    //headers: { "Content-Type": "application/json" },
    timeout: 100000
});

axiosInstance.interceptors.request.use((config) => {
    const token = localStorage.getItem("userToken");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default axiosInstance;