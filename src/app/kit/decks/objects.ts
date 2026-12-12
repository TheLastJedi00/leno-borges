import type { BySyntax, ChestState, ObjectField, ObjectMethod, ObjectState, StackState, Syntax } from '../kit.data';
import { TYPE } from './chests';

// Peças das aulas de orientação a objetos: plantas (classes), objetos, baús que guardam o
// endereço de um objeto e a pilha com o `this`.

/** Linha `n` do JS/TS depois das classes; no Java, o `// no main` empurra uma linha para baixo. */
export const M = (n: number): BySyntax<number> => ({ js: n, ts: n, java: n + 1 });

/** Tipos escritos nos compartimentos da planta (em JS, o que o `typeof` responde). */
export const T = { text: TYPE['text'], int: TYPE['int'], bool: TYPE['bool'] };

/** Planta (classe): compartimentos com o tipo, sem valor, e os botões. */
export function plan(
  className: string,
  fields: [name: string, type: BySyntax][],
  methods: string[] = [],
  extra: Partial<ObjectState> = {},
): ObjectState {
  return {
    id: `planta-${className}`,
    className,
    blueprint: true,
    fields: fields.map(([name, type]) => ({ name, type })),
    methods: methods.map((name) => ({ name })),
    ...extra,
  };
}

/** Objeto construído: compartimentos com valor, os botões e o endereço (`#A1`). */
export function obj(
  className: string,
  address: string,
  fields: [name: string, value: string, extra?: Partial<ObjectField>][],
  methods: (string | ObjectMethod)[] = [],
  extra: Partial<ObjectState> = {},
): ObjectState {
  return {
    id: address,
    className,
    address,
    fields: fields.map(([name, value, more]) => ({ name, value, ...more })),
    methods: methods.map((m) => (typeof m === 'string' ? { name: m } : m)),
    ...extra,
  };
}

/** Baú que guarda o endereço de um objeto (a variável `a1`). No JS, o `typeof` diz `object`. */
export function ref(label: string, address: string, className: string, extra: Partial<ChestState> = {}): ChestState {
  return {
    id: label,
    label,
    item: address,
    shape: 'any',
    typeName: { js: 'object', ts: className, java: className },
    points: address,
    open: true,
    ...extra,
  };
}

type Vars = [name: string, value: string][];
const vars = (list: Vars) => list.map(([name, value]) => ({ name, value }));

/**
 * Pilha: a sala de baixo (arquivo no JS/TS, `main` no Java) e as salas das chamadas por cima,
 * com o `this` e os parâmetros, e o valor que o `return` da sala do topo está entregando.
 */
export function stack(calls: [name: string, vars: Vars][] = [], returning?: string, base: Vars = []): BySyntax<StackState> {
  const make = (s: Syntax): StackState => ({
    frames: [
      s === 'java' ? { name: 'main', vars: vars(base) } : { vars: vars(base) },
      ...calls.map(([name, v]) => ({ name, vars: vars(v) })),
    ],
    ...(returning ? { returning } : {}),
  });
  return { js: make('js'), ts: make('ts'), java: make('java') };
}
