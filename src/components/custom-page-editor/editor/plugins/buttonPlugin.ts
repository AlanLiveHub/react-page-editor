import React, { useState } from "react";
import type { CellPlugin, RendererProps } from "@react-page/editor";
import type { JSONSchema7 } from "json-schema";

// --- Tipos de Dados ---
type Alignment = "left" | "center" | "right" | "full";

interface ButtonData {
  title?: string;
  href?: string;
  backgroundColor?: string;
  alignment?: Alignment;
  openInNewWindow?: boolean;
}

// --- Função Auxiliar para Escurecer a Cor ---
// Escurece uma cor hexadecimal (ex: #007bff) em uma certa porcentagem.
const darkenColor = (colorStr: string, percent: number): string => {
  if (!colorStr || !colorStr.startsWith("#")) {
    return colorStr; // Retorna a cor original se não for um formato esperado
  }
  try {
    let color = parseInt(colorStr.slice(1), 16);
    let amt = Math.round(2.55 * percent);
    let R = (color >> 16) - amt;
    let G = ((color >> 8) & 0x00ff) - amt;
    let B = (color & 0x0000ff) - amt;

    R = Math.max(0, R);
    G = Math.max(0, G);
    B = Math.max(0, B);

    const RR = ("0" + R.toString(16)).slice(-2);
    const GG = ("0" + G.toString(16)).slice(-2);
    const BB = ("0" + B.toString(16)).slice(-2);

    return `#${RR}${GG}${BB}`;
  } catch (error) {
    return colorStr; // Em caso de erro, retorna a cor original
  }
};

// --- Componente do Botão ---
const ButtonComponent = ({ data }: { data: ButtonData }): React.ReactElement => {
  const [isHovered, setIsHovered] = useState(false);

  const alignment = data.alignment || "center";
  const baseColor = data.backgroundColor || "#007bff";
  const hoverColor = darkenColor(baseColor, 15); // Deixa 15% mais escuro

  const containerStyle: React.CSSProperties = {
    padding: "20px 0",
    textAlign: alignment === "full" ? "center" : alignment,
  };

  const buttonStyle: React.CSSProperties = {
    display: "inline-block",
    padding: "12px 24px",
    fontSize: "16px",
    fontWeight: "bold",
    color: "#ffffff",
    backgroundColor: isHovered ? hoverColor : baseColor, // Cor dinâmica baseada no hover
    border: "none",
    borderRadius: "5px",
    textAlign: "center",
    textDecoration: "none",
    cursor: "pointer",
    transition: "background-color 0.2s ease", // Transição suave
    width: alignment === "full" ? "100%" : "auto",
    boxSizing: "border-box",
  };

  const targetAttr = data.openInNewWindow ? "_blank" : undefined;
  const relAttr = data.openInNewWindow ? "noopener noreferrer" : undefined;

  return React.createElement(
    "div",
    { style: containerStyle },
    React.createElement(
      "a",
      {
        href: data.href || "#",
        style: buttonStyle,
        target: targetAttr,
        rel: relAttr,
        onMouseEnter: () => setIsHovered(true), // Ativa o estado de hover
        onMouseLeave: () => setIsHovered(false), // Desativa o estado de hover
      },
      data.title || "Clique Aqui"
    )
  );
};

const LazyButtonComponent = React.lazy(() => Promise.resolve({ default: ButtonComponent }));

// --- Schema do Formulário (corrigido para renderizar SELECT) ---
const schema: JSONSchema7 = {
  type: "object",
  properties: {
    title: {
      type: "string",
      title: "Título do Botão",
      default: "Saiba Mais",
    },
    href: {
      type: "string",
      title: "Link (URL)",
      default: "https://",
    },
    backgroundColor: {
      type: "string",
      title: "Cor de Fundo",
      default: "#007bff",
    },
    alignment: {
      type: "string",
      title: "Alinhamento",
      enum: ["left", "center", "right", "full"],
      default: "center",
    },
    openInNewWindow: {
      type: "boolean",
      title: "Abrir em nova aba", // <-- NOVO
      default: true,
    },
  },
  required: ["title", "href"],
};

// --- Definição do Plugin ---
const buttonPlugin: CellPlugin<ButtonData> = {
  id: "button",
  title: "Botão",
  description: "Adiciona um botão com um link customizável e opções de alinhamento.",
  version: 1,
  Renderer: ({ data }: RendererProps<ButtonData>) =>
    data
      ? React.createElement(
          React.Suspense,
          {
            fallback: React.createElement("div", null, "Carregando Botão..."),
          },
          React.createElement(LazyButtonComponent, { data })
        )
      : null,
  controls: {
    type: "autoform",
    columnCount: 1,
    schema: schema,
    // Não precisamos de uiSchema, a estrutura do schema já é suficiente
  },
};

export default buttonPlugin;
