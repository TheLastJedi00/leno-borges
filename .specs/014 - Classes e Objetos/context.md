# 014 - Classes e Objetos: aula 1 da trilha POO

## Objetivo

Abrir uma trilha nova no kit, **Programação Orientada a Objetos**, com a primeira aula:

- **Aula 1: Classes e Objetos.** Juntar dados que andam juntos num objeto, descrever esse objeto com uma classe (o molde), criar objetos com `new`, ler e escrever atributos com o ponto e chamar métodos. O pilar da **abstração** aparece como a ideia por trás da classe: do mundo real, o sistema guarda só o que importa.

A aula responde ao incômodo que a trilha de Lógica deixa: guardar vários alunos exige `nome1`, `nota1`, `nome2`, `nota2`... ou listas paralelas (`nomes`, `notas`) que se desalinham quando uma muda e a outra não.

O formato é o mesmo das aulas anteriores (specs 006 a 012): player, roteiros `Essencial` / `Completo`, sintaxes JS, TS e Java, notas em tópicos e exercícios interativos. O convite de próxima aula passa a atravessar trilhas: Funções (última de Lógica) → Classes e Objetos.

## Princípios da trilha POO (valem para as specs 014 a 017)

- **Um pilar por aula, cada um chegando com a dor que resolve.** Aula 1 abstração (dados espalhados), aula 2 encapsulamento (qualquer um muda o saldo), aula 3 herança (classes repetindo atributos), aula 4 polimorfismo (um `if` por tipo). O nome "quatro pilares" só aparece no convite do fim de cada aula e no resumo da aula 4. Sem aula de revisão.
- **A metáfora continua sendo o baú.** A classe é a **planta** de um baú com vários compartimentos etiquetados (os atributos) e botões na frente (os métodos). O `new` constrói um baú a partir da planta. A variável guarda o **endereço** do baú, como na aula 1 de Lógica.
- **Exemplos genéricos do dia a dia:** aluno e nota, conta bancária, pessoa, formas geométricas, pagamentos.
- **Mesmos exemplos nas três sintaxes.** Onde a linguagem não tem o recurso (interface em JS, `protected` em JS, sobrecarga em JS/TS), o slide é exclusivo das que têm ou mostra o jeito da linguagem que não tem.

### Classes no Java dos slides

A convenção `// no main` da spec 012 continua: o que vem antes do comentário é declarado fora do `main`, o que vem depois roda dentro dele. Nesta trilha o que vem antes são **classes**:

```java
class Aluno {
    String nome = "";
    double nota = 0;
}
// no main
Aluno a1 = new Aluno();
a1.nome = "Ana";
System.out.println(a1.nome);
```

- O `check:java` passa a pôr no **nível do arquivo** (fora da `class Aula`) toda declaração de tipo antes do `// no main` (`class`, `abstract class`, `interface`, `final class`). Métodos soltos (`static`) continuam indo para dentro da `class Aula`, como na aula 9. Classes aninhadas na `Aula` não serviriam: uma classe interna não estática não pode ser criada a partir do `main` estático.
- Várias classes não públicas no mesmo arquivo compilam. Nas notas: em projeto de verdade, cada classe pública fica no próprio arquivo (`Aluno.java`).

### Valor inicial dos atributos

Na aula 1 os atributos começam com valor explícito nas três sintaxes (`nome = ''`, `nota = 0`), para o objeto nunca aparecer com `undefined`/`null` antes do construtor (aula 2) e para o TS `--strict` aceitar sem `!`. Nas notas: sem valor inicial, JS deixa `undefined`, TS exige inicializar (`TS2564`) e Java usa o padrão (`null`, `0.0`).

## Dependência

Parte da `main` depois do merge da spec 012. Usa os slides `scene`, `predict`, `sort`, `cards`, os baús (`kit-chest`, inclusive `address`), o gaveteiro (`kit-list`), a pilha (`kit-stack`), o `noRun`, o `npm run check:java` com `// no main` e o `nextLesson()`.

## Escopo

### Dentro
- Trilha nova `programacao-orientada-a-objetos` no catálogo e nos três dicionários.
- `nextLesson()` atravessando trilhas: a última aula de uma trilha convida para a primeira da trilha seguinte. O número mostrado no convite (`2.1`) usa a trilha da aula convidada.
- Nova ilustração: **objeto** (`kit-object`), com a planta (classe) e os baús construídos (objetos).
- `check:java` com classes no nível do arquivo.
- Aula **Classes e Objetos** completa.
- Aula 9 de Lógica (Funções): resumo e notas que falam de "objetos" e do `static` passam a citar a aula pelo nome.

