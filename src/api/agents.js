import api from '../services/api';

/**
 * Busca a lista de todos os agentes.
 */
export const getAgents = async () => {
  try {
    const response = await api.get('/api/agent/index');
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar agentes:", error);
    throw error;
  }
};

/**
 * Remove um agente.
 * @param {string|number} id - O ID do agente.
 */
export const removeAgent = async (id) => {
  try {
    const response = await api.delete(`/api/agent/remove/${id}`); // Endpoint hipotético
    return response.data;
  } catch (error) {
    console.error("Erro ao remover agente:", error);
    throw error;
  }
};