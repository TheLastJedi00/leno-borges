# 017 - Polimorfismo: aula 4 da trilha POO

## Objetivo

Publicar a aula 4 da trilha **Programação Orientada a Objetos**:

- **Aula 4: Polimorfismo.** A mesma chamada (`forma.area()`) dando respostas diferentes conforme o objeto, uma variável do tipo da mãe guardando qualquer filha, classes abstratas (a mãe que não vira objeto) e interfaces (um contrato que várias classes assinam). É o pilar do **polimorfismo** e fecha a trilha.

A aula responde ao incômodo do `if` por tipo: `if (tipo == "circulo") ... else if (tipo == "retangulo") ...` repetido em cada lugar que precisa da área; cada forma nova obriga a mexer em todos.

Formato, princípios da trilha, metáfora e convenção `// no main` com classes: os mesmos da spec 014.

## Dependência

Parte da `main` depois do merge da spec 016. Usa `kit-object` (com `locked`, `parent`, `inherited`, `overridden`), o gaveteiro, a pilha, os slides `scene`, `predict`, `sort`, `branch` e `cards`, e o `check:java` com classes (inclusive `abstract class` e `interface` no nível do arquivo).

## Escopo

### Dentro
- Aula **Polimorfismo** completa, última da trilha (sem convite de próxima aula).
- `kit-object` com contratos (interfaces) e com a planta abstrata (que não constrói objeto).
- Variável do tipo mãe, `abstract`, `interface` / `implements`, `instanceof`.
- Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 3 citando esta aula pelo nome.

### Fora
- Aula de revisão dos quatro pilares (decidido: não haverá).
- Genéricos (`List<T>`), `default` methods do Java, `sealed`: só nas notas.
- Sobrecarga como "polimorfismo de compilação": só nas notas (a sobrecarga já apareceu nas aulas 9 de Lógica e 2 de POO).
- Tradução do conteúdo das aulas (segue só em PT).

## Metáfora

| Ilustração | Como funciona |
|---|---|
| **Mesmo botão, objetos diferentes** (`kit-object` + gaveteiro) | Um gaveteiro de formas; o laço aperta o botão `area()` de cada objeto e cada um acende a própria tampa (a versão da filha), com o resultado ao lado. |
| **Planta abstrata** (`kit-object`, `abstract`) | Planta com a faixa de cima em branco e o selo "abstrata": o `new` nela bate no selo (erro). Os botões abstratos são só o contorno, sem tampa: a filha precisa pôr a dela. |
| **Contrato** (`kit-object`, `contracts`) | Uma placa presa ao lado do objeto com o nome da interface e os botões que ela exige. Uma classe pode ter várias placas, mas só uma faixa de mãe. Botão exigido e não implementado aparece vazio e vermelho. |

## Aula 4: Polimorfismo (roteiro)

Slug: `polimorfismo`. Exemplos: formas geométricas (círculo, retângulo, triângulo), pagamentos (Pix, cartão, boleto), animais nadadores e voadores.

- **Essencial (E):** 10 slides, cerca de 10 min.
- **Completo (E + A):** 19 slides no deck; JS vê **16** (sem os slides 10, 11 e 14), TS vê **18** (sem o 14), Java vê **19**.
- Os números são a ordem no roteiro Completo com todos os slides.

