
import Home from "./pages/home/Home.js";
import RegisterPage from "./pages/sing-up/SingUp.js";

import Dashboard from "./pages/dashboard/Dashboard.js";

import CustomPageList from "./pages/custom-page/list/List.js"
import CustomPageEdition from "./pages/custom-page/edit/Edition.js";

import CustomersList from "./pages/customers/list/list.js";
import CustomerFormPage from "./pages/customers/customer-form/CustomerForm.js";

import AgentsList from "./pages/agentes/list/list.js";

import SelectCustomerPage from './pages/select-customer/SelectCustomerPage';

const routes = [

  // Rotas públicas
  {
    key: "home-page",
    route: "/",
    component: Home,
    isPrivate: false,
  },
  {
    key: "register",
    route: "/register",
    component: RegisterPage,
    isPrivate: false, // É uma rota pública
  },

  /******************************************
  * Rotas privadas
  *******************************************/
  {
    key: "dashboard",
    route: "/dashboard",
    component: Dashboard,
    isPrivate: true,
  },

  // CUSTOM PAGES
  {
    key: "pages-list",
    route: "/pages", // Ou a URL que você preferir, ex: '/dashboard'
    component: CustomPageList,
    isPrivate: true, // <-- Marque como privada
  },

  {
    key: "edition-page",
    route: "/pages/create",
    component: CustomPageEdition,
    isPrivate: true,
  },

  {
    key: "edition-page",
    route: "/pages/edition/:uuid",
    component: CustomPageEdition,
    isPrivate: true,
  },





  {
    key: "customers-list",
    route: "/customers",
    component: CustomersList,
    isPrivate: true,
  },
  
  {
    key: "customers-add",
    route: "/customers/add",
    component: CustomerFormPage,
    isPrivate: true,
  },
  {
    key: "customers-edit",
    route: "/customers/edit/:uuid",
    component: CustomerFormPage,
    isPrivate: true,
  },


  {
    key: "agents-list",
    route: "/agents",
    component: AgentsList,
    isPrivate: true,
  },
  {
    key: "agents-add",
    route: "/agents/add",
    // component: AgentFormPage,
    isPrivate: true,
  },
  {
    key: "agents-edit",
    route: "/agents/edit/:id",
    // component: AgentFormPage,
    isPrivate: true,
  },

  {
    key: 'select-customer',
    route: '/select-customer',
    component: SelectCustomerPage,
    isPrivate: true,
  },

];

export default routes;
