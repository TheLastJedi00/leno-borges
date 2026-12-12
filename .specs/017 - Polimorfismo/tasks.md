# 017, Polimorfismo, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/017-polimorfismo`, criada a partir da `main` depois do merge da spec 016.

## Fase 1, `feat/kit-contratos`, ilustração e conferências
- [ ] 1.1 `ObjectState.abstract` e `ObjectMethod.abstract` no `kit-object` (selo, botão só contorno, erro), com testes
- [ ] 1.2 `ObjectState.contracts` no `kit-object` (placas, botão exigido vazio e vermelho, rótulos), com testes
- [ ] 1.3 Gaveta com objeto em miniatura no `kit-list`, com teste
- [ ] 1.4 Conferência dos contratos no teste de deck (métodos exigidos presentes, salvo etapas com `error`), com teste
- [ ] 1.5 Textos de classe abstrata e contrato em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-polimorfismo`, aula Polimorfismo
- [ ] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 3 citando a aula pelo nome
- [ ] 2.2 `code.ts` com os trechos em JS, TS e Java (`abstract class` e `interface` antes do `// no main`) e os 10 slides essenciais
- [ ] 2.3 Aprofundamentos, slides exclusivos (TS/Java e Java), curiosidade e exercícios, com o teste do deck
- [ ] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node), o formato das áreas e os fatos sobre Strachey

## Encerramento
- [ ] Merge das fases na branch `release/017-polimorfismo`
- [ ] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [ ] Subir em `localhost:4200` e homologar no Chrome: sequência aula 3 → aula 4, fim da trilha sem convite, a aula nos dois roteiros e nas três sintaxes, mesmo botão em objetos diferentes, planta abstrata, contratos, slides exclusivos, exercícios
