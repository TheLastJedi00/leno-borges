import type { CodeMarkup, Syntax } from '../../kit.data';

// Trechos de código da aula por sintaxe. Marcação: {k:palavra-chave} {t:tipo} {n:nome} {v:valor}
// {f:função} {c:comentário}; o resto é pontuação e operadores. `@@` é o valor trocado na cena.
// Trechos de `code` têm as três sintaxes (teste de paridade); os de `only` existem só para os
// slides exclusivos de uma sintaxe.
// No Java, as classes vêm primeiro e a linha `// no main` separa o que fica dentro do `main`
// (o `check:java` põe as classes no nível do arquivo). Por isso, as linhas depois das classes
// ficam uma linha abaixo no Java. A nota é `int` no Java para a saída ser igual à do JS (`8`, e
// não `8.0`).
type Snippet = Record<Syntax, CodeMarkup>;

const log = (s: Syntax) => (s === 'java' ? '{f:System.out.println}' : '{f:console.log}');
/** `console.log(x);` ou `System.out.println(x);`. */
export const print = (s: Syntax, what: string) => `${log(s)}(${what});`;
/** Linha que separa as classes do que roda dentro do `main` (só no Java). */
export const noMain = (s: Syntax): string[] => (s === 'java' ? ['{c:// no main}'] : []);

/** Tipo de um atributo ou parâmetro: [TS, Java]. */
export type Ty = [ts: string, java: string];
export const NUM: Ty = ['number', 'int'];
export const TEXT: Ty = ['string', 'String'];
export const BOOL: Ty = ['boolean', 'boolean'];
export const VOID: Ty = ['void', 'void'];

/** `void` é palavra-chave; os outros tipos, tipo (`List<Integer>` com os sinais fora). */
export const typed = (t: string) =>
  t === 'void' ? '{k:void}' : t.replace(/[A-Za-z]+/g, (m) => `{t:${m}}`);

/** Atributo com valor inicial: `nome = "";`, `nome: string = "";` ou `String nome = "";`. */
export const field = (s: Syntax, name: string, [ts, java]: Ty, init: string) =>
  s === 'java'
    ? `  ${typed(java)} {n:${name}} = {v:${init}};`
    : s === 'ts'
      ? `  {n:${name}}: ${typed(ts)} = {v:${init}};`
      : `  {n:${name}} = {v:${init}};`;

/** Parâmetro: nome e tipo. */
export type Param = [name: string, type: Ty];

/** Cabeçalho do método (sem `static`): `aprovado() {`, `aprovado(): boolean {`, `boolean aprovado() {`. */
export const method = (s: Syntax, name: string, params: Param[], [ts, java]: Ty) => {
  if (s === 'java') {
    const list = params.map(([n, [, t]]) => `${typed(t)} {n:${n}}`).join(', ');
    return `  ${typed(java)} {f:${name}}(${list}) {`;
  }
  if (s === 'ts') {
    const list = params.map(([n, [t]]) => `{n:${n}}: ${typed(t)}`).join(', ');
    return `  {f:${name}}(${list}): ${typed(ts)} {`;
  }
  return `  {f:${name}}(${params.map(([n]) => `{n:${n}}`).join(', ')}) {`;
};

/** `const a1 = new Aluno();` ou `Aluno a1 = new Aluno();`. */
export const create = (s: Syntax, name: string, cls: string, args = '') =>
  `${s === 'java' ? `{t:${cls}}` : '{k:const}'} {n:${name}} = {k:new} {t:${cls}}(${args});`;

/** `const a3 = a1;` ou `Aluno a3 = a1;`. */
const alias = (s: Syntax, name: string, cls: string, value: string) =>
  `${s === 'java' ? `{t:${cls}}` : '{k:const}'} {n:${name}} = ${value};`;

const bySyntax = (build: (s: Syntax) => string[]): Snippet => ({
  js: build('js').join('\n'),
  ts: build('ts').join('\n'),
  java: build('java').join('\n'),
});

/** Atributos do aluno. */
const NOME = (s: Syntax) => field(s, 'nome', TEXT, '""');
const NOTA = (s: Syntax) => field(s, 'nota', NUM, '0');

/** `aprovado()` com o corpo dado (com ou sem `this`). */
const approved = (s: Syntax, test = '{k:this}.{n:nota} >= {v:7}') => [
  method(s, 'aprovado', [], BOOL),
  `    {k:return} ${test};`,
  '  }',
];