| # | Roteiro | Slide | Tipo | O que mostra |
|---|---|---|---|---|
| 1 | E | Capa: "Programação Orientada a Objetos · Polimorfismo" | cover | |
| 2 | E | O problema: um `if` para cada tipo | scene | `calcularArea(forma)` com `if (forma.tipo === "circulo") ... else if ("retangulo") ...` (aula 5 de Lógica). Chega o triângulo: mais um `else if` aqui e em todo lugar que pergunta o tipo |
| 3 | E | A mesma chamada, respostas diferentes | scene + objeto + gaveteiro | `Forma` com `area()`, `Circulo` e `Retangulo` sobrescrevem (aula 3). O laço faz `forma.area()` em cada gaveta e cada objeto acende a própria tampa. Sem nenhum `if` |
| 4 | E | A variável do tipo da mãe | scene + objeto + baú | Java `Forma f = new Circulo(2);`, TS `const f: Forma = new Circulo(2);`, JS sem tipo. O baú `f` tem a etiqueta `Forma` e guarda o endereço de um `Circulo`: quem responde é o objeto, não a etiqueta |
| 5 | E | Um tipo novo sem mexer no laço | scene + objeto + gaveteiro | Chega `Triangulo extends Forma` com o próprio `area()`; entra na lista e o laço do slide 3 continua igual |
| 6 | A | Exercício: qual área sai? | predict | Lista com um `Circulo(1)`, um `Retangulo(2, 3)` e um `Quadrado(2)` que herda de `Retangulo`: a soma das áreas (com `Math.PI` arredondado na saída: conferir o formato nas três linguagens) |
| 7 | E | Classe abstrata: a mãe que não vira objeto | scene + objeto | `abstract class Forma` com `abstract area()`. `new Forma()`: TS `TS2511`, Java `Forma is abstract; cannot be instantiated`. JS não tem `abstract`: o slide mostra a convenção (o `area()` da mãe lança `Error("implemente area()")`) e as notas citam `new.target` |
| 8 | A | Esquecer o método abstrato | scene + objeto | `Hexagono extends Forma` sem `area()`: TS `TS2515`, Java `Hexagono is not abstract and does not override abstract method area() in Forma`; JS roda e lança o `Error` da convenção só quando `area()` é chamado |
| 9 | E | Interface: um contrato | scene + objeto | TS/Java `interface Pagavel { pagar(valor) }` e `class Pix implements Pagavel`. JS não tem interface: o slide mostra que qualquer objeto com `pagar()` serve (o "se nada como pato, é pato") |
| 10 | A | Vários contratos (só TS/Java) | scene + objeto | `class Pato implements Nadador, Voador`: duas placas no mesmo objeto. Contraste com a aula 3: uma mãe só, vários contratos |
| 11 | A | Contrato não cumprido (só TS/Java) | scene + objeto | `Boleto implements Pagavel` sem `pagar()`: TS `TS2420`, Java `Boleto is not abstract and does not override abstract method pagar(double) in Pagavel`. O botão exigido fica vazio e vermelho |
| 12 | E | Abstrata ou interface? | cards | Abstrata: "é um", tem código e atributos para as filhas, uma só. Interface: "sabe fazer", só o contrato, várias por classe. Em dúvida, comece pela interface |
| 13 | A | `instanceof`: quando o `if` volta | scene | `if (forma instanceof Circulo)` funciona nas três sintaxes, mas trazer o `if` por tipo de volta desfaz o slide 3. Nas notas: quando é aceitável (fronteiras do sistema, `equals`) |
| 14 | A | Sobrecarga não é sobrescrita (só Java) | scene | `imprimir(Forma f)` e `imprimir(Circulo c)` com `Forma f = new Circulo(1)`: a sobrecarga escolhe pela etiqueta (`Forma`), a sobrescrita pelo objeto. A saída mostra as duas escolhas |
| 15 | A | Exercício: escolha a forma | branch + objeto | `Forma f = @@;` com `new Circulo(1)`, `new Retangulo(2, 3)`, `new Triangulo(4, 3)`: a turma troca o objeto e cumpre os desafios ("faça a área passar de 5", "faça o `Triangulo` responder") |
| 16 | A | Exercício: abstrata ou interface? | sort | `Animal` (com nome e idade), `Imprimivel`, `Veiculo` (com placa), `Comparavel`, `Funcionario` (com salário), `Exportavel`. Escaninhos "classe abstrata" e "interface" |
| 17 | A | Curiosidade: muitas formas | cards | "Polimorfismo" vem do grego (muitas formas). Christopher Strachey separou o polimorfismo "ad hoc" do "paramétrico" em 1967; o de subtipos, desta aula, chegou com Simula 67 (a mesma da curiosidade da aula 1) |
| 18 | E | Desafio: o checkout | scene + objeto + gaveteiro | `Pix`, `Cartao` e `Boleto` assinam `Pagavel` (JS: só têm `pagar()`); o checkout percorre a lista e chama `pagar(valor)` sem `if`. A turma acrescenta `Cripto` sem mexer no checkout |
| 19 | E | Resumo | cards | Mesma chamada, resposta do objeto; variável do tipo da mãe; abstrata não vira objeto; interface é contrato. Um card por pilar, fechando a trilha: abstração, encapsulamento, herança, polimorfismo |

### Diferenças por sintaxe

