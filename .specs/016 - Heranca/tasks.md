# 016, Herança, tarefas da especificação

Uma branch `feat/<fase>` por fase, com um commit por tarefa. Ao final, merge na branch `release/016-heranca`, criada a partir da `main` depois do merge da spec 015.

## Fase 1, `feat/kit-planta-em-camadas`, ilustração e conferências
- [x] 1.1 `ObjectState.parent`, `inherited` e `overridden` no `kit-object` (faixas, tom apagado, tampa da filha, `active` com `own` / `super` / `both`, rótulos), com testes
- [x] 1.2 Conferência das faixas no teste de deck (`inherited` aponta para uma classe de `parent`), com teste
- [x] 1.3 `check:java` aceitando `@` + hexadecimal nos slides com `hashOutput`, com teste
- [x] 1.4 Textos de herança e sobrescrita em `kit.exercise` nos três dicionários

## Fase 2, `feat/kit-heranca`, aula Herança
- [x] 2.1 Aula no catálogo, nos três dicionários e no `sitemap.xml`; resumo e convite da aula 2 citando a aula pelo nome
- [x] 2.2 `code.ts` com os trechos em JS, TS e Java e os 10 slides essenciais
- [x] 2.3 Aprofundamentos, slide exclusivo de TS/Java, curiosidade e exercícios, com o teste do deck
- [x] 2.4 Conferir cada saída e mensagem de erro nas três linguagens (`check:java`, `tsc --strict`, Node) e a citação do *Design Patterns*

## Encerramento
- [x] Merge das fases na branch `release/016-heranca`
- [x] `npm run build` e `npm test` sem falhas; `npm run check:java` de todas as aulas sem diferenças
- [x] Subir em `localhost:4200` e homologar no Chrome: sequência aula 2 → aula 3, a aula nos dois roteiros e nas três sintaxes, planta em camadas, `super` na pilha, sobrescrita, exercícios

## Decisões tomadas na execução
- **A release saiu da `release/015-construtor-e-encapsulamento`**, e não da `main`, porque a 015 ainda não foi para a `main`
- **Faixas do `kit-object`:** `parent` aceita uma classe ou a lista (da mais antiga para a mais nova); `objectBands()` monta a faixa da classe em cima e uma por mãe embaixo. O botão sobrescrito fica na faixa da mãe de onde veio (`inherited` + `overridden`), com a borda da filha (a tampa) e o botão da mãe por baixo, que acende com `super`
- **Conferência das faixas:** `inherited` precisa ser uma mãe do objeto, e todo `overridden` precisa dizer de qual mãe veio
- **`check:java` sem o marcador `hashOutput`:** a comparação tira o hash de qualquer `Classe@hex` (função `withoutHash`, testada), que já valia para o `[Ljava.lang.String;@`. Um marcador por slide seria mais uma coisa para lembrar, e o hash nunca aparece de outro jeito na saída
- **Métodos que devolvem texto** (`return "Sou " + this.nome`) e quem chama imprime: as linhas ficam curtas para caber ao lado da ilustração (552px)
- **`email` ficou de fora da Pessoa** (só `nome`): com os dois, os trechos com figura passavam do palco. O `email` aparece no slide do `protected`
- **TS: `override` só no slide 10** (o do erro de digitação), onde ele faz diferença; no slide 8 o TS sobrescreve sem a marca, que é opcional sem `noImplicitOverride`. No Java, `@Override` em todo método sobrescrito, numa linha própria
- **Slide 9 (`super.apresentar()`):** a Pessoa devolve "Sou uma pessoa" e o Aluno só tem a nota, para o trecho caber com a pilha e o objeto
- **Slide 12 (`toString`):** em vez de trocar uma linha com `@@` (o valor é o mesmo nas três sintaxes, e o `toString` do Java precisa de `public`), o trecho imprime uma Pessoa (sem `toString`) e um Aluno (com `toString`). No JS, `String(objeto)` no lugar de `${a}` (mesmo resultado, mais fácil de ler)
- **Slide 19 (desafio):** só Funcionario e Coordenador (com `super`); o Professor que sobrescreve sem aproveitar a mãe já está no slide 8, e com ele o trecho passava do palco
- **Fatos conferidos que mudaram o roteiro:** o TS acusa `TS4117` (e não `TS4113`) para `override` num método que a mãe não tem, com a sugestão "Did you mean 'apresentar'?"; o Java com duas mães dá `'{' expected`; o `super` esquecido no TS também dá `TS17009` (citado nas notas)
- Verificado: Node (`ReferenceError: Must call super constructor...`, método com nome errado, `[object Object]`, `toString`, `SyntaxError: Unexpected token ','`), `tsc --strict` (TS2339, TS2377, TS4117, TS2445, TS1174, só nos slides que os mostram), JDK 17 (`cannot be applied to given types`, `method does not override or implement a method from a supertype`, `Pessoa@hash`, `cannot find symbol`, `protected` visível no mesmo pacote); `check:java` com 16 trechos da aula sem diferença
- *Design Patterns* (Gamma, Helm, Johnson e Vlissides, Addison-Wesley, 1994): a frase "Favor object composition over class inheritance" está no capítulo 1; as notas citam o capítulo, sem a página
- Homologado no Chrome: convite aula 2 → aula 3, Essencial com 10 slides, varredura sem transbordo em Java (20), JS (19) e TS (20), planta em camadas, `super(...)` com a sala da Pessoa por cima, tampa acesa e o botão da mãe com `super.apresentar()`
- O que não foi homologado: `prefers-reduced-motion`, palco em 375px e leitor de tela
