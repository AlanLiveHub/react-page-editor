import api from '../services/api'; // Sua instância do Axios

/**
 * Busca a lista de páginas.
 */
export const getPages = async () => {
  try {
    const response = await api.get('/api/customer/page');
    console.log(response)
    return response.data; // Supondo que a API retorna { status: 'success', data: [...] }
  } catch (error) {
    console.error("Erro ao buscar páginas:", error);
    throw error; // Relança o erro para ser tratado no componente
  }
};

export const getPage = async (url) => {
  try {
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar página:", error);
    throw error;
  }
};

export const storePage = async (title, json_data) => {
  try {
    const response = await api.post('/api/customer/page', {
      title: title,
      json_data: json_data,
    });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar página:", error);
    throw error;
  }
};

export const updatePage = async (uuid, title, json_data) => {
  try {
    const response = await api.put(`/api/customer/page/${uuid}`, {
      title: title,
      json_data: json_data,
    });
    console.log('response', response)
    return response.data;
  } catch (error) {
    console.error("Erro ao atualizar página:", error);
    throw error;
  }
};

export const getHomePage = async (host) => {
  try {
    const response = await api.get("/api/home/config", { params: { host } });
    return response.data;
  } catch (error) {
    console.error("Erro ao buscar página:", error);
    throw error;
  }
};





/**
 * Ativa ou desativa uma página.
 * @param {string} uuid - O ID da página.
 */
export const togglePageActive = async (uuid) => {
  try {
    const response = await api.post(`/api/customer/page/active`, { page: uuid });
    return response.data;
  } catch (error) {
    console.error("Erro ao ativar/desativar página:", error);
    throw error;
  }
};

/**
 * Remove uma página.
 * @param {string} uuid - O ID da página.
 */
export const removePage = async (uuid) => {
  try {
    const response = await api.delete(`/api/customer/page/remove/${uuid}`);
    return response.data;
  } catch (error) {
    console.error("Erro ao remover página:", error);
    throw error;
  }
};