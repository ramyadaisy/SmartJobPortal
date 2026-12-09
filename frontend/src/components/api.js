import axios from "axios"

const API = axios.create({
    baseURL:"https://smart-job-portal-u4at.vercel.app"
})
export default API;