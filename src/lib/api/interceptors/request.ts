import type { InternalAxiosRequestConfig } from 'axios';

export const addAuthorizaionHeader = (config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (!token) return config;
  config.headers.Authorization = `Bearer ${token}`;
  return config;
};
