import axios from 'axios';
import { addAuthorizaionHeader } from './interceptors/request';

const baseURL = import.meta.env.VITE_API_URL;
const api = axios.create({ baseURL });
api.defaults.headers.common['Content-Type'] = 'application/json';
api.interceptors.request.use(addAuthorizaionHeader);
export default api;
