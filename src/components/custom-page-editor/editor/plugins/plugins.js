// Officials plugins
import slate from "@react-page/plugins-slate"; // Texto
import image from "@react-page/plugins-image"; // Imagem
import video from "@react-page/plugins-video"; // Vídeo
import background from "@react-page/plugins-background"; // Plugin de fundo
import spacer from "@react-page/plugins-spacer"; // Espaçador
import divider from "@react-page/plugins-divider"; // Divisor


// Customs plugins
import codeSnippet from "./codeSnippet.ts";
import contactForm from "./contactForm.ts";
import carouselPlugin from "./carouselPlugin.ts";
import cardPlugin from "./cardPlugin.ts";
import buttonPlugin from "./buttonPlugin.ts";

const backgroundPlugin = background({
  defaultPlugin: slate(), // plugin padrão
  plugins: [slate(), image, video], // plugins dentro do background
});


// Plugins básicos
export const cellPlugins = [
  slate(),
  image,
  video,
  backgroundPlugin,
  spacer,
  divider,
  codeSnippet,
  contactForm,
  carouselPlugin,
  cardPlugin,
  buttonPlugin,
];
