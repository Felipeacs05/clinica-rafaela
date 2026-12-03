# Contribuindo

## Fluxo de Branches

- Modelo _trunk-based_ a partir de `main` (sempre verde).
- Cada entrega ocorre em branch dedicada (`feat/...`, `fix/...`, `docs/...`, `test/...`, `chore/...`).
- Integração via `git merge --no-ff <branch> -m "merge(<escopo>): <resumo>"`.
- Branches não são apagadas após merge para manter o histórico navegável.

## Padrão de Commits

Conventional Commits em português do Brasil (verificado por `commitlint`):

```text
<tipo>(<escopo>): <descrição no imperativo, minúscula, sem ponto final, ≤ 72 caracteres>
```

## Qualidade

- Hooks configurados com Husky (`pre-commit`: `lint-staged`; `commit-msg`: `commitlint`).
- Proibido `--no-verify`, `--force`, `test.skip` ou `@ts-ignore` sem justificativa.
- Antes de integrar em `main`, rodar `npm run check`.
