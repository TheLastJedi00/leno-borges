import type { CodeMarkup, Syntax } from '../../kit.data';
import { type Ty, create, noMain, print, typed } from '../oop-code';

// Trechos de código da aula 4 da trilha POO. Mesma marcação e mesma convenção `// no main` das
// aulas anteriores. As áreas usam valores com casas decimais (2.25, 3.14, 3.75), que o JS e o
// `double` do Java imprimem igual (um inteiro sairia `6` no JS e `6.0` no Java). No Java, o
// `@Override` fica na mesma linha do método, para os trechos caberem ao lado do gaveteiro.
type Snippet = Record<Syntax, CodeMarkup>;

const bySyntax = (build: (s: Syntax) => (string | false)[]): Snippet => ({
  js: build('js').filter((l): l is string => l !== false).join('\n'),
  ts: build('ts').filter((l): l is string => l !== false).join('\n'),
  java: build('java').filter((l): l is string => l !== false).join('\n'),
});

const DOUBLE: Ty = ['number', 'double'];
const INT: Ty = ['number', 'int'];
const TEXT: Ty = ['string', 'String'];

/** `class Circulo extends Forma {` (ou sem mãe, ou com `implements`). */
const cls = (name: string, more = '') => `{k:class} {t:${name}}${more} {`;
const ext = (parent: string) => ` {k:extends} {t:${parent}}`;
const impl = (s: Syntax, ...contracts: string[]) =>
  s === 'js' ? '' : ` {k:implements} ${contracts.map((c) => `{t:${c}}`).join(', ')}`;

/** Método numa linha: `  area() { return 2.25; }`, com `@Override` no Java quando sobrescreve. */
const method = (
  s: Syntax,
  name: string,
  body: string,
  opts: { ret?: Ty; override?: boolean; pub?: boolean; params?: [string, Ty][] } = {},
) => {
  const [ts, java] = opts.ret ?? DOUBLE;
  const params = (opts.params ?? [])
    .map(([n, [pt, pj]]) => (s === 'java' ? `${typed(pj)} {n:${n}}` : s === 'ts' ? `{n:${n}}: ${typed(pt)}` : `{n:${n}}`))
    .join(', ');
  if (s === 'java') {
    const mods = `${opts.override ? '{k:@Override} ' : ''}${opts.pub ? '{k:public} ' : ''}`;
    return `  ${mods}${typed(java)} {f:${name}}(${params}) { ${body} }`;
  }
  if (s === 'ts') return `  {f:${name}}(${params}): ${typed(ts)} { ${body} }`;
  return `  {f:${name}}(${params}) { ${body} }`;
};

const area = (s: Syntax, value: string, override = true) =>
  method(s, 'area', `{k:return} ${value};`, { override });

/** Forma (com `area()` que devolve 0) e duas ou mais filhas, cada uma com a sua área. */
const shapes = (s: Syntax, kinds: [name: string, value: string][], base = true) => [
  ...(base ? [cls('Forma'), area(s, '{v:0}', false), '}'] : []),
  ...kinds.flatMap(([name, value]) => [cls(name, ext('Forma')), area(s, value), '}']),
];

const QUADRADO: [string, string] = ['Quadrado', '{v:1.5} * {v:1.5}'];
const CIRCULO: [string, string] = ['Circulo', '{v:3.14}'];
const TRIANGULO: [string, string] = ['Triangulo', '{v:3} * {v:2.5} / {v:2}'];

/** Lista de formas: `const formas = [...]` ou `Forma[] formas = { ... };`. */
const list = (s: Syntax, name: string, type: string, items: string[]) => {
  const values = items.map((i) => `{k:new} {t:${i}}()`).join(', ');
  return s === 'java' ? `{t:${type}}[] {n:${name}} = { ${values} };` : `{k:const} {n:${name}} = [${values}];`;
};

