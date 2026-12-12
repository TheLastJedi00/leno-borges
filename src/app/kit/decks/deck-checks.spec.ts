import type { Deck, ObjectState, SceneStep } from '../kit.data';
import {
  branchProblems,
  jsOutputProblems,
  nodeFormat,
  objectProblems,
  runJs,
  stackProblems,
  traceProblems,
} from './deck-checks';

const deck = (output: string, answers: boolean[], goals = ['Entra']): Deck => ({
  slides: [
    {
      id: 'b',
      kind: 'branch',
      depth: 'extra',
      tag: 'Exercício',
      title: 't',
      lead: 'l',
      notes: ['n'],
      variable: 'idade',
      code: `{k:let} {n:idade} = {v:@@};\n{k:if} ({n:idade} >= {v:18}) {f:console.log}({v:"Entra"});`,
      flow: { conditions: ['idade >= 18'], outcomes: ['"Entra"'] },
      choices: [{ value: '20', answers, output }],
      goals,
    },
  ],
});

describe('branchProblems', () => {
  it('aceita saída, caminho e desafios que batem', () => {
    expect(branchProblems(deck('Entra', [true]))).toEqual([]);
  });

  it('acusa saída errada, caminho errado e desafio sem solução', () => {
    expect(branchProblems(deck('Sai', [true])).length).toBe(3);
    expect(branchProblems(deck('Entra', [false]))).toEqual([
      'b, valor 20: fluxograma termina em "", a saída é "Entra"',
    ]);
    expect(branchProblems(deck('Entra', [true], ['Entra', 'X'])).length).toBe(1);
  });
});

describe('branchProblems com triagem', () => {
  const sw = (output: string): Deck => ({
    slides: [
      {
        id: 's',
        kind: 'branch',
        depth: 'extra',
        tag: 'Exercício',
        title: 't',
        lead: 'l',
        notes: ['n'],
        variable: 'dia',
        code: `{k:let} {n:dia} = {v:@@};\n{k:switch} ({n:dia}) {\n  {k:case} {v:1}: {f:console.log}({v:"Dom"});\n  {k:default}: {f:console.log}({v:"?"});\n}`,
        sorter: { cases: [{ label: '1', out: '"Dom"' }], fallback: { out: '"?"' } },
        choices: [{ value: '1', output }],
        goals: [output],
      },
    ],
  });

  it('confere o que a queda imprime', () => {
    expect(branchProblems(sw('Dom\n?'))).toEqual([]);
    expect(branchProblems(sw('Dom')).length).toBe(2);
  });
});

describe('runJs', () => {
  it('imprime listas como o console.log do Node', () => {
    expect(runJs('console.log(["maçã", "uva"]);')).toBe("[ 'maçã', 'uva' ]");
    expect(runJs('console.log([10, 9, 1].sort());')).toBe('[ 1, 10, 9 ]');
    expect(runJs('console.log([]);')).toBe('[]');
    expect(runJs('console.log("maçã", 3);')).toBe('maçã 3');
  });

  it('aspas dentro da lista como o Node', () => {
    expect(nodeFormat(["d'água", 'x'])).toBe(`[ "d'água", 'x' ]`);
    expect(nodeFormat([undefined, true])).toBe('[ undefined, true ]');
  });
});

describe('noRun', () => {
  const scene = (noRun: boolean): Deck => ({
    slides: [
      {
        id: 'infinito',
        kind: 'scene',
        depth: 'core',
        title: 't',
        notes: ['n'],
        noRun,
        code: '{f:console.log}({v:1});',
        steps: [{ output: '1 1 1 ...' }],
      },
    ],
  });

  it('a cena com noRun não roda nas conferências', () => {
    expect(jsOutputProblems(scene(false)).length).toBe(1);
    expect(jsOutputProblems(scene(true))).toEqual([]);
  });
});

