import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";

import CustomerNavBar from '../../components/navbar/customer-navbar/CustomerNavbar.jsx'

import CustomerPage from "../../components/custom-page-editor/CustomPageEditor.js";


import Login from "../../components/auth/login/Login.js";

import { getHomePage } from "../../api/custom-pages"; 

import { useHistory, useLocation } from 'react-router-dom';

function Home() {

  const history = useHistory();
  const location = useLocation();

  const [modalSign, setModalSign] = useState(null);

  const [contentPage, setContentPage] = useState(); 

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
            alert(response.message ? response.message : "ERRO AO caregar");
          }
        } else {
          alert("ERRO AO caregar");
        }
  
      } catch (err) {
        console.log(err);
        // setError("Erro ao atualizar o status da página.");
      }
    };

  return (
    <>
      {contentPage ? 
        <CustomerPage page_data={contentPage} setSign={setModalSign} />
    :
    <div>VAZIO</div>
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