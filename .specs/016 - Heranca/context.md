# 016 - Herança: aula 3 da trilha POO

## Objetivo

Publicar a aula 3 da trilha **Programação Orientada a Objetos**:

- **Aula 3: Herança.** Escrever uma vez o que várias classes têm em comum (classe mãe), herdar com `extends`, chamar o construtor da mãe com `super(...)`, sobrescrever um método para a filha fazer do seu jeito e saber quando **não** usar herança ("é um" contra "tem um"). É o pilar da **herança**.

A aula responde ao incômodo de ter `Aluno` e `Professor` repetindo `nome`, `email` e `apresentar()`: mudar o jeito de apresentar é mudar em vários lugares, a mesma dor da aula 9 de Lógica, agora entre classes.

Formato, princípios da trilha, metáfora e convenção `// no main` com classes: os mesmos da spec 014.

## Dependência

Parte da `main` depois do merge da spec 015. Usa `kit-object` (com `locked`), a pilha, os baús, os slides `scene`, `predict`, `sort` e `cards`, e o `check:java` com classes.

## Escopo

### Dentro
- Aula **Herança** completa.
- `kit-object` em camadas: a planta da filha montada sobre a da mãe; compartimentos e botões herdados em tom apagado; botão sobrescrito marcado.
- `protected` (JS não tem: slide só TS/Java).
- `toString()` herdado de `Object` e sobrescrito.
- Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 2 citando esta aula pelo nome.

### Fora
- Variável do tipo mãe guardando objeto da filha, classes abstratas e interfaces (aula 4, spec 017).
- `final class` / `sealed` do Java, mixins do JS: só nas notas.
- `equals` e `hashCode`: só nas notas do slide do `toString`.
- Tradução do conteúdo das aulas (segue só em PT).

## Metáfora

| Ilustração | Como funciona |
|---|---|
| **Planta em camadas** (`kit-object`, `parent`) | A planta da filha (`Aluno`) é desenhada sobre a da mãe (`Pessoa`): a faixa de baixo, com o nome da mãe, traz os compartimentos e botões herdados em tom apagado; a de cima traz o que é só da filha. O objeto construído tem as duas faixas. |
| **Botão sobrescrito** (`kit-object`, `overridden`) | O botão herdado ganha uma tampa nova com a cor da filha; ao apertar, acende a tampa (a versão da filha). Com `super.metodo()`, acendem a tampa e, por baixo, o botão da mãe. |
| **Pilha** (`kit-stack`) | `super(...)` abre a sala do construtor da mãe em cima da sala do construtor da filha. |

## Aula 3: Herança (roteiro)

Slug: `heranca`. Exemplos: pessoa, aluno e professor; funcionário e coordenador no desafio; carro e motor no "tem um".

- **Essencial (E):** 10 slides, cerca de 10 min.
- **Completo (E + A):** 20 slides no deck; JS vê **19** (sem o slide 11), TS e Java veem **20**.
- Os números são a ordem no roteiro Completo com todos os slides.

