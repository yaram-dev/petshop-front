import axios from "axios";

export const AXIOS = axios.create({
    baseURL: "https://petshop-back-234l.onrender.com",
    headers: {
        "Content-Type": "application/json",
    },
});