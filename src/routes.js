import Home from "./pages/home/Home.js";
import HomeEdition from "./pages/home/HomeEdition.js";

const routes = [
  {
    key: "home-page",
    route: "/",
    component: Home,
  },
  {
    key: "edition-page",
    route: "/edition",
    component: HomeEdition,
  },
];

export default routes;