| # | Roteiro | Slide | Tipo | O que mostra |
|---|---|---|---|---|
| 1 | E | Capa: "Programação Orientada a Objetos · Herança" | cover | |
| 2 | E | O problema: classes que se repetem | scene + objeto | `Aluno` e `Professor` lado a lado, cada um com `nome`, `email` e `apresentar()` iguais e um atributo próprio (`nota`, `disciplina`). As linhas repetidas acendem |
| 3 | E | `extends`: a filha herda da mãe | scene + objeto | `class Pessoa` com o que é comum e `class Aluno extends Pessoa` só com `nota`. A planta de `Aluno` aparece em camadas sobre a de `Pessoa` |
| 4 | E | A filha usa o que herdou | scene + objeto | `a.apresentar()` funciona sem estar escrito em `Aluno`; `a.nota` é só dela. Um `Pessoa` não tem `nota` (JS `undefined`, TS `TS2339`, Java `cannot find symbol`) |
| 5 | E | `super(...)`: a mãe monta a parte dela | scene + objeto + pilha | Construtor do `Aluno(nome, email, nota)` chama `super(nome, email)` e depois `this.nota = nota`. A sala da mãe abre em cima da sala da filha e preenche a faixa de baixo |
| 6 | A | Esquecer o `super` | scene | JS `ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor`; TS `TS2377`; Java `constructor Pessoa in class Pessoa cannot be applied to given types` (o Java tenta chamar `super()` sem argumentos) |
| 7 | E | É um ou tem um? | cards | Aluno **é uma** pessoa: herança. Carro **tem um** motor: o motor é um atributo (composição), não a mãe. Herdar só porque "aproveita código" é a armadilha |
| 8 | E | Sobrescrever: a filha faz do seu jeito | scene + objeto | `Professor` reescreve `apresentar()` ("Sou o professor de Matemática"). Java com `@Override`, TS com `override`. O botão ganha a tampa da filha |
| 9 | E | `super.metodo()`: aproveitar e acrescentar | scene + objeto + pilha | `apresentar()` do `Aluno` chama `super.apresentar()` e acrescenta a nota. Na pilha, a sala da versão da mãe abre sobre a da filha |
| 10 | A | O aviso que pega erro de digitação | scene | Método escrito `apresentr()`: JS cria um método novo sem avisar e a versão da mãe continua sendo chamada; TS com `override` `TS4113`; Java com `@Override` `method does not override or implement a method from a supertype` |
| 11 | A | `protected`: a família vê (só TS/Java) | scene + objeto | `email` `protected` em `Pessoa`: a filha lê, quem está fora não (TS `TS2445`, Java: no mesmo pacote o `protected` ainda é visível; o slide mostra a regra pela filha e as notas explicam o pacote). JS não tem: nas notas, a convenção `_email` |
| 12 | A | A mãe de todas: `Object` | scene + objeto | Toda classe herda de `Object`, mesmo sem `extends`. Imprimir o aluno: Java `Aluno@1b6d3586` (o número varia), JS em texto (`${a}`) `[object Object]`. Sobrescrever `toString()` resolve nas duas. Nas notas: `console.log(a)` do Node mostra os atributos, mas não é o `toString` |
| 13 | A | Herança em vários níveis | scene + objeto | `Pessoa` → `Funcionario` (`salario`) → `Professor` (`disciplina`): três faixas na planta; `Professor` tem tudo |
| 14 | A | Só uma mãe | scene | `class Monitor extends Aluno, Professor`: JS `SyntaxError`, TS `TS1174` (`Classes can only extend a single class`), Java não compila. Convite: a aula 4 mostra como uma classe assume vários papéis (interfaces) |
| 15 | A | Tem um: composição | scene + objeto | `Carro` com o atributo `motor` (um objeto `Motor`); `carro.motor.ligar()`. Dois baús: o carro guarda o endereço do motor |
| 16 | A | Exercício: é um ou tem um? | sort | Cachorro e Animal, Casa e Porta, Gerente e Funcionario, Pedido e Item, Moto e Veiculo, Celular e Bateria. Escaninhos "herança (é um)" e "atributo (tem um)" |
| 17 | A | Exercício: quem responde? | predict | `Pessoa`, `Aluno` sem `apresentar()` e `Professor` com o próprio; chamar nos três: qual frase sai em cada um |
| 18 | A | Curiosidade: prefira composição | cards | "Favor object composition over class inheritance", do livro *Design Patterns* (Gamma, Helm, Johnson e Vlissides, 1994): a frase que mudou o jeito de usar herança |
| 19 | E | Desafio: a escola | scene + objeto | `Funcionario` com `nome` e `salario`; `Professor` e `Coordenador` herdam e sobrescrevem `apresentar()`; `Coordenador` acrescenta com `super.apresentar()`. A turma escreve `Veiculo` → `Carro` e `Moto` com `descrever()` |
| 20 | E | Resumo | cards | `extends` herda atributos e métodos; `super(...)` monta a parte da mãe; sobrescrever muda o jeito da filha; herança só quando "é um". Convite: "herança foi o terceiro pilar" |

### Diferenças por sintaxe

