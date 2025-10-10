import React from 'react';
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Button,
  Container
} from '@mui/material';
import { Link } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'; // Para 404
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'; // Para Erro genérico

const StatusCard = ({ icon, title, message, children }) => (
  <Paper
    elevation={4}
    sx={{
      p: 4,
      textAlign: 'center',
      maxWidth: 500,
      width: '100%',
      borderRadius: 2
    }}
  >
    <Box color="primary.main" mb={2}>
      {icon}
    </Box>
    <Typography variant="h4" component="h1" gutterBottom>
      {title}
    </Typography>
    <Typography variant="body1" color="text.secondary">
      {message}
    </Typography>
    {children && <Box mt={4}>{children}</Box>}
  </Paper>
);

const PageStatus = ({ status, enableReturn }) => {
  const renderStatus = () => {
    switch (status) {
      case 'loading':
        return (
          <Box display="flex" flexDirection="column" alignItems="center">
            <CircularProgress size={60} />
            <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
              Carregando...
            </Typography>
          </Box>
        );
        
      case 'error':
        return (
          <StatusCard
            icon={<ReportProblemOutlinedIcon sx={{ fontSize: 80 }} />}
            title="Ops! Algo deu errado"
            message="No momento, este recurso não está disponível. Tente novamente mais tarde ou entre em contato com nossa equipe de suporte."
          >
            <Button
              variant="contained"
              onClick={() => window.location.reload()} // Recarregar a página
            >
              Tentar Novamente
            </Button>
          </StatusCard>
        );

      case 'not-found':
        return (
          <StatusCard
            icon={<ErrorOutlineIcon sx={{ fontSize: 80 }} />}
            title="404 - Página Não Encontrada"
            message="A página que você está procurando não existe ou foi removida."
          >
            {enableReturn==null || enableReturn === true ? <Button component={Link} to="/" variant="contained">
              Voltar para o Início
            </Button> : null }
          </StatusCard>
        );
        
      default:
        return null; // Não renderiza nada se o status for inválido ou nulo
    }
  };

  return (
    <Container
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '80vh', // Ocupa a maior parte da altura da tela
      }}
    >
      {renderStatus()}
    </Container>
  );
};

export default PageStatus;