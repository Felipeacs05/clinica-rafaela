/**
 * Configuração do commitlint seguindo Conventional Commits em português do Brasil.
 * Tipos e escopos definidos na seção 8.3 da arquitetura do projeto.
 */
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "type-enum": [
      2,
      "always",
      ["feat", "fix", "refactor", "style", "perf", "docs", "test", "build", "ci", "chore", "merge"],
    ],
    "scope-enum": [
      2,
      "always",
      [
        "fundacao",
        "tokens",
        "config",
        "conteudo",
        "ui",
        "layout",
        "home",
        "sobre",
        "atendimento",
        "blog",
        "artigo",
        "contato",
        "agendamento",
        "confirmacao",
        "seo",
        "a11y",
        "testes",
        "deploy",
        "docs",
        "arquitetura",
      ],
    ],
    "scope-empty": [2, "never"],
    "subject-case": [2, "never", ["start-case", "pascal-case", "upper-case"]],
    "subject-full-stop": [2, "never", "."],
    "header-max-length": [2, "always", 72],
    "body-max-line-length": [2, "always", 100],
  },
};
