# 014, Classes e Objetos, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/014-classes-e-objetos`, criada a partir da `main` depois do merge da spec 012.

## Fase 1, `feat/kit-trilha-poo`, trilha nova e conferências
- [x] 1.1 `TrackId` com `programacao-orientada-a-objetos`, trilha em `tracks` (ainda sem aula publicada no catálogo até a fase 3) e textos da trilha nos três dicionários
- [x] 1.2 `nextLesson()` atravessando trilhas (`{ track, lesson }`), convite e número no player e no presenter, com testes
- [x] 1.3 `check:java` e `decks/java-source.ts` com declarações de tipo antes do `// no main` no nível do arquivo, com teste
- [x] 1.4 Conferência de endereços no teste de deck (`points` aponta para objeto da etapa; endereços sem repetição), com teste

## Fase 2, `feat/kit-objeto`, ilustração da aula
- [x] 2.1 Componente `kit-object` (planta, objeto, compartimentos, botões, endereço, `prefers-reduced-motion`, rótulo para leitor de tela), com testes
- [x] 2.2 `SceneStep.objects` e `ChestState.points` na `SceneView`, com a escala fixa por slide quando divide a cena com baús, pilha ou gaveteiro
- [x] 2.3 Textos do objeto e da planta em `kit.exercise` nos três dicionários

## Fase 3, `feat/kit-classes-e-objetos`, aula Classes e Objetos
- [x] 3.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e notas da aula 9 citando a aula pelo nome
- [x] 3.2 `code.ts` com os trechos em JS, TS e Java (classes antes do `// no main`) e os 10 slides essenciais
- [x] 3.3 Aprofundamentos, slides exclusivos, curiosidade e exercícios, com o teste do deck
- [x] 3.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node) e os fatos de Simula 67 e Smalltalk

## Encerramento
- [x] Merge das fases na branch `release/014-classes-e-objetos`
- [x] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [x] Subir em `localhost:4200` e homologar no Chrome: catálogo com duas trilhas, sequência Funções → Classes e Objetos pelo convite, a aula nos dois roteiros e nas três sintaxes, planta e objetos, `this` na pilha, slides exclusivos, exercícios

## Decisões tomadas na execução
- **Aulas tipadas por trilha:** `TrackLessons` (trilha → aulas) e `TrackTexts` no dicionário; cada trilha só exige os textos das próprias aulas. `lessonText()` lê o texto da aula sem depender da trilha no tipo. O catálogo esconde trilha sem aula
- **`nextLesson()` devolve `{ track, lesson }`** e `lessonNumber()` monta o `2.1` com a trilha da aula convidada; o player e o apresentador navegam para a trilha certa
- **`check:java`:** com `// no main`, declarações de tipo (do `class X {` na coluna 0 até o `}` na coluna 0) vão para o nível do arquivo, e funções `static` soltas continuam dentro da `Main`. Sem `// no main`, um trecho com `class` continua sendo o arquivo inteiro
- **Nota `int` no Java** (e não `double`), para a saída ser igual à do JS (`8`, e não `8.0`)
- **Sem a seta do baú ao objeto:** o baú (aberto) mostra o endereço `#A1`, o mesmo do canto do objeto; `points` serve para a conferência (o baú guarda o endereço de um objeto da cena)
- **Planta e objeto lado a lado; a pilha em cima e os baús embaixo.** Escala dos objetos: até 1,2 sozinhos; 85% com mais uma ilustração na cena; 60% com duas
- **Slide 4 usa `lines: 4`** para mostrar só a classe; o mesmo trecho, inteiro, é o do slide 5 (sem trecho que não roda)
- **Slide 16 (só Java)** troca o valor `@@` entre `Aluno` (erro `non-static method`) e `a1` (true), e o `check:java` confere as duas execuções
- **Trechos encurtados para caber no palco** (varredura automática das etapas nas três sintaxes): no exercício "Quanto vale?" a classe só tem a nota; nos slides 10, 16 e 21 o `aprovado()` fica numa linha só; o desafio da turma ficou sem o gaveteiro (o código ocupa o palco)
- **Exercícios de classificar com 3 itens por escaninho** (o do livro troca o ISBN pelo peso)
- Verificado: TS só com os erros que os slides mostram (`TS2663` no slide 12, `TS2339` no 13); `check:java` com 16 trechos da aula, 149 de todas as aulas, sem diferença; 280 testes; build (bundle inicial 420,75 kB, +2 kB dos textos novos)
- Homologado no Chrome: catálogo com duas trilhas, convite Funções → Classes e Objetos, planta e objeto, baú com o endereço, `this` na pilha, Essencial com 10 slides, exercício de classificar por clique, varredura sem transbordo em Java e JS
- O que não foi homologado: `prefers-reduced-motion`, palco em 375px e leitor de tela
