# 015 - Construtor e Encapsulamento: aula 2 da trilha POO

## Objetivo

Publicar a aula 2 da trilha **Programação Orientada a Objetos**:

- **Aula 2: Construtor e Encapsulamento.** Criar o objeto já pronto numa linha (construtor), proteger os dados com `private` (o cadeado) e deixar o objeto decidir o que entra e o que sai pelos métodos (getters, setters com regra). É o pilar do **encapsulamento**.

A aula responde a dois incômodos da aula 1: criar um objeto e preencher cada atributo linha por linha (e esquecer um), e qualquer parte do código poder escrever `conta.saldo = -500`.

Formato, princípios da trilha, metáfora e convenção `// no main` com classes: os mesmos da spec 014.

## Dependência

Parte da `main` depois do merge da spec 014. Usa `kit-object`, `SceneStep.objects`, `ChestState.points`, os baús (`locked` já existe no `kit-chest`), a pilha, os slides `scene`, `predict`, `sort`, `branch` e `cards`, e o `check:java` com classes.

## Escopo

### Dentro
- Aula **Construtor e Encapsulamento** completa.
- `kit-object` com compartimento trancado (`locked`) e a tentativa de abrir de fora (`error` no compartimento).
- Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 1 citando esta aula pelo nome.

### Fora
- `protected` (aula 3, junto com herança).
- Atributos `static` e constantes de classe: só nas notas.
- `record` do Java e `Object.freeze` do JS: só nas notas do slide de `readonly` / `final`.
- Tradução do conteúdo das aulas (segue só em PT).

## Metáfora

| Ilustração | Como funciona |
|---|---|
| **Construtor** (`kit-object` + pilha) | O `new` abre a sala do construtor; os parâmetros chegam nos baús da sala e cada `this.x = x` leva o valor do baú para o compartimento do objeto. A sala fecha e o objeto sai pronto. |
| **Cadeado** (`kit-object`, `locked`) | Compartimento `private` com cadeado. De fora, o ponto bate no cadeado (compartimento em vermelho, erro na saída). De dentro (um método do objeto), o cadeado abre. |
| **Botões como porta** (`kit-object`) | `depositar`, `sacar`, `getSaldo` são o único caminho até o compartimento trancado; a regra do método decide se o valor entra. |

## Aula 2: Construtor e Encapsulamento (roteiro)

Slug: `construtor-e-encapsulamento`. Exemplos: aluno com nome e nota (construtor), conta bancária com titular e saldo (encapsulamento).

- **Essencial (E):** 10 slides, cerca de 10 min.
- **Completo (E + A):** 21 slides no deck; JS vê **19** (sem os slides 7 e 14), TS vê **20** (sem o 7), Java vê **19** (sem o 13 e o 14).
- Os números são a ordem no roteiro Completo com todos os slides.

