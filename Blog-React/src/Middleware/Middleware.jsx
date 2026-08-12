import axios from "axios";
import {getUser} from '../Utility/getUser'

const axiosInstance=()=>{
    const user=getUser();
    const token=user?.token;

    return axios.create({
         baseURL: " https://blog-server-k5cf.onrender.com/api",
        headers: {
        Authorization: `Bearer ${token}`
        }
    })
}
export default axiosInstance;