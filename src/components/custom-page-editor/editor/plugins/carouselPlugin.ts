import React, { lazy, Suspense, ReactElement, useState, useEffect, useRef } from "react";
import type { CellPlugin, RendererProps } from "@react-page/editor";

type CarouselProps = {
  images: string[];
  interval?: number;
};

const CarouselExample = ({ images, interval = 3000 }: CarouselProps): ReactElement => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    if (!images || images.length <= 1) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, interval);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [images, interval]);

  const prev = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
    startTimer(); // reinicia o timer
  };

  const next = () => {
    setCurrent((prev) => (prev + 1) % images.length);
    startTimer(); // reinicia o timer
  };

  if (!images || images.length === 0) {
    return React.createElement("div", null, "Adicione imagens ao carrossel");
  }

  return React.createElement(
    "div",
    {
      className: "plugin-carousel carousel-no-padding-override",
      style: {
        position: "relative",
        width: "100%",
        // maxWidth: "800px",
        // aspectRatio: "16/9",
        overflow: "hidden",
      },
    },
    React.createElement("img", {
      src: images[current],
      alt: `slide-${current}`,
      style: {
        width: "100%",
        height: "100%",
        maxHeight: "340px",
        objectFit: "fit",
        transition: "opacity 0.5s",
      },
    }),
    React.createElement(
      "button",
      {
        onClick: prev,
        style: {
          position: "absolute",
          top: "50%",
          left: 10,
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)",
          color: "white",
          border: "none",
          borderRadius: 4,
          padding: "5px 10px",
          cursor: "pointer",
        },
      },
      "<"
    ),
    React.createElement(
      "button",
      {
        onClick: next,
        style: {
          position: "absolute",
          top: "50%",
          right: 10,
          transform: "translateY(-50%)",
          background: "rgba(0,0,0,0.5)",
          color: "white",
          border: "none",
          borderRadius: 4,
          padding: "5px 10px",
          cursor: "pointer",
        },
      },
      ">"
    )
  );
};

// --- Plugin react-page ---

const LazyCarouselExample = lazy(() => Promise.resolve({ default: CarouselExample }));

type CarouselData = {
  images: string[];
  interval?: number;
};

const carouselPlugin: CellPlugin<CarouselData> = {
  id: "carousel",
  title: "Carousel",
  description: "Carrossel de imagens com botões e timer resetável",
  version: 1,
  Renderer: ({ data }: RendererProps<CarouselData>) =>
    data
      ? React.createElement(
          Suspense,
          { fallback: React.createElement("div", null, "Loading...") },
          React.createElement(LazyCarouselExample, {
            images: data.images,
            interval: data.interval,
          })
        )
      : null,
  controls: {
    type: "autoform",
    columnCount: 1,
    schema: {
      properties: {
        images: {
          type: "array",
          items: { type: "string" },
          description: "URLs das imagens do carrossel",
        },
        interval: {
          type: "number",
          description: "Tempo em milissegundos entre slides",
          default: 3000,
        },
      },
      required: ["images"],
    },
  },
};

export default carouselPlugin;