| # | Roteiro | Slide | Tipo | O que mostra |
|---|---|---|---|---|
| 1 | E | Capa: "Programação Orientada a Objetos · Construtor e Encapsulamento" | cover | |
| 2 | E | O problema: montar o objeto peça por peça | scene + objeto | Três linhas por aluno (`new`, `nome`, `nota`); no terceiro aluno a linha da nota foi esquecida e ele fica com 0 sem ninguém perceber |
| 3 | E | Construtor: o objeto já nasce pronto | scene + objeto + pilha | `constructor(nome, nota)` (TS com tipos, Java `Aluno(String nome, double nota)`, sem tipo de retorno). `new Aluno("Ana", 8)` abre a sala do construtor, os valores passam para os compartimentos, a sala fecha |
| 4 | E | `this.nome = nome`: dois `nome` | scene + objeto + pilha | O `nome` da esquerda é o compartimento do objeto; o da direita, o baú do parâmetro na sala do construtor. Setas de um para o outro |
| 5 | A | Esquecer o `this` no construtor | scene + objeto | `nome = nome;`: JS e Java compilam e rodam, e o atributo fica vazio (`''`/`undefined`, `""`/`null` conforme o valor inicial); TS acusa só se o atributo não tiver valor inicial (`TS2564`). O parâmetro foi copiado para ele mesmo |
| 6 | A | Faltou argumento | scene | `new Aluno("Ana")`: JS roda com `nota` `undefined`; TS `TS2554` (`Expected 2 arguments, but got 1`); Java `constructor Aluno in class Aluno cannot be applied to given types` |
| 7 | A | Mais de um construtor (só Java) | scene | Sobrecarga (aula 9): `Aluno(String nome)` com nota 0 e `Aluno(String nome, double nota)`; `this(nome, 0)` chama o outro. Nas notas: em JS/TS, valor padrão no parâmetro (`nota = 0`) |
| 8 | E | O problema: qualquer um mexe no saldo | scene + objeto | `class Conta` com `titular` e `saldo`; uma linha qualquer do programa faz `conta.saldo = -500;` e o banco aceita |
| 9 | E | `private`: o cadeado | scene + objeto | Java `private double saldo;` → `saldo has private access in Conta`; TS `private saldo` → `TS2341`; JS `#saldo` → `SyntaxError: Private field '#saldo' must be declared in an enclosing class` (o arquivo nem roda). O compartimento ganha cadeado |
| 10 | E | Os métodos são a porta | scene + objeto + pilha | `depositar(valor)` com `if (valor <= 0) return;` (aula 5) e `this.saldo += valor;`: de dentro do objeto o cadeado abre. `depositar(-50)` não muda nada |
| 11 | E | Getter: ler sem poder mudar | scene + objeto | `getSaldo()` devolve o saldo; de fora dá para ler, não para escrever. Mesmo nome nas três sintaxes |
| 12 | A | Setter com regra | scene + objeto | `setNota(n)` no `Aluno` recusa valores fora de 0 a 10 (aula 4: `n >= 0 && n <= 10`) |
| 13 | A | `get` e `set` do JS/TS (só JS/TS) | scene + objeto | `get saldo()` lido como atributo (`conta.saldo`, sem parênteses) e sem `set`: escrever não muda nada em JS (no modo estrito, `TypeError`) e é `TS2540` no TS. Nas notas: é o formato que o Angular e muitas bibliotecas usam |
| 14 | A | `private` do TS some no JS (só TS) | scene | O `tsc` acusa `TS2341`, mas o JS gerado não tem cadeado: `(conta as any).saldo = -500` roda. O `#saldo` tranca de verdade. Nas notas: quando usar cada um |
| 15 | A | Atributo que nunca muda | scene + objeto | `matricula` definida no construtor: TS `readonly` (`TS2540`), Java `final` (`cannot assign a value to final variable matricula`), JS `#matricula` com getter e sem setter |
| 16 | A | Exercício: quanto ficou? | predict | `new Conta("Ana", 100)`, `depositar(50)`, `depositar(-30)`, `sacar(500)`, `log(getSaldo())`: 150 |
| 17 | A | Exercício: público ou privado? | sort | Num `Usuario`: `senha`, `email`, `login()`, `tentativasErradas`, `trocarSenha()`, `getNome()`. Escaninhos "trancado (`private`)" e "aberto (público)" |
| 18 | A | Exercício: tente sacar | branch + objeto | `conta.sacar(@@)` com saldo 100 e `if (valor > this.saldo)`: a turma troca o valor e cumpre os desafios ("faça aparecer Saldo insuficiente", "deixe o saldo em zero") |
| 19 | A | Curiosidade: o valor que entrou sem conferência | cards | Mars Climate Orbiter (1999): um módulo entregava o impulso em libra-força·segundo e o outro esperava newton·segundo; ninguém conferiu na entrada e a sonda se perdeu em Marte. Um setter com regra é a conferência na porta |
| 20 | E | Desafio: a conta completa | scene + objeto | `Conta` com construtor (`titular`, saldo inicial), `saldo` privado, `depositar`, `sacar` sem deixar negativo e `getSaldo`. A turma escreve `Termometro` com `setCelsius` que recusa abaixo de -273,15 |
| 21 | E | Resumo | cards | O construtor entrega o objeto pronto; `this.x = x` leva o parâmetro para o atributo; `private` tranca; os métodos são a porta e têm regra. Convite: "encapsulamento foi o segundo pilar" |

