import api from '../services/api'; // Sua instância do Axios

/**
 * Busca a lista de todos os clientes.
 * @returns {Promise<object>} A resposta da API.
 */
export const getCustomers = async () => {
  try {
    // AJUSTE AQUI: Verifique se o endpoint está correto
    const response = await api.get('/api/customers'); 
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar clientes:", error);
    throw error;
  }
};

/**
 * Remove um cliente específico.
 * @param {string|number} id - O ID do cliente a ser removido.
 * @returns {Promise<object>} A resposta da API.
 */
export const removeCustomer = async (id) => {
  try {
    // AJUSTE AQUI: Verifique se o endpoint está correto
    const response = await api.delete(`/api/customers/${id}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao remover cliente:", error);
    throw error;
  }
};

// Exemplo de uma função para ativar/desativar um cliente, se necessário
/**
 * Altera o status de um cliente (ativo/inativo).
 * @param {string|number} id - O ID do cliente.
 * @returns {Promise<object>} A resposta da API.
 */
export const toggleCustomerStatus = async (id) => {
    try {
        const response = await api.post(`/api/customers/${id}/toggle-status`);
        return response.data;
    } catch (error) {
        console.error("Erro ao alterar status do cliente:", error);
        throw error;
    }
}


/**
 * Busca um único cliente pelo seu UUID.
 * @param {string} uuid - O UUID do cliente.
 * @returns {Promise<object>} Os dados do cliente.
 */
export const getCustomerByUuid = async (uuid) => {
  try {
    // AJUSTE AQUI: Verifique o endpoint para buscar um único cliente
    const response = await api.get(`/api/customers/${uuid}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar cliente:", error);
    throw error;
  }
};

/**
 * Cria um novo cliente.
 * @param {object} customerData - Os dados do novo cliente.
 * @returns {Promise<object>} A resposta da API.
 */
export const createCustomer = async (customerData) => {
  try {
    const response = await api.post('/api/customers', customerData);
    return response.data;
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    throw error;
  }
};

/**
 * Atualiza um cliente existente.
 * @param {string} uuid - O UUID do cliente a ser atualizado.
 * @param {object} customerData - Os novos dados do cliente.
 * @returns {Promise<object>} A resposta da API.
 */
export const updateCustomer = async (uuid, customerData) => {
  try {
    // APIs RESTful geralmente usam PUT ou PATCH para atualizações
    const response = await api.put(`/api/customers/${uuid}`, customerData);
    return response.data;
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    throw error;
  }
};

export const setCurrCustomer = async (data) => {
  try {
    // APIs RESTful geralmente usam PUT ou PATCH para atualizações
    const response = await api.post('/api/customer/set/', data);
    return response.data;
  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    throw error;
  }
};