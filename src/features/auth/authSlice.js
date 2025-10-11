import { createSlice } from '@reduxjs/toolkit';

const storedUser = localStorage.getItem('user');
const storedToken = localStorage.getItem('token');
const storedCustomer = localStorage.getItem("customer");
const storedExpiresAt = localStorage.getItem("expires_at");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  token: storedToken ? storedToken : null,
  isAuthenticated: !!storedUser && !!storedToken, // Será true se ambos existirem
  customer: storedCustomer ? JSON.parse(storedCustomer) : null,
  expires_at: storedCustomer ? JSON.parse(storedCustomer) : null,
  rememberMe: localStorage.getItem("remember_me") === "true",
};

export const authSlice = createSlice({
  // Um nome para identificar este "slice"
  name: 'auth',

  // O estado inicial que definimos acima
  initialState,

  // Reducers: Um objeto onde cada função é um "case" que pode alterar o estado
  reducers: {
    // Esta action será chamada quando o login for bem-sucedido
    loginSuccess: (state, action) => {
      console.log('payload', action.payload)
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.customer = action.payload.customer;
      state.expires_at = action.payload.expires_at;
      state.isAuthenticated = true; 

      localStorage.setItem('user', JSON.stringify(action.payload.user));
      localStorage.setItem('token', action.payload.token);
      
      if (action.payload.customer) {
        localStorage.setItem('customer', JSON.stringify(action.payload.customer));
      }

      if (action.payload.expires_at) {
        localStorage.setItem('expires_at', JSON.stringify(action.payload.expires_at));
      }
    },

    setCustomerSuccess: (state, action) => {
        state.customer = action.payload.customer;
        state.token = action.payload.token; // O token pode ser atualizado

        // Salva o novo token e o cliente selecionado
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('customer', JSON.stringify(action.payload.customer));
    },

    // Esta action será chamada para fazer logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem('user');
      localStorage.removeItem('token');
      localStorage.removeItem('customer');
      localStorage.removeItem('expires_at');
    },
  },
});

// O `createSlice` gera automaticamente os "action creators" para nós.
// Estamos exportando-os aqui para que possamos usá-los em nossos componentes.
export const { loginSuccess, setCustomerSuccess, logout } = authSlice.actions;

// Também precisamos exportar o reducer principal gerado pelo slice.
export default authSlice.reducer;