| Conceito | JavaScript | TypeScript | Java |
|---|---|---|---|
| Herdar | `class Aluno extends Pessoa` | `class Aluno extends Pessoa` | `class Aluno extends Pessoa` |
| Esquecer o `super` | `ReferenceError` ao usar `this` | `TS2377` | `cannot be applied to given types` |
| Marcar a sobrescrita | Não tem | `override` (opcional; `noImplicitOverride` nas notas) | `@Override` (opcional, recomendado) |
| Erro de digitação na sobrescrita | Cria método novo | `TS4113` com `override` | Erro com `@Override` |
| `protected` | Não tem (`_nome` por convenção) | `protected` (`TS2445`) | `protected` (pacote nas notas) |
| Texto do objeto | `[object Object]` | `[object Object]` | `Aluno@hash` |
| Mais de uma mãe | `SyntaxError` | `TS1174` | Não compila |

## Componentes e tipos novos

| Item | Onde | Descrição |
|---|---|---|
| `ObjectState.parent` | `kit.data.ts`, `kit-object` | Nome da classe mãe (ou lista, para vários níveis): desenha as faixas da planta e do objeto, de baixo (mais antiga) para cima. |
| `ObjectField.inherited`, `ObjectMethod.inherited` | `kit.data.ts`, `kit-object` | Nome da classe de onde veio; o item vai para a faixa dela, em tom apagado. |
| `ObjectMethod.overridden` | `kit.data.ts`, `kit-object` | Botão herdado com a tampa da filha. `active: 'own' \| 'super' \| 'both'` diz qual versão acende. |

- O rótulo para leitor de tela ("herdado de Pessoa", "sobrescrito em Professor") vai para `kit.exercise` nos três dicionários.
- O teste do deck confere que toda faixa citada em `inherited` existe em `parent` no mesmo objeto.

## Ajustes em outras aulas e conferências

- Aula 2 de POO: o resumo e o convite do fim citam esta aula pelo nome.
- `check:java`: o slide 12 imprime `Aluno@hash`, que muda a cada execução. A conferência aceita `@` seguido de hexadecimal nesse slide (marca `hashOutput` no slide) em vez de pular o slide.
- O slide 11 em Java precisa mostrar o erro de acesso de fora com a classe em outro pacote, o que o arquivo único não permite: o slide mostra a filha acessando (roda) e o erro fica nas notas, com `noRun` só para essa etapa se preciso.

## Catálogo e textos

| Aula | PT | EN | FR-CA | Duração |
|---|---|---|---|---|
| 3 | Herança | Inheritance | Héritage | 10 min a 3 h |

- Resumos curtos nos três idiomas; regras de copy do projeto valem.
- `sitemap.xml`: `/kit/programacao-orientada-a-objetos/heranca/1`.

## Fatos a conferir na execução

- JS: texto exato do `ReferenceError` do `super` esquecido no Node atual, método com nome errado criando um método novo, `${a}` dando `[object Object]`, `toString()` sobrescrito, `SyntaxError` do `extends` com duas classes.
- TS: `TS2339`, `TS2377`, `TS4113` (conferir se aparece sem `noImplicitOverride`), `TS2445`, `TS1174`.
- Java: `cannot be applied to given types` no `super` implícito, mensagem do `@Override` com erro de digitação no JDK 17, `Aluno@hash`, erro do `extends` com duas classes, `protected` visível no mesmo pacote.
- *Design Patterns* (1994): autores e o texto exato da frase sobre composição; citar a página ou o capítulo nas notas.

## Testes

- Unitários: `kit-object` com `parent`, `inherited` e `overridden` (faixas, tons, tampa acesa, `super` acendendo as duas, rótulos), conferência do `hashOutput` no `check:java`, e o teste de deck da aula (paridade de sintaxes, ids únicos, notas, selos, contagem do catálogo por sintaxe, saídas em JS, faixas conferidas, respostas dos exercícios, sem travessão).
- `npm run check:java -- heranca` sem diferenças, e a conferência completa continua sem diferenças.
- Manual no Chrome: sequência aula 2 → aula 3 pelo convite, a aula nos dois roteiros e nas três sintaxes, planta em camadas, `super(...)` na pilha, botão sobrescrito e `super.apresentar()`, slide `protected` só em TS/Java, exercícios.
