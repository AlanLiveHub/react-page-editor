import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import CustomerNavBar from '../navbar/customer-navbar/CustomerNavbar.jsx'

import Editor from "./editor/Editor.js";


function CustomPageEditor({ edit, page_data, setDataPage, setSign }) {


  const [modeView, setModelView] = useState('desktop');

  return (
    <div className='main-app'>
      {!edit ? <CustomerNavBar edit={ edit } onChangeView={setModelView} setSign={setSign}/> : null }
      <div className={`content view-${modeView}`}>
        <Editor edit={ edit } page_data={page_data} setDataPage={setDataPage} />
      </div>

    </div>
  );
}

export default CustomPageEditor;