### Fora
- Construtor, `private`, getters e setters (aula 2, spec 015).
- Herança, `extends`, `toString` (aula 3, spec 016).
- Polimorfismo, classes abstratas e interfaces (aula 4, spec 017).
- Atributos e métodos `static` além do slide que explica o `static` do `main`: só nas notas.
- Tradução do conteúdo das aulas (segue só em PT).

## Metáfora

| Ilustração | Como funciona |
|---|---|
| **Planta** (`kit-object`, `blueprint`) | Contorno tracejado de um baú com o nome da classe no topo, os compartimentos etiquetados vazios (atributos com o tipo por sintaxe) e os botões desenhados na frente (métodos). Não guarda valor: é o molde. |
| **Objeto** (`kit-object`) | Baú sólido construído da planta: o nome da classe pequeno no topo, cada compartimento com etiqueta e valor, os botões que acendem quando o método é chamado, e o endereço (`#A1`) na base, como o `address` do `kit-chest`. |
| **Baús** (`kit-chest`) | A variável (`a1`) é um baú que guarda o endereço do objeto, não o objeto. Uma seta curta liga o endereço ao objeto. |
| **Pilha** (`kit-stack`) | Ao chamar um método, abre a sala do método com o baú `this` apontando para o endereço do objeto. |
| **Gaveteiro** (`kit-list`) | Lista de objetos no desafio: cada gaveta guarda um endereço. |

## Aula 1: Classes e Objetos (roteiro)

Slug: `classes-e-objetos`. Exemplos: aluno com nome e nota, livro na biblioteca, conta e carro nos exercícios.

- **Essencial (E):** 10 slides, cerca de 10 min.
- **Completo (E + A):** 22 slides no deck; cada sintaxe vê **21** (slide 16 só Java, slide 17 só JS/TS).
- Os números são a ordem no roteiro Completo com todos os slides.

