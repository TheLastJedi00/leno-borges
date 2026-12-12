# 016, Herança, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/016-heranca`, criada a partir da `main` depois do merge da spec 015.

## Fase 1, `feat/kit-planta-em-camadas`, ilustração e conferências
- [ ] 1.1 `ObjectState.parent`, `inherited` e `overridden` no `kit-object` (faixas, tom apagado, tampa da filha, `active` com `own` / `super` / `both`, rótulos), com testes
- [ ] 1.2 Conferência das faixas no teste de deck (`inherited` aponta para uma classe de `parent`), com teste
- [ ] 1.3 `check:java` aceitando `@` + hexadecimal nos slides com `hashOutput`, com teste
- [ ] 1.4 Textos de herança e sobrescrita em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-heranca`, aula Herança
- [ ] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 2 citando a aula pelo nome
- [ ] 2.2 `code.ts` com os trechos em JS, TS e Java e os 10 slides essenciais
- [ ] 2.3 Aprofundamentos, slide exclusivo de TS/Java, curiosidade e exercícios, com o teste do deck
- [ ] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node) e a citação do *Design Patterns*

## Encerramento
- [ ] Merge das fases na branch `release/016-heranca`
- [ ] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [ ] Subir em `localhost:4200` e homologar no Chrome: sequência aula 2 → aula 3, a aula nos dois roteiros e nas três sintaxes, planta em camadas, `super` na pilha, sobrescrita, exercícios
