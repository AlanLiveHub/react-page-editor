import React, { useState } from "react";
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
  Paper,
} from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { login } from "../../../api/auth";

import './style.css'

import CloseIcon from '@mui/icons-material/Close';


import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { loginSuccess } from '../../../features/auth/authSlice'; // Ajuste o caminho se necessário



const validationSchema = Yup.object({
  email: Yup.string().email("E-mail inválido").required("Campo obrigatório"),
  password: Yup.string().required("Campo obrigatório"),
});

const Login = ({setSign}) => {
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const history = useHistory();

  return (
    <Container maxWidth="xs" >

      
      <Paper elevation={3} sx={{ mt: 10, p: 4, borderRadius: 3 }} style={{position: 'relative'}}>

       

        <Typography  onClick={()=> setSign(null)} style={{
              position: "absolute",
              right: "10px",
              top: "10px",
              cursor: "pointer",
            }}>
          <CloseIcon />
        </Typography>

        <Typography variant="h5" align="center" gutterBottom >
          Sign in
        </Typography>
        <Typography align="center" gutterBottom>
          Welcome back! Enter your email to get started.
        </Typography>



        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Formik
          initialValues={{ email: "admin@example.com", password: "admin123" }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting }) => {
            setError(null);
            try {
              const data = await login(values.email, values.password);
              console.log("Usuário logado:", data);
              dispatch(loginSuccess({ user: data.user, token: data.access_token, customer: data.customer, expires_at: data.expires_at }));
              setSubmitting(false);
              setTimeout(() => {

                if ( data.redirect ) {
                  history.push("/select-customer");
                } else {
                  history.push("/dashboard");
                }
                
              }, 0);
            } catch (err) {
              setError(err.message || "Erro ao fazer login");
              setSubmitting(false);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ values, errors, touched, handleChange, isSubmitting }) => (
            <Form>
              <TextField
                fullWidth
                margin="normal"
                label="E-mail"
                name="email"
                value={values.email}
                onChange={handleChange}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
              />

              <TextField
                fullWidth
                margin="normal"
                label="Senha"
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
              />

              <Box sx={{ position: "relative", mt: 3 }}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isSubmitting}
                >
                  Entrar
                </Button>
                {isSubmitting && (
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
            </Form>
          )}
        </Formik>
      </Paper>
    </Container>
  );
};

export default Login;
