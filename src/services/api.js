import axios from "axios";

const API = axios.create({
    baseURL: "https://medico-ai-production.up.railway.app"
});

export default API;