// src/services/api.ts
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Centralize o IP para facilitar trocas futuras
const BASE_URL = 'http://177.23.184.142:3030/api/app'; 

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// INTERCEPTOR DE REQUISIÇÃO
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// INTERCEPTOR DE RESPOSTA (Tratamento de Refresh Token)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem('@refresh_token');
        const { data } = await axios.post(`${BASE_URL}/auth/refresh`, { refresh_token: refreshToken });

        await AsyncStorage.setItem('@access_token', data.access_token);
        originalRequest.headers.Authorization = `Bearer ${data.access_token}`;

        return api(originalRequest);
      } catch (err) {
        // SOLUÇÃO PARA O ERRO DA IMAGEM: Use Promise.all para limpar tudo de forma segura
        await Promise.all([
          AsyncStorage.removeItem('@access_token'),
          AsyncStorage.removeItem('@refresh_token'),
          AsyncStorage.removeItem('@user_data')
        ]);
        
        console.error("Sessão expirada permanentemente.");
        return Promise.reject(err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;