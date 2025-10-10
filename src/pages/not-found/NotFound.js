import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Link } from 'react-router-dom';

// Um SVG de exemplo. Você pode encontrar muitos SVGs gratuitos em sites como unDraw, Storyset, etc.
const NotFoundSvg = () => (
  <svg width="380" height="285" viewBox="0 0 380 285" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M72.9698 284.141C102.049 284.141 144.17 249.105 168.307 229.624C198.533 204.607 232.09 187.368 274.31 187.368C324.364 187.368 379.522 223.568 379.522 274.31C379.522 325.052 324.364 361.252 274.31 361.252C224.256 361.252 179.1 325.052 179.1 274.31C179.1 267.142 179.711 260.187 180.864 253.483" stroke="#607D8B" strokeWidth="2" strokeMiterlimit="10"/>
    <path d="M306.568 187.368C276.342 162.351 242.785 145.112 200.565 145.112C150.511 145.112 95.3533 181.312 95.3533 232.054C95.3533 282.796 150.511 318.996 200.565 318.996C250.619 318.996 295.766 282.796 295.766 232.054C295.766 224.886 295.155 217.931 294.002 211.227" stroke="#607D8B" strokeWidth="2" strokeMiterlimit="10"/>
    <text fill="#1E88E5" xmlSpace="preserve" style={{whiteSpace: "pre"}} fontFamily="Arial,sans-serif" fontSize="150" fontWeight="bold" letterSpacing="0em"><tspan x="0" y="160">4</tspan></text>
    <text fill="#1E88E5" xmlSpace="preserve" style={{whiteSpace: "pre"}} fontFamily="Arial,sans-serif" fontSize="150" fontWeight="bold" letterSpacing="0em"><tspan x="190" y="160">4</tspan></text>
    <circle cx="145" cy="110" r="40" fill="#CFD8DC"/>
  </svg>
);


const NotFoundPageCreative = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5', // Um fundo suave
      }}
    >
      <NotFoundSvg />
      <Typography variant="h4" sx={{ mt: 4, mb: 1, fontWeight: 'bold' }}>
        Perdido no Espaço?
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 4, maxWidth: '400px', textAlign: 'center' }}>
        Parece que você pegou um caminho errado. Não se preocupe, acontece com os melhores exploradores!
      </Typography>
      <Button
        component={Link}
        to="/"
        variant="contained"
        size="large"
        sx={{ 
          textTransform: 'none', 
          fontSize: '1rem',
          padding: '12px 24px',
          borderRadius: '50px' // Botão arredondado
        }}
      >
        Home
      </Button>
    </Box>
  );
};

export default NotFoundPageCreative;