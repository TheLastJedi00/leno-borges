import type { CodeMarkup, Syntax } from '../../kit.data';
import { NUM, type Param, TEXT, type Ty, create, field, noMain, print, typed } from '../oop-code';

// Trechos de código da aula 3 da trilha POO. Mesma marcação e mesma convenção `// no main` das
// aulas 1 e 2. Os métodos devolvem o texto (`return "Sou " + this.nome`) e quem chama imprime:
// as linhas ficam curtas o bastante para caber ao lado da ilustração. No Java, o `@Override`
// fica numa linha própria, como se escreve; no TS, o `override` aparece a partir do slide 10.
type Snippet = Record<Syntax, CodeMarkup>;

const bySyntax = (build: (s: Syntax) => (string | false)[]): Snippet => ({
  js: build('js').filter((l): l is string => l !== false).join('\n'),
  ts: build('ts').filter((l): l is string => l !== false).join('\n'),
  java: build('java').filter((l): l is string => l !== false).join('\n'),
});

/** `class Aluno extends Pessoa {` (ou sem mãe). */
const cls = (name: string, parent?: string) =>
  `{k:class} {t:${name}}${parent ? ` {k:extends} {t:${parent}}` : ''} {`;

/** Cabeçalho de método que devolve texto: `apresentar() {`, `apresentar(): string {`, `String apresentar() {`. */
const head = (s: Syntax, name: string, opts: { override?: boolean; pub?: boolean; ret?: Ty } = {}) => {
  const [ts, java] = opts.ret ?? TEXT;
  if (s === 'java') return `${opts.pub ? '{k:public} ' : ''}${typed(java)} {f:${name}}() {`;
  if (s === 'ts') return `${opts.override ? '{k:override} ' : ''}{f:${name}}(): ${typed(ts)} {`;
  return `{f:${name}}() {`;
};

/** Método numa linha: `  apresentar() { return "Sou " + this.nome; }`. */
const returns = (s: Syntax, name: string, expr: string, opts: { override?: boolean; pub?: boolean } = {}) =>
  `  ${head(s, name, opts)} {k:return} ${expr}; }`;

/** `@Override` numa linha própria, só no Java. */
const ann = (s: Syntax) => s === 'java' && '  {k:@Override}';

const SOU = '{v:"Sou "} + {k:this}.{n:nome}';

/** A Pessoa das aulas: nome e apresentar (4 linhas). */
const pessoa = (s: Syntax) => [
  cls('Pessoa'),
  field(s, 'nome', TEXT, '""'),
  returns(s, 'apresentar', SOU),
  '}',
];

/** Atributo declarado sem valor: `nome;`, `nome: string;` ou `String nome;`. */
const declare = (s: Syntax, name: string, [ts, java]: Ty) =>
  s === 'java' ? `  ${typed(java)} {n:${name}};` : s === 'ts' ? `  {n:${name}}: ${typed(ts)};` : `  {n:${name}};`;

/** Cabeçalho do construtor: `constructor(nome, nota) {` ou `Aluno(String nome, int nota) {`. */
const ctor = (s: Syntax, cls: string, params: Param[]) => {
  if (s === 'java') return `  {t:${cls}}(${params.map(([n, [, t]]) => `${typed(t)} {n:${n}}`).join(', ')}) {`;
  if (s === 'ts') return `  {k:constructor}(${params.map(([n, [t]]) => `{n:${n}}: ${typed(t)}`).join(', ')}) {`;
  return `  {k:constructor}(${params.map(([n]) => `{n:${n}}`).join(', ')}) {`;
};

/** Pessoa com construtor (4 linhas). */
const pessoaCtor = (s: Syntax) => [
  cls('Pessoa'),
  declare(s, 'nome', TEXT),
  `${ctor(s, 'Pessoa', [['nome', TEXT]])} {k:this}.{n:nome} = {n:nome}; }`,
  '}',
];

