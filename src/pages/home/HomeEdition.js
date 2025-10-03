import { Link } from "react-router-dom";

import CustomerNavBar from '../../components/navbar/customer-navbar/CustomerNavbar.jsx'

import CustomerPage from "../../components/custom-page-editor/CustomPageEditor.js";

function HomeEdition() {
  return <CustomerPage edit={true}/>;
}

export default HomeEdition;