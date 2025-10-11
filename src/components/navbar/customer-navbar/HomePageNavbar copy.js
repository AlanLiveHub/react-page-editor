import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Tooltip,
} from '@mui/material';

import './style.css';

// Importe os ícones que vamos usar
import AdbIcon from '@mui/icons-material/Adb'; // Um ícone genérico para a logo
import ContactMailIcon from '@mui/icons-material/ContactMail';
import LoginIcon from '@mui/icons-material/Login';

const HomePageNavbar = ({isDark}) => {

  return (
    // AppBar é o container principal da barra de navegação
    <AppBar 
      position={isDark ? 'fixed' : 'static'} // 'static' por padrão, 'fixed' se quiser que fique no topo
      color="error" // Fundo transparente, ótimo para homepages com imagens de fundo

      sx={{
        padding: '0 24px',
        backgroundColor: 'black',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.3s ease, opacity 0.3s ease'
      }}

    >
      {/* Toolbar organiza os itens horizontalmente */}
      <Toolbar disableGutters style={{ width: '100%', maxWidth: '1280px', border: '2px solid red' }}>

        <div className="logo" style={{display: 'flex', alignItems: 'center', justifyContent: 'center',}}>
    
            <img src="logo512.png" alt="" style={{ maxWidth: '30px' }}/>
 
          <div style={{marginLeft: '8px'}}>SPD Services</div>
        </div>
        
        {/* Lado Esquerdo: Logo e Nome da Empresa */}
        {/* <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
        <Typography
          variant="h6"
          noWrap
    
          sx={{
            mr: 2,
            display: { xs: 'none', md: 'flex' },
            fontFamily: 'monospace',
            fontWeight: 700,
            letterSpacing: '.3rem',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          LOGO
        </Typography> */}

        {/* Lado Esquerdo (Versão Mobile): Logo e Nome */}
        {/* <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} /> */}
        {/* <Typography
          variant="h5"
          noWrap
          component={Link}
          to="/"
          sx={{
            mr: 2,
            display: { xs: 'flex', md: 'none' },
            flexGrow: 1, // Faz o nome crescer e empurrar os ícones para a direita
            fontFamily: 'monospace',
            fontWeight: 700,
            letterSpacing: '.3rem',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          LOGO
        </Typography> */}

        {/* Caixa Vazia para empurrar os itens da direita para o final (em desktop) */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }} />

        {/* Lado Direito: Botões de Ação com Ícones */}
        <Box sx={{ flexGrow: 0 }}>
          {/* <Tooltip title="Contato">
            <IconButton 
              component={Link} 
              to="/contact" // Rota para a página de contato
              sx={{ color: 'inherit', mr: 1 }}
            >
              <ContactMailIcon />
            </IconButton>
          </Tooltip> */}
          <Tooltip title="Login">
            <IconButton 
              component={Link} 
              to="/login" // Rota para a página de login
              sx={{ color: 'inherit' }}
            >
              <LoginIcon />
            </IconButton>
          </Tooltip>
        </Box>

      </Toolbar>
    </AppBar>
  );
};

export default HomePageNavbar;