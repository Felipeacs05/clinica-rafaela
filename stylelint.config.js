/**
 * Configuração do Stylelint.
 * Proíbe cores hexadecimais em qualquer arquivo fora de src/styles/tokens.css
 * para manter a troca de tema centralizada em uma única alavanca.
 */
export default {
  extends: ["stylelint-config-standard"],
  overrides: [
    {
      files: ["**/*.astro"],
      customSyntax: "postcss-html",
    },
    {
      files: ["src/styles/tokens.css"],
      rules: {
        "color-no-hex": null,
      },
    },
  ],
  rules: {
    "color-no-hex": true,
    "custom-property-pattern": "^[a-z][a-z0-9-]*$",
    "selector-class-pattern": "^[a-z][a-z0-9-]*$",
    "no-empty-source": null,
    "media-feature-range-notation": null,
  },
};