### Diferenças por sintaxe

| Conceito | JavaScript | TypeScript | Java |
|---|---|---|---|
| Construtor | `constructor(nome, nota) {` | `constructor(nome: string, nota: number) {` | `Aluno(String nome, double nota) {` |
| Argumento faltando | `undefined` | `TS2554` | `cannot be applied to given types` |
| Vários construtores | Valor padrão no parâmetro | Valor padrão (sobrecarga de assinatura só nas notas) | Sobrecarga e `this(...)` |
| Privado | `#saldo` (de verdade, em tempo de execução) | `private saldo` (só na compilação) ou `#saldo` | `private double saldo;` |
| Acesso de fora ao privado | `SyntaxError` (o arquivo não roda) | `TS2341` | `has private access` |
| Getter | `getSaldo()` ou `get saldo()` | `getSaldo()` ou `get saldo()` | `getSaldo()` |
| Nunca muda | `#x` + getter sem setter | `readonly` | `final` |

## Componentes e tipos novos

| Item | Onde | Descrição |
|---|---|---|
| `ObjectField.locked` | `kit.data.ts`, `kit-object` | Compartimento com cadeado. Com `error`, o cadeado treme e fica vermelho (acesso de fora). Com `open`, o cadeado aparece aberto (acesso de dentro do método). `prefers-reduced-motion`: sem tremer. |
| `BranchSlide.objects` | `kit.data.ts` | O exercício "escolha o valor" com o objeto: o compartimento `saldo` mostra o resultado de cada valor. |

- O rótulo para leitor de tela do compartimento trancado ("saldo, privado") vai para `kit.exercise` nos três dicionários.
- O teste do deck confere que nenhum compartimento `locked` recebe valor numa etapa em que a pilha não tem a sala de um método do próprio objeto.

## Ajustes em outras aulas e conferências

- Aula 1 de POO: o resumo e o convite do fim citam esta aula pelo nome.
- `check:java`: os slides 5 (`nome = nome` compila e roda) e 9 (erro de acesso) conferem a saída e o erro de verdade.
- Conferência de TS: o slide 14 roda o JS gerado pelo `tsc` (com o erro `TS2341`) no Node e confere a saída.

## Catálogo e textos

| Aula | PT | EN | FR-CA | Duração |
|---|---|---|---|---|
| 2 | Construtor e Encapsulamento | Constructors and Encapsulation | Constructeur et encapsulation | 10 min a 3 h |

- Resumos curtos nos três idiomas; regras de copy do projeto valem.
- `sitemap.xml`: `/kit/programacao-orientada-a-objetos/construtor-e-encapsulamento/1`.

## Fatos a conferir na execução

- JS: `nome = nome` sem `this`, `undefined` no argumento faltando, o texto exato do `SyntaxError` do `#saldo` no Node atual, escrever num `get` sem `set` dentro de uma `class` (o corpo da classe é estrito: conferir se dá `TypeError`).
- TS: `TS2554`, `TS2341`, `TS2540` (getter sem setter e `readonly`), `TS2564`, e o JS gerado com `private` rodando no Node.
- Java: `cannot be applied to given types` (texto do JDK 17), `has private access in Conta`, `cannot assign a value to final variable matricula`, `this(nome, 0)`.
- Mars Climate Orbiter: ano, as unidades envolvidas e quais equipes; citar o relatório da NASA nas notas.

## Testes

- Unitários: `kit-object` com `locked` (fechado, aberto, erro, rótulo), `objects` no exercício `branch`, e o teste de deck da aula (paridade de sintaxes, ids únicos, notas, selos, contagem do catálogo por sintaxe, saídas em JS, cadeado conferido, respostas dos exercícios, sem travessão).
- `npm run check:java -- construtor-e-encapsulamento` sem diferenças, e a conferência completa continua sem diferenças.
- Manual no Chrome: sequência aula 1 → aula 2 pelo convite, a aula nos dois roteiros e nas três sintaxes, construtor na pilha, cadeado batendo de fora e abrindo por dentro, slides exclusivos de Java, JS/TS e TS, exercício "tente sacar".
