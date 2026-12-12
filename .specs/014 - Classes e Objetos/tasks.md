# 014, Classes e Objetos, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/014-classes-e-objetos`, criada a partir da `main` depois do merge da spec 012.

## Fase 1, `feat/kit-trilha-poo`, trilha nova e conferências
- [ ] 1.1 `TrackId` com `programacao-orientada-a-objetos`, trilha em `tracks` (ainda sem aula publicada no catálogo até a fase 3) e textos da trilha nos três dicionários
- [ ] 1.2 `nextLesson()` atravessando trilhas (`{ track, lesson }`), convite e número no player e no presenter, com testes
- [ ] 1.3 `check:java` e `decks/java-source.ts` com declarações de tipo antes do `// no main` no nível do arquivo, com teste
- [ ] 1.4 Conferência de endereços no teste de deck (`points` aponta para objeto da etapa; endereços sem repetição), com teste

## Fase 2, `feat/kit-objeto`, ilustração da aula
- [ ] 2.1 Componente `kit-object` (planta, objeto, compartimentos, botões, endereço, `prefers-reduced-motion`, rótulo para leitor de tela), com testes
- [ ] 2.2 `SceneStep.objects` e `ChestState.points` na `SceneView`, com a escala fixa por slide quando divide a cena com baús, pilha ou gaveteiro
- [ ] 2.3 Textos do objeto e da planta em `kit.exercise` nos três dicionários

## Fase 3, `feat/kit-classes-e-objetos`, aula Classes e Objetos
- [ ] 3.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e notas da aula 9 citando a aula pelo nome
- [ ] 3.2 `code.ts` com os trechos em JS, TS e Java (classes antes do `// no main`) e os 10 slides essenciais
- [ ] 3.3 Aprofundamentos, slides exclusivos, curiosidade e exercícios, com o teste do deck
- [ ] 3.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node) e os fatos de Simula 67 e Smalltalk

## Encerramento
- [ ] Merge das fases na branch `release/014-classes-e-objetos`
- [ ] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [ ] Subir em `localhost:4200` e homologar no Chrome: catálogo com duas trilhas, sequência Funções → Classes e Objetos pelo convite, a aula nos dois roteiros e nas três sintaxes, planta e objetos, `this` na pilha, slides exclusivos, exercícios
