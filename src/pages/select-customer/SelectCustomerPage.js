import React, { useState, useEffect } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
} from '@mui/material';

import { getUserCustomers, setUserCustomer } from '../../api/userContext';
import { setCustomerSuccess } from '../../features/auth/authSlice';

const SelectCustomerPage = () => {
    const {user, customer} = useSelector((state) => state.auth);
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(customer.uuid);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const history = useHistory();

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setLoading(true);
        const response = await getUserCustomers();
        if (response.status === 'success') {
          setCustomers(response.data);
        } else {
          setError('Não foi possível carregar suas contas.');
        }
      } catch (err) {
        setError(err.message || 'Erro de conexão.');
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  const handleSelect = async () => {
    if (!selectedCustomer) {
      toast.error('Por favor, selecione uma conta.');
      return;
    }
    
    const promise = setUserCustomer(selectedCustomer);

    toast.promise(promise, {
        loading: 'Configurando sua sessão...',
        success: (data) => {
            // A API deve retornar { token, user, customer }
            dispatch(setCustomerSuccess({ 
                token: data.access_token, 
                customer: data.customer 
            }));
            
            setTimeout(() => history.push('/dashboard'), 500);
            return 'Pronto! Bem-vindo(a).';
        },
        error: 'Não foi possível selecionar esta conta.'
    });
  };

  if (loading) {
    return <Box display="flex" justifyContent="center" alignItems="center" height="100vh"><CircularProgress /></Box>;
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="grey.100">
      <Container maxWidth="xs">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h5" component="h1" align="center" gutterBottom>
            Selecione uma Conta
          </Typography>
          <Typography color="text.secondary" align="center" mb={4}>
            Escolha com qual conta de cliente você deseja trabalhar nesta sessão.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <FormControl fullWidth>
            <InputLabel id="customer-select-label">Contas Disponíveis</InputLabel>
            <Select
              labelId="customer-select-label"
              id="customer-select"
              value={selectedCustomer}
              label="Contas Disponíveis"
              onChange={(e) => setSelectedCustomer(e.target.value)}
            >
              {customers.map((customer) => (
                <MenuItem key={customer.uuid} value={customer.uuid}>
                  {customer.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box mt={3}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSelect}
              disabled={!selectedCustomer}
            >
              Acessar
            </Button>
          </Box>
          <Box mt={1}>
            <Button
                fullWidth
                component={Link}
                to="/customers"
                variant="contained"
                size="large"
                >
                Gerenciar
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default SelectCustomerPage;