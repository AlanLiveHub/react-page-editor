import React from "react";
import { BrowserRouter as Router, Route, Switch, Redirect } from "react-router-dom";
import routes from "./routes";

import NotFoundPage from "./pages/not-found/NotFound.js"

import './App.css';

import PrivateRoute from "./components/PrivateRoute";

import AdminLayout from "./components/layout/AdminLayout/AdminLayout";

import { Toaster } from 'react-hot-toast';

const getRoutes = (allRoutes) =>
  allRoutes.map((route) => {
    if (route.collapse) {
      return getRoutes(route.collapse);
    }

    if (route.route) {
      // Lógica de decisão: é privada ou pública?
      if (route.isPrivate && !['select-customer'].includes(route.key)) {
        // Se a rota for privada, use o componente PrivateRoute
        return <PrivateRoute 
          exact
          path={route.route}
          component={() => (
              <AdminLayout>
                <route.component />
              </AdminLayout>
            )}
          key={route.key}
        />;
      }

      // Se não, use o componente Route padrão
      return <Route exact path={route.route} component={route.component} key={route.key} />;
    }

    return null;
  });

function App() {
  return (
    <>
    <Toaster
        position="top-right" // Posição na tela
        toastOptions={{
          // Estilos padrão para os toasts
          success: {
            style: {
              background: '#4CAF50', // Verde
              color: 'white',
            },
          },
          error: {
            style: {
              background: '#F44336', // Vermelho
              color: 'white',
            },
          },
        }}
      />
    <Router>
      <Switch>
        {getRoutes(routes)}
        <Route component={NotFoundPage} />
      </Switch>
    </Router>
    </>
  );
}

export default App;