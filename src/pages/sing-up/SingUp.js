import React, { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import {
  Container,
  Paper,
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useFormik } from "formik";

// Importe sua função de API
import { register } from "../../api/auth"; // Ajuste o caminho conforme necessário

const SingUp = () => {
  const [error, setError] = useState(null);
  const [actionLoader, setActionLoader] = useState(false);
  const history = useHistory(); // Usando useHistory para react-router-dom v5

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      accept_terms: false,
    },
    // O onSubmit do Formik é o ideal, mas seguiremos o padrão do seu exemplo
    // usando um handler de clique no botão.
    onSubmit: () => {},
  });

  const handleRegister = async () => {
    setError(null);

    if (!formik.values.accept_terms) {
        setError("Você precisa aceitar os Termos e Condições.");
        return;
    }

    try {
        setActionLoader(true);
        // 1. Chama a função de API real
        const response = await register(formik.values);

        // 2. Verifica a resposta do backend
        // Adapte essa verificação para a estrutura real da sua resposta.
        // Se sua API retorna { status: 'success' }, esta verificação é perfeita.
        if (response && response.status === 'success') {
        // Sucesso! Redireciona para a página de login.
        // Você pode adicionar um alerta de sucesso aqui se quiser.
        history.push("/");
        } else {
        // Trata casos em que a API retorna status 200, mas com uma mensagem de erro interna.
        setError(response.message || 'Ocorreu um erro ao processar seu registro.');
        }

    } catch (err) {
        // 3. O 'catch' agora receberá a mensagem de erro clara que definimos na API
        // (ex: "Este e-mail já está em uso.")
        setError(err.message);
        
    } finally {
        setActionLoader(false);
    }
    };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ mt: 8, p: 4, borderRadius: 3 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Criar Conta
        </Typography>
        <Typography align="center" gutterBottom color="textSecondary">
          Insira seus dados para se registrar.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ my: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            fullWidth
            id="name"
            label="Nome Completo"
            name="name"
            autoComplete="name"
            autoFocus
            value={formik.values.name}
            onChange={formik.handleChange}
            disabled={actionLoader}
          />
          <TextField
            margin="normal"
            fullWidth
            id="email"
            label="Endereço de E-mail"
            name="email"
            autoComplete="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            disabled={actionLoader}
          />
          <TextField
            margin="normal"
            fullWidth
            name="password"
            label="Senha"
            type="password"
            id="password"
            autoComplete="current-password"
            value={formik.values.password}
            onChange={formik.handleChange}
            disabled={actionLoader}
          />
          <FormControlLabel
            control={
              <Checkbox
                name="accept_terms"
                color="primary"
                checked={formik.values.accept_terms}
                onChange={formik.handleChange}
                disabled={actionLoader}
              />
            }
            label={
              <Typography variant="body2">
                Eu aceito os{" "}
                <Link to="/terms" style={{ textDecoration: 'none' }}>
                  <Typography component="span" color="primary" variant="body2" fontWeight="bold">
                    Termos e Condições
                  </Typography>
                </Link>
              </Typography>
            }
          />
          <Box sx={{ position: "relative", mt: 3, mb: 2 }}>
            <Button
              type="button" // Para não acionar o onSubmit do form, já que estamos usando onClick
              fullWidth
              variant="contained"
              onClick={handleRegister}
              disabled={actionLoader}
            >
              Registrar
            </Button>
            {actionLoader && (
              <CircularProgress
                size={24}
                sx={{
                  color: "primary.main",
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  marginTop: "-12px",
                  marginLeft: "-12px",
                }}
              />
            )}
          </Box>
          <Typography align="center" variant="body2">
            Já tem uma conta?{" "}
            <Link to="/#login" style={{ textDecoration: 'none' }}>
              <Typography component="span" color="primary" variant="body2" fontWeight="bold">
                Faça Login
              </Typography>
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default SingUp;