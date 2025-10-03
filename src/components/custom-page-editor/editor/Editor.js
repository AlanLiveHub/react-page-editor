import React, { useState } from "react";

import '@react-page/editor/lib/index.css';
import './index.css'

import Editor from "@react-page/editor";
import { cellPlugins } from './plugins/plugins.js';

import examplePage1 from "./example-page-1.json";


const MyEditor = ({ edit }) => {
  const [value, setValue] = useState(examplePage1);

  return (
    <div className="customer-page">
        <div className="preview">
            
            <div style={{ marginBottom: (edit? 200:20), backgroundColor: 'white' }}>
                <Editor
                    cellPlugins={cellPlugins}
                    value={value}
                    onChange={setValue}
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