/** Laço que chama o mesmo método em cada objeto da lista. */
const each = (s: Syntax, list: string, item: string, type: string, call: string) =>
  s === 'java'
    ? `{k:for} ({t:${type}} {n:${item}} : {n:${list}}) {f:System.out.println}(${call});`
    : `{k:for} ({k:const} {n:${item}} {k:of} {n:${list}}) {f:console.log}(${call});`;

/** Variável do tipo da mãe: `const f = ...` (JS), `const f: Forma = ...` (TS), `Forma f = ...` (Java). */
const asParent = (s: Syntax, name: string, type: string, value: string) =>
  s === 'java'
    ? `{t:${type}} {n:${name}} = ${value};`
    : s === 'ts'
      ? `{k:const} {n:${name}}: {t:${type}} = ${value};`
      : `{k:const} {n:${name}} = ${value};`;

/** Interface `Pagavel` (TS/Java): o contrato com `pagar(valor)`. */
const pagavel = (s: Syntax) =>
  s === 'js'
    ? []
    : [
        '{k:interface} {t:Pagavel} {',
        s === 'java' ? '  {t:String} {f:pagar}({t:int} {n:valor});' : '  {f:pagar}({n:valor}: {t:number}): {t:string};',
        '}',
      ];

/** Cabeçalho de `pagar(valor)` de quem assina o contrato (no Java, público, como a interface exige). */
const pagarHead = (s: Syntax, param: string) =>
  s === 'java'
    ? `  {k:public} {t:String} {f:pagar}({t:int} {n:${param}}) {`
    : s === 'ts'
      ? `  {f:pagar}({n:${param}}: {t:number}): {t:string} {`
      : `  {f:pagar}({n:${param}}) {`;

/** `pagar` numa linha, com o parâmetro curto (`v`), para o checkout caber com o gaveteiro. */
const pagar = (s: Syntax, text: string) => `${pagarHead(s, 'v')} {k:return} {v:"${text} "} + {n:v}; }`;

/** `pagar` em três linhas, com o parâmetro `valor` (slide da interface). */
const pagarLong = (s: Syntax, text: string) => [
  pagarHead(s, 'valor'),
  `    {k:return} {v:"${text} "} + {n:valor};`,
  '  }',
];