describe('traceProblems', () => {
  const trace = (rows: string[][], end?: number): Deck => ({
    slides: [
      {
        id: 'mesa',
        kind: 'trace',
        depth: 'extra',
        tag: 'Aprofundamento',
        title: 't',
        notes: ['n'],
        code: [
          '{k:let} {n:i} = {v:1};',
          '{k:while} ({n:i} <= {v:3}) {',
          '  {f:console.log}({n:i});',
          '  {n:i}++;',
          '}',
        ].join(String.fromCharCode(10)),
        columns: [
          { head: 'Volta' },
          { head: '{n:i}', js: 'i' },
          { head: '{n:i} <= {v:3}', js: 'i <= 3' },
          { head: 'Imprime', out: true },
        ],
        rows: rows.map((cells) => ({ cells })),
        at: 3,
        end,
      },
    ],
  });
  const ok = [
    ['1', '1', 'true', '1'],
    ['2', '2', 'true', '2'],
    ['3', '3', 'true', '3'],
    ['', '4', 'false', ''],
  ];

  it('anota cada volta e o fim do laço', () => {
    expect(traceProblems(trace(ok, 6))).toEqual([]);
  });

  it('acusa célula errada e linha a menos', () => {
    const wrong = ok.map((r) => [...r]);
    wrong[1][3] = '3';
    expect(traceProblems(trace(wrong, 6)).length).toBe(1);
    expect(traceProblems(trace(ok))[0]).toContain('3 anotações');
  });
});

describe('stackProblems', () => {
  const scene = (after: SceneStep): Deck => ({
    slides: [
      {
        id: 'p',
        kind: 'scene',
        depth: 'core',
        title: 't',
        notes: ['n'],
        steps: [
          { stack: { js: { frames: [{}, { name: 'dobro', vars: [{ name: 'n', value: '4' }] }], returning: '8' }, java: { frames: [{ name: 'main' }, { name: 'dobro' }], returning: '8' } } },
          after,
        ],
      },
    ],
  });
  const closed = { js: { frames: [{}] }, java: { frames: [{ name: 'main' }] } };

  it('aceita o return que fecha a sala e chega ao baú', () => {
    expect(stackProblems(scene({ stack: closed, chests: [{ id: 'r', item: '8' }] }), ['js', 'java'])).toEqual([]);
  });

  it('acusa sala que não fecha, valor que não chega e main sem nome', () => {
    expect(stackProblems(scene({ chests: [{ id: 'r', item: '8' }] }), ['js'])).toEqual([
      'p (js), etapa 1: o return não fecha a sala do topo na etapa seguinte',
    ]);
    expect(stackProblems(scene({ stack: closed, output: '9' }), ['js'])).toEqual([
      'p (js), etapa 1: o valor 8 não chega a um baú nem à saída',
    ]);
    const noMain = scene({ stack: { frames: [{}] }, output: '8' });
    expect(stackProblems(noMain, ['java']).some((p) => p.includes('não é o main'))).toBeTrue();
  });

  it('exercício: o valor devolvido é o que aparece', () => {
    const branch = (returns: string): Deck => ({
      slides: [
        {
          id: 'b',
          kind: 'branch',
          depth: 'extra',
          tag: 'Exercício',
          title: 't',
          lead: 'l',
          notes: ['n'],
          variable: 'nota',
          code: '{f:console.log}({v:"Ok"});',
          stack: { frames: [{}, { name: 'f', vars: [{ name: 'nota', value: '' }] }] },
          choices: [{ value: '8', output: 'Ok', returns }],
          goals: ['Ok'],
        },
      ],
    });
    expect(stackProblems(branch('"Ok"'), ['js'])).toEqual([]);
    expect(stackProblems(branch('"No"'), ['js']).length).toBe(1);
  });
});

describe('objectProblems', () => {
  const scene = (steps: SceneStep[]): Deck => ({
    slides: [{ id: 'o', kind: 'scene', depth: 'core', title: 't', notes: ['n'], steps }],
  });
  const aluno = { id: 'a1', className: 'Aluno', address: '#A1', fields: [{ name: 'nome', value: '"Ana"' }] };

  it('aceita baú que guarda o endereço do objeto da cena', () => {
    const steps: SceneStep[] = [
      { objects: [aluno], chests: [{ id: 'a1', label: 'a1', item: '#A1', points: 'a1' }] },
    ];
    expect(objectProblems(scene(steps), ['js'])).toEqual([]);
  });

  it('acusa endereço errado, objeto ausente, endereço repetido e planta com valor', () => {
    const steps: SceneStep[] = [
      {
        objects: [
          aluno,
          { ...aluno, id: 'a2' },
          { id: 'p', className: 'Aluno', blueprint: true, fields: [{ name: 'nome', value: '"x"' }] },
        ],
        chests: [
          { id: 'a1', label: 'a1', item: '#A9', points: 'a1' },
          { id: 'a3', label: 'a3', item: '#A1', points: 'zz' },
        ],
      },
    ];
    expect(objectProblems(scene(steps), ['js']).length).toBe(4);
  });
});

