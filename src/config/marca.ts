/**
 * Imports otimizados dos assets da marca (consumidos por componentes Astro via astro:assets).
 * Separado de src/config/site.ts para que site.ts permaneça 100% compatível com Node/Playwright.
 */
import logoMono from "@/assets/marca/logo-principal-mono.png";
import logoNegativo from "@/assets/marca/logo-principal-negativa.png";
import logoPrincipal from "@/assets/marca/logo-principal-colorida.png";
import marcaDagua from "@/assets/marca/marca-dagua-01.png";
import pattern from "@/assets/marca/pattern-01.png";
import submarca from "@/assets/marca/submarca.png";
import { marca } from "./site";

export const ativosMarca = {
  logoPrincipal,
  logoNegativo,
  logoMono,
  submarca,
  pattern,
  marcaDagua,
  altTexto: marca.altTexto,
} as const;