| Conceito | JavaScript | TypeScript | Java |
|---|---|---|---|
| Variável do tipo da mãe | Sem tipo | `const f: Forma = new Circulo(2)` | `Forma f = new Circulo(2);` |
| Classe abstrata | Não tem (convenção: lançar `Error`) | `abstract class` (`TS2511`) | `abstract class` (`cannot be instantiated`) |
| Abstrato não implementado | Erro só ao chamar | `TS2515` | `does not override abstract method` |
| Interface | Não tem (basta ter o método) | `interface` + `implements` | `interface` + `implements` |
| Contrato não cumprido | Erro só ao chamar | `TS2420` | `does not override abstract method` |
| Vários contratos | Não se aplica | `implements A, B` | `implements A, B` |
| Sobrecarga | Não tem | Só assinaturas (notas) | Escolhe pela etiqueta (slide 14) |

## Componentes e tipos novos

| Item | Onde | Descrição |
|---|---|---|
| `ObjectState.abstract` | `kit.data.ts`, `kit-object` | Planta com o selo "abstrata". Com `error`, o selo pisca vermelho (o `new` foi recusado). |
| `ObjectMethod.abstract` | `kit.data.ts`, `kit-object` | Botão só com o contorno (sem tampa). Com `error`, vazio e vermelho (a filha não implementou). |
| `ObjectState.contracts` | `kit.data.ts`, `kit-object` | `{ name, methods }[]`: placas presas ao lado do objeto com os botões que exigem. |
| `ListItem` com objeto | `kit.data.ts`, `kit-list` | A gaveta mostra o `kit-object` em miniatura (nome da classe e o botão aceso) em vez do texto, para o laço do slide 3. |

- O rótulo para leitor de tela ("classe abstrata", "assina o contrato Pagavel") vai para `kit.exercise` nos três dicionários.
- O teste do deck confere que todo objeto com `contracts` tem, na mesma etapa, os métodos exigidos (salvo no slide 11, marcado com `error`).

## Ajustes em outras aulas e conferências

- Aula 3 de POO: o resumo e o convite do fim citam esta aula pelo nome.
- Fim da trilha: o player e o presenter já não mostram convite depois da última aula da última trilha (coberto na spec 014); conferir aqui.
- `check:java`: `abstract class` e `interface` antes do `// no main` vão para o nível do arquivo (regra da spec 014); conferir com os slides 7 a 11.
- Formato de número: as áreas com `Math.PI` saem diferentes em JS e Java (`12.566370614359172` nos dois, mas conferir); os slides usam valores que dão saída idêntica ou arredondam explicitamente.

## Catálogo e textos

| Aula | PT | EN | FR-CA | Duração |
|---|---|---|---|---|
| 4 | Polimorfismo | Polymorphism | Polymorphisme | 10 min a 3 h |

- Resumos curtos nos três idiomas; regras de copy do projeto valem.
- `sitemap.xml`: `/kit/programacao-orientada-a-objetos/polimorfismo/1`.

## Fatos a conferir na execução

- JS: o `Error` da convenção de método abstrato, objeto sem `pagar()` dando `TypeError: x.pagar is not a function`, `instanceof`, formato das áreas.
- TS: `TS2511`, `TS2515`, `TS2420`, variável do tipo da mãe sem acesso a método só da filha (`TS2339`, nas notas).
- Java: `is abstract; cannot be instantiated`, as duas mensagens de `does not override abstract method` no JDK 17, sobrecarga escolhendo pela etiqueta, formato das áreas com `double`.
- Christopher Strachey (1967, *Fundamental Concepts in Programming Languages*): ano e os termos "ad hoc" e "paramétrico"; citar nas notas.

## Testes

- Unitários: `kit-object` com `abstract` (planta e botão), `contracts` (placas, botão exigido vazio), gaveta com objeto no `kit-list`, e o teste de deck da aula (paridade de sintaxes, ids únicos, notas, selos, contagem do catálogo por sintaxe, saídas em JS, contratos conferidos, respostas dos exercícios, sem travessão).
- `npm run check:java -- polimorfismo` sem diferenças, e a conferência completa continua sem diferenças.
- Manual no Chrome: sequência aula 3 → aula 4 pelo convite e fim da trilha sem convite, a aula nos dois roteiros e nas três sintaxes, o laço apertando o mesmo botão em objetos diferentes, planta abstrata recusando o `new`, placas de contrato, slides exclusivos de TS/Java e de Java, exercícios.
