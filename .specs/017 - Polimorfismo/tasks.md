# 017, Polimorfismo, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/017-polimorfismo`, criada a partir da `main` depois do merge da spec 016.

## Fase 1, `feat/kit-contratos`, ilustração e conferências
- [x] 1.1 `ObjectState.abstract` e `ObjectMethod.abstract` no `kit-object` (selo, botão só contorno, erro), com testes
- [x] 1.2 `ObjectState.contracts` no `kit-object` (placas, botão exigido vazio e vermelho, rótulos), com testes
- [x] 1.3 Gaveta com objeto em miniatura no `kit-list`, com teste
- [x] 1.4 Conferência dos contratos no teste de deck (métodos exigidos presentes, salvo etapas com `error`), com teste
- [x] 1.5 Textos de classe abstrata e contrato em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-polimorfismo`, aula Polimorfismo
- [x] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 3 citando a aula pelo nome
- [x] 2.2 `code.ts` com os trechos em JS, TS e Java (`abstract class` e `interface` antes do `// no main`) e os 10 slides essenciais
- [x] 2.3 Aprofundamentos, slides exclusivos (TS/Java e Java), curiosidade e exercícios, com o teste do deck
- [x] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node), o formato das áreas e os fatos sobre Strachey

## Encerramento
- [x] Merge das fases na branch `release/017-polimorfismo`
- [x] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [x] Subir em `localhost:4200` e homologar no Chrome: sequência aula 3 → aula 4, fim da trilha sem convite, a aula nos dois roteiros e nas três sintaxes, mesmo botão em objetos diferentes, planta abstrata, contratos, slides exclusivos, exercícios

## Decisões tomadas na execução
- **Contagem:** 19 slides no Completo (JS 16, TS 18, Java 19) e 10 no Essencial. Os slides 10 e 11 são só de TS e Java (no JS não existe `interface`), e o 14 é só de Java (sobrecarga).
- **Áreas com decimais (2.25, 3.14, 3.75):** saem iguais no Node e no Java (`double`). Com números inteiros, o Java imprimiria `4.0` e o JS `4`. O exercício de prever usa `int` e dá 12 nas três sintaxes.
- **`@Override` na mesma linha** do método nesta aula, para os trechos caberem ao lado da ilustração. Nas interfaces do Java, os métodos que cumprem o contrato são `public` e ficam sem `@Override`, para o foco continuar no `implements`.
- **Placas de contrato:** ficam ao lado do objeto, uma por interface (`interface Pagavel`), com os métodos exigidos. Um método que falta fica vermelho e tracejado. O objeto mede o corpo sem as placas, e as placas não encolhem.
- **Gaveteiro com objetos:** cada gaveta mostra a classe e o botão do método. O botão da gaveta que o laço visita acende, e isso mostra "a mesma chamada" sem desenhar os objetos inteiros.
- **Slide 5 (tipo novo):** o código mostra só Quadrado e Triangulo, para caber no palco. A nota do professor explica que o Circulo continua valendo.
- **Exercício "Escolha a forma" (slide 15):** sem objetos desenhados. As escolhas são `new Quadrado()` e `new Circulo()`, e as metas são 3.14 e 2.25.
- **Fim da trilha:** a aula 4 é a última da trilha POO, então não há convite depois dela. O resumo fecha com um card por pilar (2×2).
- **Conferências que mudaram de propósito:**
  - `check:java` agora separa as classes pela contagem de chaves, para aceitar `class Forma {}` numa linha só;
  - o exercício "escolha o valor" troca o `@@` antes de tirar a marcação, para aceitar valores marcados como `{k:new} {t:Circulo}()`;
  - os dois ajustes têm testes.
- **Mensagens reais:**
  - TS2511, TS2515 e TS2420 (a mensagem completa do TS2420 continua com "Property 'pagar' is missing...", que ficou nas notas do professor);
  - Java: "Forma is abstract; cannot be instantiated", "Hexagono is not abstract and does not override abstract method area() in Forma" e "Boleto is not abstract and does not override abstract method pagar(int) in Pagavel";
  - Node: "Error: implemente area()".
- **Títulos:** três títulos das aulas 1 a 3 quebravam em duas linhas no palco e foram encurtados na mesma fase: "O ponto abre o compartimento", "O private do TS some no JS" e "super.metodo(): reaproveitar".
