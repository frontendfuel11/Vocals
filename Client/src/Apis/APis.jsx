import axios from "axios";

const Api = axios.create({
  baseURL: "http://localhost:2100/api/v1",
  withCredentials: true,
});

export default Api;
