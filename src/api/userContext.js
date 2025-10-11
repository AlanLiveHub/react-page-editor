import api from '../services/api';

/**
 * Busca a lista de clientes associados ao usuário logado.
 */
export const getUserCustomers = async () => {
    try {
        const response = await api.get('/api/user/customers');
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar clientes do usuário:", error);
        throw error;
    }
};

/**
 * Define o cliente selecionado para a sessão atual.
 * @param {string} customerUuid - O UUID do cliente selecionado.
 */
export const setUserCustomer = async (customerUuid) => {
    try {
        const response = await api.post('/api/customer/set', { customer_key: customerUuid });
        return response.data; // A API deve retornar o novo token e dados do usuário/cliente
    } catch (error) {
        console.error("Erro ao definir cliente:", error);
        throw error;
    }
};