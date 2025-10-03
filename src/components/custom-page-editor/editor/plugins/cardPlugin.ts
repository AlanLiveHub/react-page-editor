import React, { lazy, Suspense, ReactElement } from "react";
import type { CellPlugin, RendererProps } from "@react-page-editor";
import type { JSONSchema7 } from "json-schema";

type BlockType = "icon" | "background" | "text";

interface CardBlock {
  type: BlockType;
  content?: string;
  level?: number;
  bold?: boolean;
}

interface CardData {
  blocks: CardBlock[];
  backgroundColor?: string;
  borderColor?: string;
  shadowColor?: string;
}

const CardExample = ({
  blocks,
  backgroundColor,
  borderColor,
  shadowColor,
}: CardData): ReactElement => {
  if (!blocks || blocks.length === 0) {
    return React.createElement("div", null, "Adicione blocos ao card");
  }

  return React.createElement(
    "div",
    {
      className: "plugin-card card-no-padding-override",
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "18px",
        border: `1px solid ${borderColor || "rgba(0,0,0,.125)"}`,
        borderRadius: "0.25rem",
        background: backgroundColor || "#fff",
        boxShadow: `0 4px 12px ${shadowColor || "rgba(0,0,0,0.1)"}`,
        height: "100%",
        boxSizing: "border-box",
        overflow: "hidden",
      },
    },
    blocks.map((block, i) => {
      if (block.type === "icon") {
        return React.createElement(
          "div",
          { key: i, style: { textAlign: "center" } },
          React.createElement("img", {
            src: block.content,
            alt: "icon",
            style: {
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto",
            },
          })
        );
      }
      if (block.type === "background") {
        return React.createElement("div", {
          key: i,
          style: {
            width: "100%",
            height: "150px",
            borderRadius: "0.25rem",
            backgroundImage: `url(${block.content})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          },
        });
      }
      if (block.type === "text") {
        const Tag = `h${block.level || 3}` as keyof JSX.IntrinsicElements;
        return React.createElement(
          "div",
          { key: i, style: { textAlign: "center" } },
          React.createElement(
            Tag,
            { style: { fontWeight: block.bold ? "bold" : "normal", margin: 0 } },
            block.content
          )
        );
      }
      return null;
    })
  );
};

const LazyCardExample = lazy(() => Promise.resolve({ default: CardExample }));

const schema: JSONSchema7 = {
  type: "object",
  properties: {
    backgroundColor: {
      type: "string",
      title: "Cor de Fundo",
      default: "#ffffff",
    },
    borderColor: {
      type: "string",
      title: "Cor da Borda",
      default: "rgba(0,0,0,.125)",
    },
    shadowColor: {
      type: "string",
      title: "Cor da Sombra",
      default: "rgba(0,0,0,0.1)",
    },
    blocks: {
      type: "array",
      title: "Blocos do Card",
      items: {
        oneOf: [
          {
            title: "Ícone",
            type: "object",
            properties: {
              type: {
                type: "string",
                enum: ["icon"], // apenas "icon"
                description: "Tipo do bloco",
              },
              content: { type: "string", title: "URL do ícone" },
            },
            required: ["type", "content"],
          },
          {
            title: "Imagem de Fundo",
            type: "object",
            properties: {
              type: {
                type: "string",
                enum: ["background"], // apenas "background"
                description: "Tipo do bloco",
              },
              content: { type: "string", title: "URL da imagem" },
            },
            required: ["type", "content"],
          },
          {
            title: "Texto",
            type: "object",
            properties: {
              type: {
                type: "string",
                enum: ["text"], // apenas "text"
                description: "Tipo do bloco",
              },
              content: { type: "string", title: "Conteúdo do texto" },
              level: {
                type: "number",
                title: "Nível (H1-H6)",
                minimum: 1,
                maximum: 6,
              },
              bold: {
                type: "boolean",
                title: "Negrito",
              },
            },
            required: ["type", "content"],
          },
        ],
      },
    },
  },
  required: ["blocks"],
};

const cardPlugin: CellPlugin<CardData> = {
  id: "card",
  title: "Card",
  description: "Card com blocos verticais (ícone, imagem ou texto)",
  version: 1,
  Renderer: ({ data }: RendererProps<CardData>) =>
    data
      ? React.createElement(
          Suspense,
          { fallback: React.createElement("div", null, "Loading...") },
          React.createElement(LazyCardExample, {
            blocks: data.blocks,
            backgroundColor: data.backgroundColor,
            borderColor: data.borderColor,
            shadowColor: data.shadowColor,
          })
        )
      : null,
  controls: {
    type: "autoform",
    columnCount: 1,
    schema: schema,
  },
};

export default cardPlugin;
