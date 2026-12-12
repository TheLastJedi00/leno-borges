# 015, Construtor e Encapsulamento, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/015-construtor-e-encapsulamento`, criada a partir da `main` depois do merge da spec 014.

## Fase 1, `feat/kit-cadeado`, ilustração e conferências
- [x] 1.1 `ObjectField.locked` no `kit-object` (fechado, aberto por dentro, erro de fora, `prefers-reduced-motion`, rótulo para leitor de tela), com testes
- [x] 1.2 `BranchSlide.objects` no exercício "escolha o valor", com teste
- [x] 1.3 Conferência do cadeado no teste de deck (compartimento trancado só muda com a sala de um método do objeto na pilha), com teste
- [x] 1.4 Textos do cadeado em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-construtor-e-encapsulamento`, aula Construtor e Encapsulamento
- [x] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 1 citando a aula pelo nome
- [x] 2.2 `code.ts` com os trechos em JS, TS e Java e os 10 slides essenciais
- [x] 2.3 Aprofundamentos, slides exclusivos (Java, JS/TS, TS), curiosidade e exercícios, com o teste do deck
- [x] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node, JS gerado do slide 14) e os fatos da Mars Climate Orbiter

## Encerramento
- [x] Merge das fases na branch `release/015-construtor-e-encapsulamento`
- [x] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [x] Subir em `localhost:4200` e homologar no Chrome: sequência aula 1 → aula 2, a aula nos dois roteiros e nas três sintaxes, construtor na pilha, cadeado, slides exclusivos, exercícios

## Decisões tomadas na execução
- **A release saiu da `release/014-classes-e-objetos`**, e não da `main`: a 014 ainda não foi para a `main`, e a aula 2 depende dela (trilha, `kit-object`, `check:java` com classes)
- **Ajudantes de código das aulas de POO num módulo comum** (`decks/oop-code.ts`: `print`, `noMain`, tipos, `field`, `method`, `create`), em vez de uma aula importar o `code.ts` da outra
- **Contagem do Completo no catálogo:** é a da sintaxe que vê mais slides (20, no TS). A conferência do deck passou a exigir isso, e não o mesmo total nas três, porque esta aula tem slides exclusivos que não se equilibram (JS 19, TS 20, Java 19)
- **Cadeado:** `ObjectField.locked` e `open`; o leitor de tela lê "saldo (privado) 100" (`objectPrivate` nos três dicionários). A conferência acusa um compartimento trancado que muda sem a sala de um método do próprio objeto (o `this` do topo) na pilha
- **`BranchSlide.objects` + `fields` por escolha:** o compartimento recebe o valor da escolha, em destaque; a escala é a do valor mais largo, fixa no slide
- **Código de 12 linhas ou mais em 20px** (`codeFontSize`): classe com construtor e o `main` passa de 11 linhas; afeta só trechos desse tamanho
- **Trechos encurtados para caber** (varredura das etapas nas três sintaxes): no slide 6, os dois atributos e as duas linhas do construtor ficam numa linha cada; no exercício "Tente sacar", o `sacar` só tira o valor quando há saldo e imprime o saldo (metas 100, 0 e 70, e não mais "Saldo insuficiente"); métodos de uma linha no exercício de prever e no desafio
- **Nota e saldo `int` no Java**, como na aula 1
- **Slide 13 no JS:** sem `set`, a escrita é ignorada fora do modo estrito (saída `100`); a nota do slide avisa que no modo estrito dá `TypeError`
- Verificado: Node (`undefined undefined`, `Ana undefined`, `SyntaxError: Private field '#saldo' must be declared in an enclosing class`, getter sem setter), `tsc --strict` (TS2564, TS2554, TS2341, TS2540, só nos slides que os mostram), JDK 17 (`constructor Aluno in class Aluno cannot be applied to given types;`, `saldo has private access in Conta`, `cannot assign a value to final variable matricula`), JS gerado do slide 14 (`-500`); `check:java` com 17 trechos da aula sem diferença
- Mars Climate Orbiter: perdida em 23/09/1999; software de solo da Lockheed Martin em libra-força·segundo, navegação do JPL esperando newton·segundo; relatório do Mishap Investigation Board de novembro de 1999 (fatos conhecidos, citados nas notas sem link)
- Homologado no Chrome: convite aula 1 → aula 2, Essencial com 10 slides, varredura sem transbordo em Java (19), JS (19) e TS (20), cadeado fechado e com erro, método abrindo o cadeado com a sala na pilha, exercício "Tente sacar" com o objeto mudando
- O que não foi homologado: `prefers-reduced-motion`, palco em 375px e leitor de tela
