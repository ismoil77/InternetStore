import axios from 'axios'

export const API_URL = ''

const API = axios.create({
  baseURL: "http://37.27.29.18:8002",
})


API.interceptors.request.use(
  (config) => {
	const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Add any custom headers or configurations here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

API.interceptors.response.use(
  (res) => res,
  (err)=>{
	if(err.response && err.response.status === 401) {
	 window.location.href = '/login';
	}
	return Promise.reject(err);
  }
);

export default API;