import { Hero } from "./hero";

import { lazy } from "react";
import { Skills } from "./skills";
const Projects = lazy(() => import("./featured").then((module) => ({ default: module.Projects })));
const Research = lazy(() => import("./featured").then((module) => ({ default: module.Research })));

const HomePage = () => {
  return (
    <>
      <Hero />
      <Projects />
      <Research />
      <Skills />
    </>
  );
};

export default HomePage;
