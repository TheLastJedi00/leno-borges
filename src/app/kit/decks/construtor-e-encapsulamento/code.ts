import type { CodeMarkup, Syntax } from '../../kit.data';
import { NUM, type Param, TEXT, type Ty, VOID, create, field, method, noMain, print, typed } from '../oop-code';

// Trechos de código da aula 2 da trilha POO. Mesma marcação e mesma convenção `// no main` da
// aula 1 (as classes antes da linha, o que roda no `main` depois). O privado é `#saldo` no JS (o
// cadeado de verdade), `private saldo` no TS e no Java. Saldo e nota são `int` no Java para a
// saída ser igual à do JS.
type Snippet = Record<Syntax, CodeMarkup>;

const bySyntax = (build: (s: Syntax) => string[]): Snippet => ({
  js: build('js').join('\n'),
  ts: build('ts').join('\n'),
  java: build('java').join('\n'),
});

/** Nome do atributo privado: `#saldo` no JS, `saldo` no TS e no Java. */
const pv = (s: Syntax, name: string) => (s === 'js' ? `#${name}` : name);
/** `this.#saldo` ou `this.saldo`. */
const self = (s: Syntax, name: string) => `{k:this}.{n:${pv(s, name)}}`;

/** Atributo declarado sem valor: `nome;`, `nome: string;` ou `String nome;`. */
const declare = (s: Syntax, name: string, [ts, java]: Ty) =>
  s === 'java' ? `  ${typed(java)} {n:${name}};` : s === 'ts' ? `  {n:${name}}: ${typed(ts)};` : `  {n:${name}};`;

/** Atributo privado, com ou sem valor inicial. */
const priv = (s: Syntax, name: string, [ts, java]: Ty, init?: string) => {
  const value = init === undefined ? '' : ` = {v:${init}}`;
  if (s === 'java') return `  {k:private} ${typed(java)} {n:${name}}${value};`;
  if (s === 'ts') return `  {k:private} {n:${name}}: ${typed(ts)}${value};`;
  return `  {n:#${name}}${value};`;
};

/** Cabeçalho do construtor: `constructor(nome, nota) {` ou `Aluno(String nome, int nota) {`. */
const ctor = (s: Syntax, cls: string, params: Param[]) => {
  if (s === 'java') return `  {t:${cls}}(${params.map(([n, [, t]]) => `${typed(t)} {n:${n}}`).join(', ')}) {`;
  if (s === 'ts') return `  {k:constructor}(${params.map(([n, [t]]) => `{n:${n}}: ${typed(t)}`).join(', ')}) {`;
  return `  {k:constructor}(${params.map(([n]) => `{n:${n}}`).join(', ')}) {`;
};

/** Método numa linha: `getSaldo() { return this.#saldo; }`. */
const oneLine = (s: Syntax, name: string, params: Param[], ret: Ty, body: string) =>
  `${method(s, name, params, ret)} ${body} }`;

const NOME_NOTA: Param[] = [
  ['nome', TEXT],
  ['nota', NUM],
];

/** Aluno com nome, nota e o construtor (8 linhas); `body` são as duas linhas do construtor. */
const alunoCtor = (s: Syntax, body = ['{k:this}.{n:nome} = {n:nome};', '{k:this}.{n:nota} = {n:nota};']) => [
  '{k:class} {t:Aluno} {',
  declare(s, 'nome', TEXT),
  declare(s, 'nota', NUM),
  ctor(s, 'Aluno', NOME_NOTA),
  ...body.map((l) => `    ${l}`),
  '  }',
  '}',
];

const printAluno = (s: Syntax, v = 'a1') => print(s, `{n:${v}}.{n:nome} + {v:" "} + {n:${v}}.{n:nota}`);

