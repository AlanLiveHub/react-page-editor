import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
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
  Tooltip,
  Chip
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

import { getAgents, removeAgent } from '../../../api/agents';

// Função para formatar a data de forma mais amigável
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

const List = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAgents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAgents();
      if (response.status === 'success') {
        setAgents(response.data);
      } else {
        setError(response.message || 'Erro ao carregar os agentes.');
      }
    } catch (err) {
      setError(err.message || 'Não foi possível conectar ao servidor.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  const handleRemove = async (id) => {
    if (!window.confirm('Tem certeza que deseja remover este agente?')) return;

    const promise = removeAgent(id);
    toast.promise(promise, {
      loading: 'Removendo...',
      success: () => {
        fetchAgents();
        return 'Agente removido com sucesso!';
      },
      error: 'Falha ao remover o agente.',
    });
  };
  
  const getRoleChipColor = (role) => {
    switch (role.toLowerCase()) {
      case 'admin':
        return 'error';
      case 'editor':
        return 'warning';
      default:
        return 'info';
    }
  };

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h1">
            Gerenciamento de Agentes
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            component={Link}
            to="/agents/add"
            disabled
          >
            Novo Agente
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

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
                  <TableCell>Email</TableCell>
                  <TableCell>Função (Role)</TableCell>
                  <TableCell>Data de Criação</TableCell>
                  <TableCell align="center">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {agents.map((agent) => (
                  <TableRow key={agent.id} hover>
                    <TableCell>{agent.name}</TableCell>
                    <TableCell>{agent.email}</TableCell>
                    <TableCell>
                      <Chip 
                        label={agent.role}
                        color={getRoleChipColor(agent.role)}
                        size="small"
                        sx={{ textTransform: 'capitalize' }}
                      />
                    </TableCell>
                    <TableCell>{formatDate(agent.created_at)}</TableCell>
                    <TableCell align="center">
                      <Tooltip title="Editar Agente">
                        <IconButton component={Link} to={`/agents/edit/${agent.id}`} color="primary" size="small" disabled>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Remover Agente">
                        <IconButton onClick={() => handleRemove(agent.id)} color="error" size="small" disabled>
                          <DeleteIcon />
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