/** `class Aluno { ... }` com os atributos e métodos dados. */
const aluno = (s: Syntax, members: string[]) => ['{k:class} {t:Aluno} {', ...members, '}'];

/** Aluno com nota e `aprovado()` numa linha só (4 linhas), para trechos compridos. */
const SHORT_APPROVED = (s: Syntax) =>
  aluno(s, [NOTA(s), `${method(s, 'aprovado', [], BOOL)} {k:return} {k:this}.{n:nota} >= {v:7}; }`]);

/** A classe do slide 4 e 5 (4 linhas): nome e nota. */
const PLAIN = (s: Syntax) => aluno(s, [NOME(s), NOTA(s)]);
/** Aluno com nota e `aprovado()` (6 linhas). */
const WITH_APPROVED = (s: Syntax) => aluno(s, [NOTA(s), ...approved(s)]);

export const code = {
  /** Slide 2: nomes e notas em listas paralelas, que se desalinham. */
  scattered: bySyntax((s) =>
    s === 'java'
      ? [
          '{t:List}<{t:String}> {n:nomes} = {k:new} {t:ArrayList}<>(',
          '    {t:List}.{f:of}({v:"Ana"}, {v:"Bia"}, {v:"Caio"}));',
          '{t:List}<{t:Integer}> {n:notas} = {t:List}.{f:of}({v:8}, {v:6}, {v:9});',
          '{n:nomes}.{f:remove}({v:1});',
          print(s, '{n:nomes}.{f:get}({v:1}) + {v:" tirou "} + {n:notas}.{f:get}({v:1})'),
        ]
      : [
          '{k:let} {n:nomes} = [{v:"Ana"}, {v:"Bia"}, {v:"Caio"}];',
          '{k:let} {n:notas} = [{v:8}, {v:6}, {v:9}];',
          '{n:nomes}.{f:splice}({v:1}, {v:1});',
          print(s, '{n:nomes}[{v:1}] + {v:" tirou "} + {n:notas}[{v:1}]'),
        ],
  ),
  /** Slides 4 e 5: a classe (a planta) e o `new`. */
  blueprint: bySyntax((s) => [...PLAIN(s), ...noMain(s), create(s, 'a1', 'Aluno')]),
  /** Slide 6: ler e escrever atributos com o ponto. */
  attributes: bySyntax((s) => [
    ...PLAIN(s),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nome} = {v:"Ana"};',
    '{n:a1}.{n:nota} = {v:8};',
    print(s, '{n:a1}.{n:nome}'),
  ]),
  /** Slide 7: dois objetos da mesma classe. */
  twoObjects: bySyntax((s) => [
    ...PLAIN(s),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nome} = {v:"Ana"}; {n:a1}.{n:nota} = {v:8};',
    create(s, 'a2', 'Aluno'),
    '{n:a2}.{n:nome} = {v:"Bia"}; {n:a2}.{n:nota} = {v:6};',
    print(s, '{n:a1}.{n:nota} + {v:" e "} + {n:a2}.{n:nota}'),
  ]),
  /** Slide 8: copiar o valor de um atributo (exercício de prever). */
  copyValue: bySyntax((s) => [
    ...aluno(s, [NOTA(s)]),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    create(s, 'a2', 'Aluno'),
    '{n:a1}.{n:nota} = {v:8};',
    '{n:a2}.{n:nota} = {n:a1}.{n:nota};',
    '{n:a1}.{n:nota} = {v:10};',
    print(s, '{n:a2}.{n:nota}'),
  ]),
  /** Slide 9: o método `aprovado()`. */
  method: bySyntax((s) => [
    ...WITH_APPROVED(s),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nota} = {v:8};',
    print(s, '{n:a1}.{f:aprovado}()'),
  ]),
  /** Slide 10: o mesmo método em dois objetos (`this`). */
  thisObject: bySyntax((s) => [
    ...SHORT_APPROVED(s),
    ...noMain(s),
    `${create(s, 'a1', 'Aluno')} {n:a1}.{n:nota} = {v:8};`,
    `${create(s, 'a2', 'Aluno')} {n:a2}.{n:nota} = {v:6};`,
    print(s, '{n:a1}.{f:aprovado}()'),
    print(s, '{n:a2}.{f:aprovado}()'),
  ]),
  /** Slide 11: método que muda o objeto. */
  bonus: bySyntax((s) => [
    ...aluno(s, [
      NOTA(s),
      method(s, 'receberBonus', [['pontos', NUM]], VOID),
      '    {k:this}.{n:nota} = {k:this}.{n:nota} + {n:pontos};',
      '  }',
    ]),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nota} = {v:6};',
    '{n:a1}.{f:receberBonus}({v:2});',
    print(s, '{n:a1}.{n:nota}'),
  ]),
  /** Slide 12: o método sem `this`. */
  noThis: bySyntax((s) => [
    ...aluno(s, [NOTA(s), ...approved(s, '{n:nota} >= {v:7}')]),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nota} = {v:8};',
    print(s, '{n:a1}.{f:aprovado}()'),
  ]),
  /** Slide 13: um atributo que a classe não tem. */
  newField: bySyntax((s) => [
    ...PLAIN(s),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:idade} = {v:20};',
    print(s, '{n:a1}.{n:idade}'),
  ]),
  /** Slide 14: duas variáveis com o mesmo endereço. */
  sameAddress: bySyntax((s) => [
    ...PLAIN(s),
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nota} = {v:8};',
    alias(s, 'a3', 'Aluno', '{n:a1}'),
    '{n:a3}.{n:nota} = {v:10};',
    print(s, '{n:a1}.{n:nota}'),
  ]),
  /** Slide 15: mesmos dados, objetos diferentes. */
  compare: bySyntax((s) => [
    ...PLAIN(s),
    ...noMain(s),
    `${create(s, 'a1', 'Aluno')} {n:a1}.{n:nota} = {v:8};`,
    `${create(s, 'a2', 'Aluno')} {n:a2}.{n:nota} = {v:8};`,
    print(s, s === 'java' ? '{n:a1} == {n:a2}' : '{n:a1} === {n:a2}'),
  ]),
  /** Slide 21: a turma numa lista e o laço da aula 8. */
  classroom: bySyntax((s) => [
    ...SHORT_APPROVED(s),
    ...noMain(s),
    s === 'java'
      ? '{t:List}<{t:Aluno}> {n:turma} = {t:List}.{f:of}({k:new} {t:Aluno}(), {k:new} {t:Aluno}(), {k:new} {t:Aluno}());'
      : '{k:const} {n:turma} = [{k:new} {t:Aluno}(), {k:new} {t:Aluno}(), {k:new} {t:Aluno}()];',
    s === 'java'
      ? '{n:turma}.{f:get}({v:0}).{n:nota} = {v:8}; {n:turma}.{f:get}({v:2}).{n:nota} = {v:9};'
      : '{n:turma}[{v:0}].{n:nota} = {v:8}; {n:turma}[{v:2}].{n:nota} = {v:9};',
    s === 'java' ? '{t:int} {n:aprovados} = {v:0};' : '{k:let} {n:aprovados} = {v:0};',
    s === 'java' ? '{k:for} ({t:Aluno} {n:aluno} : {n:turma}) {' : '{k:for} ({k:const} {n:aluno} {k:of} {n:turma}) {',
    '  {k:if} ({n:aluno}.{f:aprovado}()) {n:aprovados}++;',
    '}',
    print(s, '{n:aprovados}'),
  ]),
} satisfies Record<string, Snippet>;

/** Trechos de slides exclusivos de uma sintaxe (`syntaxes` no slide). */
export const only = {
  /** Slide 16 (Java): chamar o método pela classe, sem objeto (`@@` é `{t:Aluno}` ou `{n:a1}`). */
  noStatic: [
    ...SHORT_APPROVED('java'),
    '{c:// no main}',
    create('java', 'a1', 'Aluno'),
    '{n:a1}.{n:nota} = {v:8};',
    print('java', '@@.{f:aprovado}()'),
  ].join('\n'),
  /** Slide 17 (JS/TS): objeto literal, sem classe. */
  literal: {
    js: ['{k:const} {n:ana} = { {n:nome}: {v:"Ana"}, {n:nota}: {v:8} };', print('js', '{n:ana}.{n:nome} + {v:" "} + {n:ana}.{n:nota}')].join('\n'),
    ts: ['{k:const} {n:ana} = { {n:nome}: {v:"Ana"}, {n:nota}: {v:8} };', print('ts', '{n:ana}.{n:nome} + {v:" "} + {n:ana}.{n:nota}')].join('\n'),
  },
};