describe('objectProblems com cadeado', () => {
  const scene = (steps: SceneStep[]): Deck => ({
    slides: [{ id: 'c', kind: 'scene', depth: 'core', title: 't', notes: ['n'], steps }],
  });
  const conta = (saldo: string) => ({
    id: '#C1',
    className: 'Conta',
    address: '#C1',
    fields: [{ name: 'saldo', value: saldo, locked: true }],
  });
  const frames = (self?: string) => ({
    frames: [{}, ...(self ? [{ name: 'depositar', vars: [{ name: 'this', value: self }] }] : [])],
  });

  it('aceita o privado mudando com um método do objeto no topo da pilha', () => {
    expect(objectProblems(scene([{ objects: [conta('100')] }, { objects: [conta('150')], stack: frames('#C1') }]), ['js'])).toEqual([]);
  });

  it('acusa o privado mudando de fora (sem sala ou com o this de outro objeto)', () => {
    expect(objectProblems(scene([{ objects: [conta('100')] }, { objects: [conta('-500')] }]), ['js']).length).toBe(1);
    expect(objectProblems(scene([{ objects: [conta('100')] }, { objects: [conta('0')], stack: frames('#C2') }]), ['js']).length).toBe(1);
  });
});

describe('objectProblems com herança', () => {
  const deckWith = (o: ObjectState): Deck => ({
    slides: [{ id: 'h', kind: 'scene', depth: 'core', title: 't', notes: ['n'], steps: [{ objects: [o] }] }],
  });
  const aluno: ObjectState = {
    id: '#A1',
    className: 'Aluno',
    address: '#A1',
    parent: 'Pessoa',
    fields: [{ name: 'nome', value: '"Ana"', inherited: 'Pessoa' }],
    methods: [{ name: 'apresentar', inherited: 'Pessoa', overridden: true }],
  };

  it('aceita o herdado de uma mãe do objeto', () => {
    expect(objectProblems(deckWith(aluno), ['js'])).toEqual([]);
  });

  it('acusa herdado de quem não é mãe e sobrescrito sem mãe', () => {
    expect(objectProblems(deckWith({ ...aluno, parent: undefined }), ['js']).length).toBe(2);
    expect(objectProblems(deckWith({ ...aluno, methods: [{ name: 'apresentar', overridden: true }] }), ['js']).length).toBe(1);
  });
});

describe('objectProblems com contratos e classes abstratas', () => {
  const deckWith = (o: ObjectState): Deck => ({
    slides: [{ id: 'c', kind: 'scene', depth: 'core', title: 't', notes: ['n'], steps: [{ objects: [o] }] }],
  });
  const pix: ObjectState = {
    id: '#X1',
    className: 'Pix',
    address: '#X1',
    fields: [],
    methods: [{ name: 'pagar' }],
    contracts: [{ name: 'Pagavel', methods: ['pagar'] }],
  };

  it('aceita o objeto com os botões exigidos e a planta abstrata', () => {
    expect(objectProblems(deckWith(pix), ['ts'])).toEqual([]);
    const forma: ObjectState = { id: 'f', className: 'Forma', blueprint: true, abstract: true, fields: [], methods: [{ name: 'area', abstract: true }] };
    expect(objectProblems(deckWith(forma), ['ts'])).toEqual([]);
  });

  it('acusa contrato sem o botão (a não ser no erro) e abstrata virando objeto', () => {
    expect(objectProblems(deckWith({ ...pix, methods: [] }), ['ts']).length).toBe(1);
    expect(objectProblems(deckWith({ ...pix, methods: [], error: true }), ['ts'])).toEqual([]);
    expect(objectProblems(deckWith({ ...pix, abstract: true }), ['ts']).length).toBe(1);
  });
});

describe('branchProblems com valor marcado', () => {
  it('troca o @@ por um valor com marcação antes de rodar', () => {
    const deck: Deck = {
      slides: [
        {
          id: 'b',
          kind: 'branch',
          depth: 'extra',
          title: 't',
          lead: 'l',
          notes: ['n'],
          variable: 'x',
          code: '{k:const} {n:x} = @@;\n{f:console.log}({n:x});',
          choices: [{ value: '{t:String}({v:2})', output: '2' }],
          goals: ['2'],
        },
      ],
    };
    expect(branchProblems(deck)).toEqual([]);
  });
});