| # | Roteiro | Slide | Tipo | O que mostra |
|---|---|---|---|---|
| 1 | E | Capa: "Programação Orientada a Objetos · Classes e Objetos" | cover | |
| 2 | E | O problema: dados espalhados | scene + gaveteiro | `nome1`, `nota1`, `nome2`, `nota2` e depois as listas paralelas `nomes` e `notas` (aula 7). Remover um nome e esquecer a nota: a Bia fica com a nota do Caio |
| 3 | E | Abstração: o que o sistema guarda | cards | Uma aluna de verdade tem altura, cor favorita, time, nome, nota, matrícula. O sistema de notas fica com nome e nota. Abstrair é escolher |
| 4 | E | A classe é a planta | scene + objeto | `class Aluno` com `nome` e `nota` (TS `nome: string = ''`, Java `String nome = ""`). A planta aparece: compartimentos vazios, nenhum aluno existe ainda. Legenda do Java explica a convenção `// no main` com classes |
| 5 | E | `new`: construir o objeto | scene + objeto + baú | `const a1 = new Aluno();` (Java `Aluno a1 = new Aluno();`): o baú sai da planta com o endereço `#A1`; o baú `a1` guarda `#A1` |
| 6 | E | Atributos: o ponto abre o compartimento | scene + objeto | `a1.nome = "Ana"; a1.nota = 8;` e `log(a1.nome)`: o compartimento acende, recebe o valor, a saída mostra `Ana` |
| 7 | E | Dois objetos, cada um com o seu | scene + objeto | `a2 = new Aluno()` com `Bia` e `6`; mudar `a2.nota` não muda `a1.nota`. Dois baús construídos da mesma planta |
| 8 | A | Exercício: quanto vale? | predict | `a1.nota = 8; a2.nota = a1.nota; a1.nota = 10; log(a2.nota)`: 8 (o valor foi copiado, não o objeto) |
| 9 | E | Métodos: o que o objeto sabe fazer | scene + objeto + pilha | `aprovado()` com `return this.nota >= 7;` (TS `: boolean`, Java `boolean aprovado()`, **sem `static`**). `a1.aprovado()` aperta o botão do baú `a1`; a sala abre com `this → #A1` |
| 10 | A | `this`: de qual objeto estamos falando | scene + objeto + pilha | O mesmo `aprovado()` chamado em `a1` (true) e em `a2` (false): a sala abre com `this → #A1` e depois `this → #A2` |
| 11 | A | Método que muda o objeto | scene + objeto | `receberBonus(pontos)` com `this.nota = this.nota + pontos;` (aula 2 de Lógica): o compartimento muda dentro do método |
| 12 | A | Esquecer o `this` | scene | `return nota >= 7;` dentro do método. JS `ReferenceError: nota is not defined`; TS `TS2663` (sugere `this.nota`); Java **funciona**: o `this` fica implícito. Nas notas: por isso em Java o `this` aparece menos |
| 13 | A | Atributo que não existe | scene + objeto | `a1.idade = 20;`: JS cria o compartimento sem avisar (o baú ganha um compartimento que a planta não tem); TS `TS2339`; Java `cannot find symbol` |
| 14 | A | A variável guarda o endereço | scene + objeto + baú | `const a3 = a1; a3.nota = 10; log(a1.nota)`: 10. Os baús `a1` e `a3` guardam o mesmo `#A1`; só existe um objeto. Liga com o `const` da aula 1 de Lógica: o endereço não muda, o conteúdo do objeto pode mudar |
| 15 | A | Mesmos dados, objetos diferentes | scene + objeto | Dois `new Aluno()` com `Ana` e `8`: `a1 === a2` (Java `a1 == a2`) dá `false`; endereços diferentes. A comparação de conteúdo fica para as notas (`equals` no Java) |
| 16 | A | Adeus `static` (só Java) | scene | A dívida da aula 9: `static` é da classe, sem `static` é do objeto. Chamar `aprovado()` direto no `main`, sem objeto: `non-static method aprovado() cannot be referenced from a static context`. Com `a1.aprovado()` funciona. O `main` continua `static` porque a JVM chama sem criar objeto |
| 17 | A | Objeto sem classe (só JS/TS) | scene + objeto | `const ana = { nome: 'Ana', nota: 8 };` funciona para um objeto. Para dez alunos com o mesmo método, a classe é o molde. TS: o tipo do literal é inferido (`{ nome: string; nota: number }`) |
| 18 | A | Exercício: atributo ou método? | sort | Conta bancária e carro: `saldo`, `titular`, `depositar`, `cor`, `velocidade`, `acelerar`. Escaninhos "guarda (atributo)" e "faz (método)" |
| 19 | A | Exercício: abstraia o livro | sort | Sistema de empréstimo da biblioteca: título, autor, disponível, ISBN, cheiro do papel, cor da capa. Escaninhos "o sistema guarda" e "o sistema ignora" (notas: a cor da capa pode importar numa loja; depende do sistema) |
| 20 | A | Curiosidade: de onde vêm os objetos | cards | Simula 67 (Ole-Johan Dahl e Kristen Nygaard, Centro Norueguês de Computação) trouxe classes e objetos para simular filas e navios; Alan Kay cunhou "programação orientada a objetos" com o Smalltalk, nos anos 1970 |
| 21 | E | Desafio: a turma inteira | scene + gaveteiro | Lista de `Aluno` (TS `Aluno[]`, Java `List<Aluno>`) e o laço da aula 8 contando quantos `aprovado()`. Cada gaveta guarda um endereço. A turma escreve a classe `Produto` com `nome`, `preco` e `comDesconto(pct)` |
| 22 | E | Resumo | cards | Abstrair é escolher o que guardar; a classe é a planta, o objeto é o baú construído com `new`; atributos guardam, métodos fazem; a variável guarda o endereço. Convite: "abstração foi o primeiro de quatro pilares" |

### Diferenças por sintaxe

| Conceito | JavaScript | TypeScript | Java |
|---|---|---|---|
| Declarar atributo | `nome = '';` | `nome: string = '';` | `String nome = "";` |
| Atributo sem valor inicial | `undefined` | `TS2564` no `--strict` | Valor padrão (`null`, `0.0`) |
| Método | `aprovado() {` | `aprovado(): boolean {` | `boolean aprovado() {` |
| `this` esquecido no método | `ReferenceError` | `TS2663` | Funciona (implícito) |
| Atributo que a classe não tem | Cria sem avisar | `TS2339` | `cannot find symbol` |
| Comparar objetos | `===` compara endereço | `===` compara endereço | `==` compara endereço |
| Objeto sem classe | Objeto literal | Objeto literal com tipo inferido | Não existe (nas notas: `record`) |
| `static` | Só nas notas | Só nas notas | Slide 16 |

## Componentes e tipos novos

