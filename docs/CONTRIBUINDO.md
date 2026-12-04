# Contribuindo

Guia de padrões de Git, código, estilo e validação para pessoas e agentes de IA que contribuírem neste repositório.

---

## 1. Fluxo de Branches e Merge

- Modelo _trunk-based_ a partir de `main` (mantida sempre verde).
- Cada entrega ou correção nasce em uma branch dedicada a partir de `main`:
  - `feat/<escopo>` — nova página, seção ou recurso
  - `fix/<escopo>` — correção de bug ou regressão
  - `docs/<escopo>` — documentação
  - `test/<escopo>` — testes ou auditorias
  - `chore/<escopo>` — configuração, build, deploy, manutenção
- Mantenha a working tree limpa antes de trocar de branch.
- Integre via `git merge --no-ff <branch> -m "chore(<escopo>): integra <resumo>"`.
- **Nunca** apague branches integradas nem use `git push --force` ou `git commit --no-verify`.

---

## 2. Padrão de Commits (Conventional Commits em pt-BR)

Validado automaticamente pelo Husky (`commit-msg`) via `commitlint.config.js`:

```text
<tipo>(<escopo>): <descrição no imperativo, minúscula, sem ponto final, ≤ 72 caracteres>
```

- **Tipos permitidos**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Escopos permitidos**: `fundacao`, `tokens`, `config`, `conteudo`, `ui`, `layout`, `home`, `sobre`, `atendimento`, `blog`, `artigo`, `contato`, `agendamento`, `confirmacao`, `seo`, `a11y`, `testes`, `deploy`, `docs`, `arquitetura`.
- **Exemplos válidos**:
  - `feat(sobre): implementa pagina sobre e video sob demanda`
  - `fix(layout): corrige escopo css de container e cabecalho mobile`
  - `docs(arquitetura): consolida arquitetura, receitas de edicao e midias`

---

## 3. Convenções de Código e Idioma

- **Português do Brasil** em todo o projeto: identificadores de código (sem acentos, ex.: `construirUrlWhatsApp`, `conteudoGlobal`), comentários, mensagens de commit, testes e documentação.
- **Textos exibidos ao usuário**: sempre com acentuação correta em pt-BR e fiéis a `design-reference/ESPECIFICACAO-FIGMA.md`.
- **Três alavancas**: nunca coloque cores hexadecimais, textos de negócio ou caminhos de imagem diretamente em componentes `.astro`.
- **TypeScript estrito**: proibido `any` sem comentário justificativo e proibido `@ts-ignore` sem justificativa.

---

## 4. Regras de Ética (CFP) e Privacidade (LGPD)

- Não adicione depoimentos de pacientes, avaliações estreladas, selos artificiais, comparativos, preços promocionais ou promessas de cura/resultado.
- Não adicione fontes externas, CDNs de terceiros, analytics ou iframes que carreguem antes de clique explícito do visitante.
- Em modo demonstração (`modo.demonstracao = true`), nenhum dado digitado no formulário pode sair do navegador.

---

## 5. Esteira de Validação Obrigatória

Os hooks do Husky executam automaticamente:

- `pre-commit`: `lint-staged` (ESLint `--max-warnings=0`, Stylelint e Prettier nos arquivos staged).
- `commit-msg`: `commitlint`.

Antes de integrar qualquer branch em `main`, execute e verifique 100% de sucesso em:

```bash
npm run check
npm run test:html
```