export const code = {
  /** Slide 2: montar o objeto peça por peça (aula 1). */
  pieces: bySyntax((s) => [
    '{k:class} {t:Aluno} {',
    field(s, 'nome', TEXT, '""'),
    field(s, 'nota', NUM, '0'),
    '}',
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{n:nome} = {v:"Ana"};',
    '{n:a1}.{n:nota} = {v:8};',
    create(s, 'a2', 'Aluno'),
    '{n:a2}.{n:nome} = {v:"Bia"};',
    print(s, '{n:a2}.{n:nota}'),
  ]),
  /** Slides 3 e 4: o construtor. */
  constructor: bySyntax((s) => [...alunoCtor(s), ...noMain(s), create(s, 'a1', 'Aluno', '{v:"Ana"}, {v:8}'), printAluno(s)]),
  /** Slide 5: o construtor sem `this`. */
  noThis: bySyntax((s) => [
    ...alunoCtor(s, ['{n:nome} = {n:nome};', '{n:nota} = {n:nota};']),
    ...noMain(s),
    create(s, 'a1', 'Aluno', '{v:"Ana"}, {v:8}'),
    printAluno(s),
  ]),
  /** Slide 6: faltou um argumento. */
  missingArg: bySyntax((s) => [
    '{k:class} {t:Aluno} {',
    `${declare(s, 'nome', TEXT)} ${declare(s, 'nota', NUM).trim()}`,
    ctor(s, 'Aluno', NOME_NOTA),
    '    {k:this}.{n:nome} = {n:nome}; {k:this}.{n:nota} = {n:nota};',
    '  }',
    '}',
    ...noMain(s),
    create(s, 'a1', 'Aluno', '{v:"Ana"}'),
    printAluno(s),
  ]),
  /** Slide 8: o saldo público, mudado de fora. */
  publicBalance: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    field(s, 'saldo', NUM, '0'),
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta'),
    '{n:conta}.{n:saldo} = {v:-500};',
    print(s, '{n:conta}.{n:saldo}'),
  ]),
  /** Slide 9: o saldo privado, mudado de fora. */
  privateBalance: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    priv(s, 'saldo', NUM, '0'),
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta'),
    `{n:conta}.{n:${pv(s, 'saldo')}} = {v:-500};`,
  ]),
  /** Slide 10: depositar é a porta, com regra. */
  deposit: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    priv(s, 'saldo', NUM, '0'),
    method(s, 'depositar', [['valor', NUM]], VOID),
    '    {k:if} ({n:valor} <= {v:0}) {k:return};',
    `    ${self(s, 'saldo')} += {n:valor};`,
    '  }',
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta'),
    '{n:conta}.{f:depositar}({v:50});',
    '{n:conta}.{f:depositar}({v:-20});',
  ]),
  /** Slide 11: o getter. */
  getter: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    priv(s, 'saldo', NUM, '100'),
    oneLine(s, 'getSaldo', [], NUM, `{k:return} ${self(s, 'saldo')};`),
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta'),
    print(s, '{n:conta}.{f:getSaldo}()'),
  ]),
  /** Slide 12: o setter com regra. */
  setter: bySyntax((s) => [
    '{k:class} {t:Aluno} {',
    priv(s, 'nota', NUM, '0'),
    method(s, 'setNota', [['n', NUM]], VOID),
    `    {k:if} ({n:n} >= {v:0} && {n:n} <= {v:10}) ${self(s, 'nota')} = {n:n};`,
    '  }',
    oneLine(s, 'getNota', [], NUM, `{k:return} ${self(s, 'nota')};`),
    '}',
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{f:setNota}({v:8});',
    '{n:a1}.{f:setNota}({v:15});',
    print(s, '{n:a1}.{f:getNota}()'),
  ]),
  /** Slide 15: o atributo que nunca muda. */
  readOnly: {
    js: [
      '{k:class} {t:Aluno} {',
      '  {n:#matricula};',
      ctor('js', 'Aluno', [['matricula', TEXT]]),
      '    {k:this}.{n:#matricula} = {n:matricula};',
      '  }',
      '  {k:get} {f:matricula}() { {k:return} {k:this}.{n:#matricula}; }',
      '}',
      create('js', 'a1', 'Aluno', '{v:"2026-01"}'),
      '{n:a1}.{n:matricula} = {v:"2026-99"};',
      print('js', '{n:a1}.{n:matricula}'),
    ].join('\n'),
    ts: [
      '{k:class} {t:Aluno} {',
      '  {k:readonly} {n:matricula}: {t:string};',
      ctor('ts', 'Aluno', [['matricula', TEXT]]),
      '    {k:this}.{n:matricula} = {n:matricula};',
      '  }',
      '}',
      create('ts', 'a1', 'Aluno', '{v:"2026-01"}'),
      '{n:a1}.{n:matricula} = {v:"2026-99"};',
      print('ts', '{n:a1}.{n:matricula}'),
    ].join('\n'),
    java: [
      '{k:class} {t:Aluno} {',
      '  {k:final} {t:String} {n:matricula};',
      ctor('java', 'Aluno', [['matricula', TEXT]]),
      '    {k:this}.{n:matricula} = {n:matricula};',
      '  }',
      '}',
      '{c:// no main}',
      create('java', 'a1', 'Aluno', '{v:"2026-01"}'),
      '{n:a1}.{n:matricula} = {v:"2026-99"};',
      print('java', '{n:a1}.{n:matricula}'),
    ].join('\n'),
  },
  /** Slide 16: exercício de prever com o setter. */
  predictNota: bySyntax((s) => [
    '{k:class} {t:Aluno} {',
    priv(s, 'nota', NUM, '0'),
    oneLine(s, 'setNota', [['n', NUM]], VOID, `{k:if} ({n:n} <= {v:10}) ${self(s, 'nota')} = {n:n};`),
    oneLine(s, 'getNota', [], NUM, `{k:return} ${self(s, 'nota')};`),
    '}',
    ...noMain(s),
    create(s, 'a1', 'Aluno'),
    '{n:a1}.{f:setNota}({v:8});',
    '{n:a1}.{f:setNota}({v:15});',
    print(s, '{n:a1}.{f:getNota}()'),
  ]),
  /** Slide 18: exercício "tente sacar". */
  withdraw: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    priv(s, 'saldo', NUM, '100'),
    method(s, 'sacar', [['valor', NUM]], VOID),
    `    {k:if} ({n:valor} <= ${self(s, 'saldo')}) ${self(s, 'saldo')} -= {n:valor};`,
    `    ${print(s, self(s, 'saldo'))}`,
    '  }',
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta'),
    '{n:conta}.{f:sacar}({v:@@});',
  ]),
  /** Slide 20: a conta completa. */
  account: bySyntax((s) => [
    '{k:class} {t:Conta} {',
    priv(s, 'saldo', NUM),
    `${ctor(s, 'Conta', [['saldo', NUM]])} ${self(s, 'saldo')} = {n:saldo}; }`,
    oneLine(s, 'depositar', [['v', NUM]], VOID, `{k:if} ({n:v} > {v:0}) ${self(s, 'saldo')} += {n:v};`),
    oneLine(s, 'sacar', [['v', NUM]], VOID, `{k:if} ({n:v} <= ${self(s, 'saldo')}) ${self(s, 'saldo')} -= {n:v};`),
    oneLine(s, 'getSaldo', [], NUM, `{k:return} ${self(s, 'saldo')};`),
    '}',
    ...noMain(s),
    create(s, 'conta', 'Conta', '{v:100}'),
    '{n:conta}.{f:depositar}({v:50});',
    '{n:conta}.{f:sacar}({v:500});',
    print(s, '{n:conta}.{f:getSaldo}()'),
  ]),
} satisfies Record<string, Snippet>;

