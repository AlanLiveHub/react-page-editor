import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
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
} from "@mui/material";
import {
  Add as AddIcon,
  Visibility as VisibilityIcon,
  ToggleOn as ToggleOnIcon,
  ToggleOff as ToggleOffIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";

// Importe as funções da API
import { getPages, togglePageActive, removePage } from "../../../api/custom-pages"; // Ajuste o caminho

const List = () => {
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Função para buscar os dados, envolvida em useCallback para estabilidade
  const fetchPages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getPages();
      if (response.status === "success") {
        setPages(response.data);
      } else {
        setError("Erro ao carregar os dados.");
      }
    } catch (err) {
      setError(err.message || "Não foi possível conectar ao servidor.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPages();
  }, [fetchPages]);

  const handleToggleActive = async (uuid) => {
    try {
      await togglePageActive(uuid);
      fetchPages(); // Recarrega a lista após a ação
    } catch (err) {
      setError("Erro ao atualizar o status da página.");
    }
  };

  const handleRemove = async (uuid) => {
    if (window.confirm("Tem certeza que deseja remover esta página?")) {
      try {
        await removePage(uuid);
        fetchPages(); // Recarrega a lista após a ação
      } catch (err) {
        setError("Erro ao remover a página.");
      }
    }
  };

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column' }}>
        {/* Cabeçalho da Página */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h1">
            Minhas Páginas
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            component={Link}
            to="/pages/create" // Rota para a página de criação
          >
            Adicionar Nova
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        {/* Tabela de Dados */}
        <TableContainer>
          {loading ? (
            <Box display="flex" justifyContent="center" my={5}>
              <CircularProgress />
            </Box>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Status</TableCell>
                  <TableCell>Título</TableCell>
                  <TableCell>Cliente</TableCell>
                  <TableCell>Última Atualização</TableCell>
                  <TableCell align="center">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {pages.map((page) => (
                  <TableRow key={page.uuid} hover>
                    <TableCell>
                      <Chip
                        label={page.active ? "ON" : "OFF"}
                        color={page.active ? "success" : "default"}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{page.title}</TableCell>
                    <TableCell>{page.customer_name}</TableCell>
                    <TableCell>{new Date(page.updated_at).toLocaleDateString()}</TableCell>
                    <TableCell align="center">
                      <IconButton component={Link} to={`/pages/edition/${page.uuid}`} color="info" size="small">
                        <VisibilityIcon />
                      </IconButton>
                      <IconButton onClick={() => handleToggleActive(page.uuid)} color="secondary" size="small">
                        {page.active ? <ToggleOnIcon /> : <ToggleOffIcon />}
                      </IconButton>
                      <IconButton onClick={() => handleRemove(page.uuid)} color="error" size="small">
                        <DeleteIcon />
                      </IconButton>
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