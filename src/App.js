import React from "react";
import { BrowserRouter as Router, Route, Switch, Redirect } from "react-router-dom";
import routes from "./routes";

import './App.css';

const getRoutes = (allRoutes) =>
  allRoutes.map((route) => {
    if (route.collapse) {
      return getRoutes(route.collapse);
    }

    if (route.route) {
      return <Route exact path={route.route} component={route.component} key={route.key} />;
    }

    return null;
  });

function App() {
  return (
    <Router>
      <Switch>
        {getRoutes(routes)}
        {/* rota padrão */}
        <Redirect to="/" />
      </Switch>
    </Router>
  );
}

export default App;


// function Edition() {
//   return (
//     <div className='main-app'>

//       <CustomerNavBar />

//       <div className='content'>
//         <CustomerPage />
//       </div>

//     </div>
//   );
// }