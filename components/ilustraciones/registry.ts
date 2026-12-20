// Animated illustrations (one package per doodle). Geometry is measured on the
// webp shipped with each package, so the served image must be that same file.
import { init as init_0 } from "./automatizacion-con-agentes-de-ia.engine.js";
import "./automatizacion-con-agentes-de-ia.css";
import { init as init_1 } from "./ciencia-de-datos-y-machine-learning.engine.js";
import "./ciencia-de-datos-y-machine-learning.css";
import { init as init_2 } from "./conocimiento-empresarial.engine.js";
import "./conocimiento-empresarial.css";
import { init as init_3 } from "./modernizacion-de-datos.engine.js";
import "./modernizacion-de-datos.css";
import { init as init_4 } from "./por-donde-empezar.engine.js";
import "./por-donde-empezar.css";
import { init as init_5 } from "./productos-digitales.engine.js";
import "./productos-digitales.css";

export const ILUSTRACIONES = {
  "automatizacion-con-agentes-de-ia": { prefix: "aai", width: 1102, height: 681, init: init_0 },
  "ciencia-de-datos-y-machine-learning": { prefix: "cdm", width: 1072, height: 796, init: init_1 },
  "conocimiento-empresarial": { prefix: "coe", width: 1189, height: 643, init: init_2 },
  "modernizacion-de-datos": { prefix: "mdd", width: 1201, height: 699, init: init_3 },
  "por-donde-empezar": { prefix: "pde", width: 2000, height: 2000, init: init_4 },
  "productos-digitales": { prefix: "pdg", width: 1094, height: 761, init: init_5 },
} as const;

export type IlustracionSlug = keyof typeof ILUSTRACIONES;