export const code = {
  /** Slide 2: um `if` para cada tipo. */
  ifs: bySyntax((s) => [
    s === 'java'
      ? '{k:static} {t:double} {f:area}({t:String} {n:tipo}, {t:double} {n:a}, {t:double} {n:b}) {'
      : s === 'ts'
        ? '{k:function} {f:area}({n:tipo}: {t:string}, {n:a}: {t:number}, {n:b}: {t:number}): {t:number} {'
        : '{k:function} {f:area}({n:tipo}, {n:a}, {n:b}) {',
    s === 'java' ? '  {k:if} ({n:tipo}.{f:equals}({v:"retangulo"})) {' : '  {k:if} ({n:tipo} === {v:"retangulo"}) {',
    '    {k:return} {n:a} * {n:b};',
    s === 'java' ? '  } {k:else} {k:if} ({n:tipo}.{f:equals}({v:"triangulo"})) {' : '  } {k:else} {k:if} ({n:tipo} === {v:"triangulo"}) {',
    '    {k:return} {n:a} * {n:b} / {v:2};',
    '  }',
    '  {k:return} {v:0};',
    '}',
    ...noMain(s),
    print(s, '{f:area}({v:"triangulo"}, {v:3}, {v:2.5})'),
  ]),
  /** Slide 3: a mesma chamada em objetos diferentes. */
  sameCall: bySyntax((s) => [
    ...shapes(s, [QUADRADO, CIRCULO]),
    ...noMain(s),
    list(s, 'formas', 'Forma', ['Quadrado', 'Circulo']),
    each(s, 'formas', 'f', 'Forma', '{n:f}.{f:area}()'),
  ]),
  /** Slide 4: a variável do tipo da mãe. */
  parentType: bySyntax((s) => [
    ...shapes(s, [CIRCULO]),
    ...noMain(s),
    asParent(s, 'f', 'Forma', '{k:new} {t:Circulo}()'),
    print(s, '{n:f}.{f:area}()'),
  ]),
  /** Slide 5: um tipo novo, o mesmo laço. */
  newType: bySyntax((s) => [
    ...shapes(s, [QUADRADO, TRIANGULO]),
    ...noMain(s),
    list(s, 'formas', 'Forma', ['Quadrado', 'Triangulo']),
    each(s, 'formas', 'f', 'Forma', '{n:f}.{f:area}()'),
  ]),
  /** Slide 6: exercício de prever, a soma das áreas. */
  sum: bySyntax((s) => [
    cls('Forma'),
    method(s, 'area', '{k:return} {v:0};', { ret: INT }),
    '}',
    cls('Retangulo', ext('Forma')),
    method(s, 'area', '{k:return} {v:6};', { ret: INT, override: true }),
    '}',
    `${cls('Quadrado', ext('Retangulo'))}}`,
    ...noMain(s),
    list(s, 'formas', 'Forma', ['Retangulo', 'Quadrado', 'Forma']),
    s === 'java' ? '{t:int} {n:total} = {v:0};' : '{k:let} {n:total} = {v:0};',
    s === 'java'
      ? '{k:for} ({t:Forma} {n:f} : {n:formas}) {n:total} += {n:f}.{f:area}();'
      : '{k:for} ({k:const} {n:f} {k:of} {n:formas}) {n:total} += {n:f}.{f:area}();',
    print(s, '{n:total}'),
  ]),
  /** Slide 7: a classe abstrata não vira objeto. */
  abstract: {
    js: [
      cls('Forma'),
      '  {f:area}() { {k:throw} {k:new} {t:Error}({v:"implemente area()"}); }',
      '}',
      create('js', 'f', 'Forma'),
      print('js', '{n:f}.{f:area}()'),
    ].join('\n'),
    ts: ['{k:abstract} {k:class} {t:Forma} {', '  {k:abstract} {f:area}(): {t:number};', '}', create('ts', 'f', 'Forma')].join(
      '\n',
    ),
    java: [
      '{k:abstract} {k:class} {t:Forma} {',
      '  {k:abstract} {t:double} {f:area}();',
      '}',
      '{c:// no main}',
      create('java', 'f', 'Forma'),
    ].join('\n'),
  },
  /** Slide 8: a filha esquece o método abstrato. */
  forgotAbstract: {
    js: [
      cls('Forma'),
      '  {f:area}() { {k:throw} {k:new} {t:Error}({v:"implemente area()"}); }',
      '}',
      `${cls('Hexagono', ext('Forma'))}}`,
      create('js', 'h', 'Hexagono'),
      print('js', '{n:h}.{f:area}()'),
    ].join('\n'),
    ts: [
      '{k:abstract} {k:class} {t:Forma} {',
      '  {k:abstract} {f:area}(): {t:number};',
      '}',
      `${cls('Hexagono', ext('Forma'))}}`,
      create('ts', 'h', 'Hexagono'),
    ].join('\n'),
    java: [
      '{k:abstract} {k:class} {t:Forma} {',
      '  {k:abstract} {t:double} {f:area}();',
      '}',
      `${cls('Hexagono', ext('Forma'))}}`,
      '{c:// no main}',
      create('java', 'h', 'Hexagono'),
    ].join('\n'),
  },
  /** Slide 9: a interface (no JS, basta ter o método). */
  contract: bySyntax((s) => [
    ...pagavel(s),
    cls('Pix', impl(s, 'Pagavel')),
    ...pagarLong(s, 'Pix de'),
    '}',
    ...noMain(s),
    s === 'js' ? create(s, 'p', 'Pix') : asParent(s, 'p', 'Pagavel', '{k:new} {t:Pix}()'),
    print(s, '{n:p}.{f:pagar}({v:50})'),
  ]),
  /** Slide 13: `instanceof`. */
  instanceOf: bySyntax((s) => [
    ...shapes(s, [CIRCULO]),
    ...noMain(s),
    asParent(s, 'f', 'Forma', '{k:new} {t:Circulo}()'),
    `{k:if} ({n:f} {k:instanceof} {t:Circulo}) ${print(s, '{v:"É círculo"}')}`,
  ]),
  /** Slide 15: exercício, escolha a forma (`@@` é o objeto). */
  pickShape: bySyntax((s) => [
    ...shapes(s, [QUADRADO, CIRCULO]),
    ...noMain(s),
    asParent(s, 'f', 'Forma', '@@'),
    print(s, '{n:f}.{f:area}()'),
  ]),
  /** Slide 18: desafio, o checkout. */
  checkout: bySyntax((s) => [
    ...pagavel(s),
    cls('Pix', impl(s, 'Pagavel')),
    pagar(s, 'Pix de'),
    '}',
    cls('Cartao', impl(s, 'Pagavel')),
    pagar(s, 'Cartão de'),
    '}',
    ...noMain(s),
    list(s, 'meios', 'Pagavel', ['Pix', 'Cartao']),
    each(s, 'meios', 'm', 'Pagavel', '{n:m}.{f:pagar}({v:50})'),
  ]),
} satisfies Record<string, Snippet>;

