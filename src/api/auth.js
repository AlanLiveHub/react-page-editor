import axios from "axios";

import api from '../services/api';

const API_URL = "http://localhost:8000/api"; // altere conforme o backend

export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Erro inesperado no login" };
  }
};

export const register = async (userData) => {
  try {
    // Faz a chamada POST para o endpoint especificado com os dados do usuário
    const response = await api.post('/api/customer/register', userData);
    
    // Retorna os dados da resposta em caso de sucesso
    return response.data;

  } catch (error) {
    // Se a API retornar um erro (ex: status 422, 409), o axios vai lançar uma exceção.
    // Vamos capturá-la e relançar uma mensagem de erro mais clara.
    if (error.response && error.response.data) {
      // Idealmente, seu backend retorna uma mensagem de erro clara,
      // como { message: "Email já cadastrado." }
      throw new Error(error.response.data.message || 'Ocorreu um erro no servidor.');
    } else {
      // Erro de rede ou outro problema
      throw new Error('Não foi possível conectar ao servidor. Verifique sua conexão.');
    }
  }
};
