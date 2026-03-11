import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 模拟器用10.0.2.2，真机请替换为电脑局域网IP
export const API_BASE_URL = 'http://10.0.2.2:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器：自动添加token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;