/** Aluno com o construtor que chama (ou esquece) o `super`. */
const alunoCtor = (s: Syntax, withSuper: boolean) => [
  cls('Aluno', 'Pessoa'),
  declare(s, 'nota', NUM),
  ctor(s, 'Aluno', [
    ['nome', TEXT],
    ['nota', NUM],
  ]),
  withSuper && '    {k:super}({n:nome});',
  '    {k:this}.{n:nota} = {n:nota};',
  '  }',
  '}',
];

export const code = {
  /** Slide 2: duas classes repetindo nome e apresentar. */
  repeated: bySyntax((s) => [
    cls('Aluno'),
    field(s, 'nome', TEXT, '""'),
    field(s, 'nota', NUM, '0'),
    returns(s, 'apresentar', SOU),
    '}',
    cls('Professor'),
    field(s, 'nome', TEXT, '""'),
    field(s, 'disciplina', TEXT, '""'),
    returns(s, 'apresentar', SOU),
    '}',
  ]),
  /** Slides 3 e 4: `extends`; `@@` é o que se imprime. */
  extends: bySyntax((s) => [
    ...pessoa(s),
    cls('Aluno', 'Pessoa'),
    field(s, 'nota', NUM, '0'),
    '}',
    ...noMain(s),
    create(s, 'a', 'Aluno'),
    '{n:a}.{n:nome} = {v:"Ana"};',
    `${s === 'java' ? '{f:System.out.println}' : '{f:console.log}'}(@@);`,
  ]),
  /** Slide 5: `super(nome)` no construtor da filha. */
  superCtor: bySyntax((s) => [
    ...pessoaCtor(s),
    ...alunoCtor(s, true),
    ...noMain(s),
    create(s, 'a', 'Aluno', '{v:"Ana"}, {v:9}'),
  ]),
  /** Slide 6: o construtor da filha sem `super`. */
  noSuper: bySyntax((s) => [
    ...pessoaCtor(s),
    ...alunoCtor(s, false),
    ...noMain(s),
    create(s, 'a', 'Aluno', '{v:"Ana"}, {v:9}'),
  ]),
  /** Slide 8: o Professor sobrescreve apresentar. */
  override: bySyntax((s) => [
    ...pessoa(s),
    cls('Professor', 'Pessoa'),
    ann(s),
    returns(s, 'apresentar', '{v:"Ensino Física"}'),
    '}',
    ...noMain(s),
    create(s, 'p', 'Professor'),
    print(s, '{n:p}.{f:apresentar}()'),
  ]),
  /** Slide 9: `super.apresentar()` e a nota. */
  superMethod: bySyntax((s) => [
    ...pessoa(s),
    cls('Aluno', 'Pessoa'),
    field(s, 'nota', NUM, '9'),
    ann(s),
    `  ${head(s, 'apresentar')}`,
    '    {k:return} {k:super}.{f:apresentar}() + {v:", nota "} + {k:this}.{n:nota};',
    '  }',
    '}',
    ...noMain(s),
    create(s, 'a', 'Aluno'),
    '{n:a}.{n:nome} = {v:"Ana"};',
    print(s, '{n:a}.{f:apresentar}()'),
  ]),
  /** Slide 10: erro de digitação no nome do método sobrescrito. */
  typo: bySyntax((s) => [
    cls('Pessoa'),
    returns(s, 'apresentar', '{v:"Sou uma pessoa"}'),
    '}',
    cls('Professor', 'Pessoa'),
    ann(s),
    returns(s, 'apresentr', '{v:"Ensino Física"}', { override: true }),
    '}',
    ...noMain(s),
    print(s, '{k:new} {t:Professor}().{f:apresentar}()'),
  ]),
  /** Slide 12: o texto do objeto, sem e com `toString`. */
  toString: bySyntax((s) => [
    cls('Pessoa'),
    field(s, 'nome', TEXT, '"Rui"'),
    '}',
    cls('Aluno', 'Pessoa'),
    ann(s),
    returns(s, 'toString', '{v:"Aluno "} + {k:this}.{n:nome}', { pub: true }),
    '}',
    ...noMain(s),
    print(s, s === 'java' ? '{k:new} {t:Pessoa}()' : '{t:String}({k:new} {t:Pessoa}())'),
    print(s, s === 'java' ? '{k:new} {t:Aluno}()' : '{t:String}({k:new} {t:Aluno}())'),
  ]),
  /** Slide 13: três níveis. */
  levels: bySyntax((s) => [
    cls('Pessoa'),
    field(s, 'nome', TEXT, '"Rui"'),
    '}',
    cls('Funcionario', 'Pessoa'),
    field(s, 'salario', NUM, '5000'),
    '}',
    cls('Professor', 'Funcionario'),
    field(s, 'disciplina', TEXT, '"Física"'),
    '}',
    ...noMain(s),
    create(s, 'p', 'Professor'),
    print(s, '{n:p}.{n:nome} + {v:" "} + {n:p}.{n:salario}'),
  ]),
  /** Slide 14: duas mães. */
  twoParents: bySyntax(() => [
    '{k:class} {t:Aluno} {}',
    '{k:class} {t:Professor} {}',
    '{k:class} {t:Monitor} {k:extends} {t:Aluno}, {t:Professor} {}',
  ]),
  /** Slide 15: composição, o carro tem um motor. */
  composition: bySyntax((s) => [
    cls('Motor'),
    returns(s, 'ligar', '{v:"Vrum"}'),
    '}',
    cls('Carro'),
    s === 'java'
      ? '  {t:Motor} {n:motor} = {k:new} {t:Motor}();'
      : s === 'ts'
        ? '  {n:motor}: {t:Motor} = {k:new} {t:Motor}();'
        : '  {n:motor} = {k:new} {t:Motor}();',
    '}',
    ...noMain(s),
    create(s, 'carro', 'Carro'),
    print(s, '{n:carro}.{n:motor}.{f:ligar}()'),
  ]),
  /** Slide 17: exercício de prever, quem responde. */
  whoAnswers: bySyntax((s) => [
    cls('Pessoa'),
    returns(s, 'apresentar', '{v:"Pessoa"}'),
    '}',
    `${cls('Aluno', 'Pessoa')}}`,
    cls('Professor', 'Pessoa'),
    ann(s),
    returns(s, 'apresentar', '{v:"Professor"}'),
    '}',
    ...noMain(s),
    print(s, '{k:new} {t:Pessoa}().{f:apresentar}()'),
    print(s, '{k:new} {t:Aluno}().{f:apresentar}()'),
    print(s, '{k:new} {t:Professor}().{f:apresentar}()'),
  ]),
  /** Slide 19: desafio, a escola. */
  school: bySyntax((s) => [
    cls('Funcionario'),
    returns(s, 'apresentar', '{v:"Sou funcionário"}'),
    '}',
    cls('Professor', 'Funcionario'),
    ann(s),
    returns(s, 'apresentar', '{v:"Ensino Física"}'),
    '}',
    cls('Coordenador', 'Funcionario'),
    ann(s),
    returns(s, 'apresentar', '{k:super}.{f:apresentar}() + {v:" e coordeno"}'),
    '}',
    ...noMain(s),
    print(s, '{k:new} {t:Professor}().{f:apresentar}()'),
    print(s, '{k:new} {t:Coordenador}().{f:apresentar}()'),
  ]),
} satisfies Record<string, Snippet>;

/** Trechos de slides exclusivos de uma sintaxe (`syntaxes` no slide). */
export const only = {
  /** Slide 11 (TS/Java): `protected`; `@@` é o que se imprime. */
  protectedEmail: {
    ts: [
      cls('Pessoa'),
      '  {k:protected} {n:email}: {t:string} = {v:"ana@escola.com"};',
      '}',
      cls('Aluno', 'Pessoa'),
      returns('ts', 'contato', '{k:this}.{n:email}'),
      '}',
      create('ts', 'a', 'Aluno'),
      '{f:console.log}(@@);',
    ].join('\n'),
    java: [
      cls('Pessoa'),
      '  {k:protected} {t:String} {n:email} = {v:"ana@escola.com"};',
      '}',
      cls('Aluno', 'Pessoa'),
      returns('java', 'contato', '{k:this}.{n:email}'),
      '}',
      '{c:// no main}',
      create('java', 'a', 'Aluno'),
      '{f:System.out.println}(@@);',
    ].join('\n'),
  },
};
