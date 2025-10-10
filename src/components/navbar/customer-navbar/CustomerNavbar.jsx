
// import CustomerNavBar from './CustomerNavbar.jsx'
import BarConfig from './bar-config/BarConfig.js'

import React, { useEffect, useState } from 'react';
import './style.css';

import Icon from "@mui/material/Icon";

import LoginIcon from '@mui/icons-material/Login';
import { Button } from '@mui/material';

const CustomerNavBar = ({ edit, onChangeView, setSign }) => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsDark(offset > 30); // muda para tema escuro após 200px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (      
    <div className={`customer-nav-bar ${isDark ? 'is_fixed' : ''}`} >
                 
      {edit ? <BarConfig onChangeView={onChangeView}/> : null }
      <nav className={`navbar ${isDark ? 'dark' : 'light'}`} >
          <div className="navbar-container">
              <div className="logo">
                  <img src="logo512.png" alt=""/>
                  SPD Services
              </div>
              <ul className="nav-links">
                <li><a href="/edition">Edit</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#servicos">Serviços</a></li>
                <li><a href="#contato">Contato</a></li>
                <li>
              
                  <Button
  variant="text"
  startIcon={<LoginIcon />}
  onClick={()=> setSign('login')}
>
  Sign In
</Button>
                </li>
              </ul>
          </div>
      </nav>
    </div>
  );
};

export default CustomerNavBar;