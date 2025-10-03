import React, { lazy, Suspense, ReactElement } from "react";
import type { CellPlugin, RendererProps } from "@react-page/editor";

// --- Componente ContactFormExample (sem JSX) ---

export type Field = {
  name: string;
  label: string;
  required?: boolean;
  type: "text" | "number";
};

type ContactFormExampleProps = {
  recipientId: string;
  fields: Field[];
};

const ContactFormExample = (props: ContactFormExampleProps): ReactElement => {
  const { fields = [], recipientId } = props;

  return React.createElement(
    "form",
    {
      onSubmit: (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const formProps = Object.fromEntries(formData.entries());
        alert(
          `would send contact form to ${recipientId}.\n\n${Object.keys(formProps)
            .map((key) => `${key}: ${formProps[key]}`)
            .join("\n")}`
        );
      },
      style: {
        border: "1px solid black",
        padding: 10,
      },
    },
    // children: labels + button
    ...fields.map((field, index) =>
      React.createElement(
        "label",
        { key: field.name ?? index },
        `${field.label} ${field.required ? "*" : ""}`,
        React.createElement("br"),
        React.createElement("input", {
          type: field.type,
          required: field.required,
          name: field.name,
        }),
        React.createElement("br")
      )
    ),
    React.createElement("button", { type: "submit" }, "Submit")
  );
};

// --- Plugin react-page ---

const LazyContactFormExample = lazy(() => Promise.resolve({ default: ContactFormExample }));

type ContactFormData = {
  fields: Field[];
  recipientId: string;
};

const contactForm: CellPlugin<ContactFormData> = {
  id: "contact-form",
  title: "Contact form",
  description: "A simple, configurable contactform",
  version: 1,
  Renderer: ({ data }: RendererProps<ContactFormData>) =>
    data
      ? React.createElement(
          Suspense,
          { fallback: React.createElement("div", null, "Loading...") },
          React.createElement(LazyContactFormExample, {
            fields: data.fields,
            recipientId: data.recipientId,
          })
        )
      : null,
  controls: {
    type: "autoform",
    columnCount: 1,
    schema: {
      properties: {
        recipientId: {
          type: "string",
          enum: ["recipient-1", "recipient-2", "recipient-3"],
        },
        fields: {
          type: "array",
          items: {
            type: "object",
            properties: {
              label: {
                type: "string",
              },
              type: {
                type: "string",
                enum: ["text", "number"],
              },
              name: {
                type: "string",
              },
              required: {
                type: "boolean",
              },
            },
          },
        },
      },
      required: ["fields", "recipientId"],
    },
  },
};

export default contactForm;
