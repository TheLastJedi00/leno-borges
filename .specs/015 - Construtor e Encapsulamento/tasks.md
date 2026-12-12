# 015, Construtor e Encapsulamento, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/015-construtor-e-encapsulamento`, criada a partir da `main` depois do merge da spec 014.

## Fase 1, `feat/kit-cadeado`, ilustração e conferências
- [ ] 1.1 `ObjectField.locked` no `kit-object` (fechado, aberto por dentro, erro de fora, `prefers-reduced-motion`, rótulo para leitor de tela), com testes
- [ ] 1.2 `BranchSlide.objects` no exercício "escolha o valor", com teste
- [ ] 1.3 Conferência do cadeado no teste de deck (compartimento trancado só muda com a sala de um método do objeto na pilha), com teste
- [ ] 1.4 Textos do cadeado em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-construtor-e-encapsulamento`, aula Construtor e Encapsulamento
- [ ] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 1 citando a aula pelo nome
- [ ] 2.2 `code.ts` com os trechos em JS, TS e Java e os 10 slides essenciais
- [ ] 2.3 Aprofundamentos, slides exclusivos (Java, JS/TS, TS), curiosidade e exercícios, com o teste do deck
- [ ] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node, JS gerado do slide 14) e os fatos da Mars Climate Orbiter

## Encerramento
- [ ] Merge das fases na branch `release/015-construtor-e-encapsulamento`
- [ ] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [ ] Subir em `localhost:4200` e homologar no Chrome: sequência aula 1 → aula 2, a aula nos dois roteiros e nas três sintaxes, construtor na pilha, cadeado, slides exclusivos, exercícios
