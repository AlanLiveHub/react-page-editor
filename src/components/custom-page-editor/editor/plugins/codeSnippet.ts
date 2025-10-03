import type { CellPlugin, RendererProps } from "@react-page/editor";
import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus as style } from "react-syntax-highlighter/dist/cjs/styles/prism";

// Tipagem explícita de props
type CodeSnippetData = {
  code: string;
  language: string;
};

// Componente sem JSX
const CodeSnippet: React.FC<CodeSnippetData> = ({ code, language }) =>
  React.createElement(
    SyntaxHighlighter,
    {
      wrapLongLines: true,
      language,
      style,
    },
    code // ✅ children vai como 3º argumento
  );

// Plugin para react-page
const codeSnippet: CellPlugin<CodeSnippetData> = {
  id: "code-snippet",
  title: "Code snippet",
  description: "A code snippet",
  version: 1,
  Renderer: ({ data }: RendererProps<CodeSnippetData>) =>
    data?.code
      ? React.createElement(CodeSnippet, {
          language: data.language,
          code: data.code,
        })
      : null,
  controls: {
    type: "autoform",
    schema: {
      properties: {
        language: {
          type: "string",
        },
        code: {
          type: "string",
          uniforms: {
            multiline: true,
          },
        },
      },
      required: ["code"],
    },
  },
};

export default codeSnippet;
