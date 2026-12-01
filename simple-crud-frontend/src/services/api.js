import axios from 'axios';

const serverPort = 80;
const serverBaseUrl = "";

const api = axios.create({
  baseURL: "/api"
});

export default api;