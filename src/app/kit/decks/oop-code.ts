import type { Syntax } from '../kit.data';

// Ajudantes de código das aulas de orientação a objetos: imprimir, a linha `// no main`, tipos,
// atributos, métodos e `new`, por sintaxe. Mesma marcação dos trechos ({k:} {t:} {n:} {v:} {f:} {c:}).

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

