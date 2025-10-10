import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import toast from 'react-hot-toast';
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Alert,
  IconButton,
  Chip,
  Tooltip, // Para dicas nos botões
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Login as LoginIcon
} from "@mui/icons-material";

// Importe as funções da API de clientes
import { getCustomers, removeCustomer, setCurrCustomer } from "../../../api/customers"; // Ajuste o caminho
import { useDispatch, useSelector } from "react-redux";

import { loginSuccess } from '../../../features/auth/authSlice';
import { useHistory, useLocation } from 'react-router-dom';

const List = () => {

    const dispatch = useDispatch();

    const location = useLocation();
    const history = useHistory();

    const {user, customer} = useSelector((state) => state.auth);

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getCustomers();
      if (response.status === "success") {
        setCustomers(response.data);
      } else {
        setError(response.message || "Erro ao carregar os clientes.");
      }
    } catch (err) {
      setError(err.message || "Não foi possível conectar ao servidor.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleRemove = async (id) => {
    if (!window.confirm("Tem certeza que deseja remover este cliente? Esta ação não pode ser desfeita.")) {
      return;
    }

    const promise = removeCustomer(id);

    await toast.promise(promise, {
      loading: 'Removendo cliente...',
      success: () => {
        fetchCustomers(); // Recarrega a lista após o sucesso
        return 'Cliente removido com sucesso!';
      },
      error: 'Não foi possível remover o cliente.',
    });
  };

  const handleSetCustomer = async (uuid) => {
  
    const promise = setCurrCustomer({customer_key: uuid});

    await toast.promise(promise, {
        loading: 'Alterando...',
        success: (resp) => {
            console.log('resp', resp)
            if (resp.access_token) {

              console.log(window.location.host);

              dispatch(loginSuccess({ user: resp.user, token: resp.access_token, customer: resp.customer, expires_at: resp.expires_at}));
              setTimeout(() => fetchCustomers(), 1000);

              if (customer) {

                // const newDomain = customer.site_name+'.'+window.location.host;
                // const currentUrl = window.location.href;

                // // Alterar o domínio para o novo subdomínio e recarregar a página
                // const newUrl = currentUrl.replace(window.location.hostname, newDomain);
                
                // Redirecionar para o domínio (subdomínio)
               

                // localStorage.setItem('user', JSON.stringify(resp.user));
                // localStorage.setItem('token', resp.access_token);
                // localStorage.setItem('customer', JSON.stringify(resp.customer));
                // localStorage.setItem('expires_at', JSON.stringify(resp.expires_at));

                // window.location.href = newUrl;

              }

                
                return 'Cliente alterado com sucesso!' ;
            } else {
                return 'Não foi possivel alterar!' ;
            }
            // 
            
        },
        error: (err) => err.message || 'Ocorreu um erro.',
    });
};

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
        {/* Cabeçalho */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h1">
            Gerenciamento de Clientes
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            component={Link}
            to="/customers/add" // Rota para adicionar novo cliente
          >
            Novo Cliente
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        {/* Tabela de Clientes */}
        <TableContainer>
          {loading ? (
            <Box display="flex" justifyContent="center" my={5}>
              <CircularProgress />
            </Box>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Nome</TableCell>
                  <TableCell>Site</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Data de Cadastro</TableCell>
                  <TableCell align="center">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.uuid} hover>
                    <TableCell>{customer.name}</TableCell>
                    <TableCell>{customer.site_name}</TableCell>
                    <TableCell>
                      <Chip
                        label={customer.active ? "Ativo" : "Inativo"}
                        color={customer.active ? "success" : "default"}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(customer.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell align="center">
                      <Tooltip title="Editar Cliente">
                        <IconButton component={Link} to={`/customers/edit/${customer.uuid}`} color="primary" size="small">
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Remover Cliente">
                        <IconButton onClick={() => handleRemove(customer.uuid)} color="error" size="small">
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                       <Tooltip title="Alterar Cliente">
                        <IconButton onClick={() => handleSetCustomer(customer.uuid)} color="success" size="small">
                          <LoginIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default List;