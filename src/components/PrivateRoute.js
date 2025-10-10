import React from 'react';
import { useSelector } from 'react-redux';
import { Route, Redirect } from 'react-router-dom';

// Este componente recebe as mesmas props que uma <Route> normal,
// mais notavelmente 'component' e 'path'.
const PrivateRoute = ({ component: Component, ...rest }) => {
  // 1. Pega o estado de autenticação do Redux
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Route
      {...rest} // Passa adiante outras props como 'path', 'exact', etc.
      render={(props) =>
        // 2. Lógica de renderização condicional
        isAuthenticated ? (
          // 3. Se estiver autenticado, renderiza o componente da página
          <Component {...props} />
        ) : (
          // 4. Se não estiver, redireciona para a página de login
          <Redirect
            to={{
              pathname: '/',
              // Guarda a localização atual para que possamos redirecionar de volta
              // após o login bem-sucedido.
              state: { from: props.location },
            }}
          />
        )
      }
    />
  );
};

export default PrivateRoute;