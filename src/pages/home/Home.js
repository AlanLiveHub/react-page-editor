import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

import CustomerNavBar from '../../components/navbar/customer-navbar/CustomerNavbar.jsx'

import CustomerPage from "../../components/custom-page-editor/CustomPageEditor.js";


import Login from "../../components/auth/login/Login.js";

import { getHomePage } from "../../api/custom-pages"; 

import { useHistory, useLocation } from 'react-router-dom';

import PageStatus from './PageStatus';
import toast from 'react-hot-toast';
import HomePageNavbar from "../../components/navbar/customer-navbar/HomePageNavbar.js";

function Home() {

  const history = useHistory();
  const location = useLocation();

  const [modalSign, setModalSign] = useState(null);

  const [contentPage, setContentPage] = useState(); 

  const [pageState, setPageState] = useState('loading');

  function getDominioPrincipal(url) {
    const parsedUrl = new URL(url);           // Cria o objeto URL
    const hostname = parsedUrl.hostname;     // Obtém o nome do host (ex: test2.spd2.localhost)
    
    const domainParts = hostname.split('.'); // Divide o hostname em partes
    
    // Pega as duas últimas partes do domínio (ex: spd2.localhost)
    const dominioPrincipal = domainParts.slice(domainParts.length - 2).join('.');
    
    return dominioPrincipal;
  }

    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        const offset = window.scrollY;
        setIsDark(offset > 30); // muda para tema escuro após 200px
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  useEffect(() => {
    handleGet(); 
    if (window.location.hash === "#login") {
      console.log("Hash #login detectado");
      setModalSign("login");
      history.replace(location.pathname);
      // history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }, []);

  async function handleGet() {
      console.log("==== CARREGANDO PAGINA ====");
      try {
        const host = window.location.hostname;

        const response = await getHomePage(host);
        console.log('response - 4', response)
  
        if (response.status == "success") {
          console.log("RESPOSTA - 5:", response.data);
          if (response.data) {
            setContentPage(JSON.parse(response.data.page));
            // if (response.data.data.customer_name) {
              // setDataNav({
              //   title: response.data.data.customer_name,
              // });
            // }

          } else {
            toast.error(response.message ? response.message : "Não foi possivel caregar a página");
            setPageState('not-found');
          }
        } else {
          toast.error("Erro ao caregar");
          setPageState('not-found');

        }
  
      } catch (err) {
        console.log(err);
        // setError("Erro ao atualizar o status da página.");
        toast.error(err.message || 'Ocorreu um erro.');
      }
    };

  return (
    <>
    <HomePageNavbar  pos={isDark ? 'fixed' : 'static'} setSign={setModalSign}/>
      {contentPage ? 
        <CustomerPage page_data={contentPage} setSign={setModalSign} />
      :
        <PageStatus status={pageState} enableReturn={false}/>
      }


      {modalSign ? (
        <div
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            position: "fixed",
            top: 0,
            bottom: 0,
            left: 0,
            width: "100%",
            zIndex: 20,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {modalSign === "login" ? (
            <Login setSign={setModalSign} />
          ) : null}
        </div>
      ) : null}
    </>
  );
}

export default Home;