import { API_BASE_URL, API_URLS } from "./config/apiUrls";
import axios from 'axios'


const api = axios.create({
    baseURL : API_BASE_URL,
    withCredentials : true    // to send the http only cookies with every request
})

// Don't blanket-redirect on 401 — let the caller decide (e.g. /auth/me on boot
// must NOT redirect, otherwise logged-out users get stuck in a loop).
api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
);

export default api