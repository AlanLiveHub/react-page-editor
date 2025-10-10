import React, { useState, useEffect } from 'react';
import { useHistory, useParams, Link } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import {
  Container,
  Paper,
  Box,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Grid,
  FormControlLabel,
  Switch,
  Alert
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';

import { getCustomerByUuid, createCustomer, updateCustomer } from '../../../api/customers';

const CustomerForm = () => {
  const { uuid } = useParams(); // Pega o 'uuid' da URL, se existir
  const history = useHistory();
  const isEditing = Boolean(uuid); // True se 'uuid' existir

  const [loading, setLoading] = useState(isEditing); // Carregando apenas se estiver editando
  const [error, setError] = useState(null);
  const [pageTitle, setPageTitle] = useState('Criar Novo Cliente');

  const formik = useFormik({
    initialValues: {
      name: '',
      slug_name: '',
      site_name: '',
      logo: '', // URL
      active: true,
    },
    validationSchema: Yup.object({
      name: Yup.string().max(255).required('O nome é obrigatório'),
    //   slug_name: Yup.string()
    //     .max(255)
    //     .matches(/^[a-z0-9-]+$/, 'Use apenas letras minúsculas, números e hífens')
    //     .required('O slug é obrigatório'),
      site_name: Yup.string().max(80).matches(/^[a-z0-9-]+$/, 'Use apenas letras minúsculas, números e hífens').required('O nome do site é obrigatório'),
      logo: Yup.string().url('Deve ser uma URL válida').nullable(),
      active: Yup.boolean(),
    }),
    onSubmit: async (values) => {
      const actionPromise = isEditing
        ? updateCustomer(uuid, values)
        : createCustomer(values);

      await toast.promise(actionPromise, {
        loading: 'Salvando...',
        success: () => {
          setTimeout(() => history.push('/customers'), 1000); // Redireciona após um pequeno delay
          return isEditing ? 'Cliente atualizado com sucesso!' : 'Cliente criado com sucesso!';
        },
        error: (err) => err.message || 'Ocorreu um erro.',
      });
    },
  });
  
  useEffect(() => {
    if (isEditing) {
      setPageTitle('Editar Cliente');
      setLoading(true);
      
      getCustomerByUuid(uuid)
        .then(response => {
          if (response.status === 'success') {
            const customerData = response.data;
            // O backend retorna active como 1/0, convertemos para boolean
            customerData.active = Boolean(customerData.active);
            formik.setValues(customerData);
          } else {
            setError('Cliente não encontrado.');
          }
        })
        .catch(err => setError(err.message || 'Erro ao carregar dados do cliente.'))
        .finally(() => setLoading(false));
    }
  }, [uuid, isEditing]); // Dependências do useEffect

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="80vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Container sx={{mt: 4}}><Alert severity="error">{error}</Alert></Container>;
  }

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5">{pageTitle}</Typography>
          <Button
            component={Link}
            to="/customers"
            startIcon={<ArrowBackIcon />}
          >
            Voltar para a Lista
          </Button>
        </Box>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                name="name"
                label="Nome do Cliente"
                value={formik.values.name}
                onChange={formik.handleChange}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
            </Grid>
            {/* <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="slug_name"
                label="Slug (URL amigável)"
                value={formik.values.slug_name}
                onChange={formik.handleChange}
                error={formik.touched.slug_name && Boolean(formik.errors.slug_name)}
                helperText={formik.touched.slug_name && formik.errors.slug_name}
              />
            </Grid> */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="site_name"
                label="Nome do Site"
                value={formik.values.site_name}
                onChange={formik.handleChange}
                error={formik.touched.site_name && Boolean(formik.errors.site_name)}
                helperText={formik.touched.site_name && formik.errors.site_name}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="logo"
                label="URL do Logo"
                value={formik.values.logo || ''}
                onChange={formik.handleChange}
                error={formik.touched.logo && Boolean(formik.errors.logo)}
                helperText={formik.touched.logo && formik.errors.logo}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    name="active"
                    checked={formik.values.active}
                    onChange={formik.handleChange}
                  />
                }
                label="Cliente Ativo"
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  type="submit"
                  variant="contained"
                  disabled={formik.isSubmitting}
                >
                  {isEditing ? 'Atualizar Cliente' : 'Salvar Cliente'}
                </Button>
                {formik.isSubmitting && (
                  <CircularProgress size={24} sx={{ position: 'absolute', top: '50%', right: '50px', marginTop: '-12px' }} />
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default CustomerForm;