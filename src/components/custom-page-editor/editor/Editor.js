import React, { useState } from "react";

import '@react-page/editor/lib/index.css';
import './index.css'

import Editor from "@react-page/editor";
import { cellPlugins } from './plugins/plugins.js';




const MyEditor = ({ edit, page_data, setDataPage }) => {

  return (
    <div className="customer-page">
        <div className="preview">
            
            <div style={{ marginBottom: (edit? 200:20), marginTop: (edit? 50:0), backgroundColor: 'white' }}>
                <Editor
                    cellPlugins={cellPlugins}
                    value={page_data}
                    onChange={setDataPage}
                    readOnly={!edit}
                />
                {/* <pre style={{ marginTop: "20px", background: "#eee", padding: "10px" }}>
                    {JSON.stringify(value, null, 2)}
                </pre> */}
            </div>
        </div>
    </div>
  );
};

export default MyEditor;