/** Trechos de slides exclusivos de uma sintaxe (`syntaxes` no slide). */
export const only = {
  /** Slide 10 (TS/Java): uma classe, dois contratos. */
  twoContracts: {
    ts: [
      '{k:interface} {t:Nadador} { {f:nadar}(): {t:string}; }',
      '{k:interface} {t:Voador} { {f:voar}(): {t:string}; }',
      cls('Pato', impl('ts', 'Nadador', 'Voador')),
      method('ts', 'nadar', '{k:return} {v:"Nadando"};', { ret: TEXT }),
      method('ts', 'voar', '{k:return} {v:"Voando"};', { ret: TEXT }),
      '}',
      create('ts', 'pato', 'Pato'),
      print('ts', '{n:pato}.{f:nadar}()'),
      print('ts', '{n:pato}.{f:voar}()'),
    ].join('\n'),
    java: [
      '{k:interface} {t:Nadador} { {t:String} {f:nadar}(); }',
      '{k:interface} {t:Voador} { {t:String} {f:voar}(); }',
      cls('Pato', impl('java', 'Nadador', 'Voador')),
      method('java', 'nadar', '{k:return} {v:"Nadando"};', { ret: TEXT, pub: true }),
      method('java', 'voar', '{k:return} {v:"Voando"};', { ret: TEXT, pub: true }),
      '}',
      '{c:// no main}',
      create('java', 'pato', 'Pato'),
      print('java', '{n:pato}.{f:nadar}()'),
      print('java', '{n:pato}.{f:voar}()'),
    ].join('\n'),
  },
  /** Slide 11 (TS/Java): o contrato não cumprido. */
  brokenContract: {
    ts: [...pagavel('ts'), `${cls('Boleto', impl('ts', 'Pagavel'))}}`, create('ts', 'b', 'Boleto')].join('\n'),
    java: [...pagavel('java'), `${cls('Boleto', impl('java', 'Pagavel'))}}`, '{c:// no main}', create('java', 'b', 'Boleto')].join(
      '\n',
    ),
  },
  /** Slide 14 (Java): a sobrecarga escolhe pela etiqueta da variável. */
  overload: [
    '{k:class} {t:Forma} {}',
    '{k:class} {t:Circulo} {k:extends} {t:Forma} {}',
    `{k:static} {k:void} {f:imprimir}({t:Forma} {n:f}) { ${print('java', '{v:"Forma"}')} }`,
    `{k:static} {k:void} {f:imprimir}({t:Circulo} {n:c}) { ${print('java', '{v:"Circulo"}')} }`,
    '{c:// no main}',
    '{t:Forma} {n:f} = {k:new} {t:Circulo}();',
    '{f:imprimir}({n:f});',
    '{f:imprimir}({k:new} {t:Circulo}());',
  ].join('\n'),
};