/** Trechos de slides exclusivos de uma sintaxe (`syntaxes` no slide). */
export const only = {
  /** Slide 7 (Java): dois construtores, um chamando o outro com `this(...)`. */
  overload: [
    '{k:class} {t:Aluno} {',
    '  {t:String} {n:nome};',
    '  {t:int} {n:nota};',
    `  {t:Aluno}({t:String} {n:nome}) { {k:this}({n:nome}, {v:0}); }`,
    ctor('java', 'Aluno', NOME_NOTA),
    '    {k:this}.{n:nome} = {n:nome};',
    '    {k:this}.{n:nota} = {n:nota};',
    '  }',
    '}',
    '{c:// no main}',
    create('java', 'a1', 'Aluno', '{v:"Ana"}'),
    printAluno('java'),
  ].join('\n'),
  /** Slide 13 (JS/TS): `get` lido como atributo, sem `set`. */
  accessor: {
    js: [
      '{k:class} {t:Conta} {',
      '  {n:#saldo} = {v:100};',
      '  {k:get} {f:saldo}() { {k:return} {k:this}.{n:#saldo}; }',
      '}',
      create('js', 'conta', 'Conta'),
      '{n:conta}.{n:saldo} = {v:0};',
      print('js', '{n:conta}.{n:saldo}'),
    ].join('\n'),
    ts: [
      '{k:class} {t:Conta} {',
      '  {n:#saldo}: {t:number} = {v:100};',
      '  {k:get} {f:saldo}(): {t:number} { {k:return} {k:this}.{n:#saldo}; }',
      '}',
      create('ts', 'conta', 'Conta'),
      '{n:conta}.{n:saldo} = {v:0};',
      print('ts', '{n:conta}.{n:saldo}'),
    ].join('\n'),
  },
  /** Slide 14 (TS): o `private` some no JS gerado (`@@` é `conta` ou `(conta as any)`). */
  erased: [
    '{k:class} {t:Conta} {',
    '  {k:private} {n:saldo}: {t:number} = {v:0};',
    '  {f:getSaldo}(): {t:number} { {k:return} {k:this}.{n:saldo}; }',
    '}',
    create('ts', 'conta', 'Conta'),
    '@@.{n:saldo} = {v:-500};',
    print('ts', '{n:conta}.{f:getSaldo}()'),
  ].join('\n'),
};

