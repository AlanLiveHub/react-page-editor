import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import CustomerNavBar from '../navbar/customer-navbar/CustomerNavbar.jsx'

import Editor from "./editor/Editor.js";


function CustomPageEditor({ edit }) {


  const [modeView, setModelView] = useState('desktop');

  return (
    <div className='main-app'>
      <CustomerNavBar edit={ edit } onChangeView={setModelView}/>
      <div className={`content view-${modeView}`}>
        <Editor edit={ edit }/>
      </div>

    </div>
  );
}

export default CustomPageEditor;