| Item | Onde | Descrição |
|---|---|---|
| `kit-object` | `ui/object/` | Planta ou objeto em SVG ou HTML nas cores do tema. Entradas: nome da classe, compartimentos (`name`, `value`, `type` por sintaxe, `focus`), botões (`name`, `active`), endereço, `blueprint` (tracejado, sem valores) e `error`/`dim`. Compartimento novo entra com animação curta; botão `active` acende. `prefers-reduced-motion`: troca de estado sem animar. Rótulo para leitor de tela ("objeto Aluno em #A1: nome Ana, nota 8"). Os campos `locked`, `inherited`, `overridden`, `parent` e `contracts` entram nas specs 015 a 017. |
| `SceneStep.objects` | `kit.data.ts` | `BySyntax<ObjectState[]> \| null`: `{ id, className, address?, blueprint?, fields: ObjectField[], methods?: ObjectMethod[], focus?, error?, dim? }`. `null` tira os objetos da cena. |
| `ChestState.points` | `kit.data.ts` | Id do objeto para onde o endereço do baú aponta: desenha a seta curta do baú até o objeto. |
| `StackVar` com `this` | `kit.data.ts` | Sem tipo novo: o baú `this` da sala do método guarda o endereço (`#A1`). |
| `nextLesson()` entre trilhas | `kit.data.ts`, `player`, `presenter` | Devolve `{ track, lesson }`; depois da última aula de uma trilha, a primeira da trilha seguinte. O título e o número do convite usam a trilha da aula convidada. |
| `check:java` com classes | `scripts/check-java.cjs`, `decks/java-source.ts` | Declarações de tipo antes do `// no main` vão para o nível do arquivo; métodos `static` soltos continuam dentro da `class Aula`. |

- O tipo novo entra no `SceneStep` e na escala fixa por slide da `SceneView` (como `loopZoom` e a pilha).
- O teste de cada deck confere que todo `points` de um baú aponta para um objeto que existe na etapa, e que dois objetos na mesma etapa não repetem endereço.
- Textos de interface novos (rótulo do objeto e da planta para leitor de tela) vão para `kit.exercise` nos três dicionários.

## Ajustes em outras aulas e conferências

- Aula 9 (Funções): o resumo e as notas que citam "objetos" e o porquê do `static` passam a citar a aula Classes e Objetos pelo nome; o convite do fim da aula 9 leva a ela.
- Teste do `nextLesson()` (`kit-route-reuse.spec.ts`): cobre a passagem de trilha e a última aula da última trilha (sem convite).

## Catálogo e textos

| Item | PT | EN | FR-CA |
|---|---|---|---|
| Trilha | Programação Orientada a Objetos | Object-Oriented Programming | Programmation orientée objet |
| Descrição da trilha | Organizar o código em objetos: os quatro pilares, um por aula. | Organizing code into objects: the four pillars, one per lesson. | Organiser le code en objets : les quatre piliers, un par cours. |
| Aula 1 | Classes e Objetos | Classes and Objects | Classes et objets |
| Duração | 10 min a 3 h | | |

- Resumos curtos nos três idiomas; regras de copy do projeto valem (sem travessão, FR com uso canadense e espaço antes de `:`).
- `TrackId` e `LessonId` ganham os slugs novos; a trilha nova entra em `tracks` depois de Lógica.
- `sitemap.xml`: `/kit/programacao-orientada-a-objetos/classes-e-objetos/1`.

## Fatos a conferir na execução

Cada saída e mensagem de erro mostrada nos slides deve ser conferida rodando o código nas três linguagens (Node, `tsc --strict` e JDK 17), em especial:
- JS/TS: `ReferenceError: nota is not defined`, o texto do `TS2663`, `TS2339` para `idade`, `TS2564` (notas), `a1 === a2` com dados iguais, o tipo inferido do objeto literal.
- Java: `cannot find symbol` para `idade`, o `this` implícito funcionando, a mensagem exata do `non-static method ... cannot be referenced from a static context` no JDK 17, várias classes no mesmo arquivo compilando com o `check:java`.
- Simula 67 e Smalltalk: autores, instituição, ano e o crédito do termo a Alan Kay; citar a fonte nas notas.

## Testes

- Unitários: `kit-object` (planta tracejada sem valores, objeto com valores e endereço, botão aceso, compartimento novo, rótulo para leitor de tela), `objects` e `points` na `SceneView`, `nextLesson()` entre trilhas, convite no player e no presenter, `check:java` com classe no nível do arquivo, e o teste de deck da aula (paridade de sintaxes, ids únicos, notas, selos, contagem do catálogo, saídas em JS, respostas dos exercícios, endereços conferidos, sem travessão).
- `npm run check:java -- classes-e-objetos` sem diferenças, e a conferência completa das aulas de Lógica continua sem diferenças.
- Manual no Chrome: catálogo com as duas trilhas, sequência Funções → Classes e Objetos pelo convite, a aula nos dois roteiros e nas três sintaxes, planta e objetos, `this` na pilha, slides exclusivos de Java e de JS/TS, exercícios (clique e teclado).
