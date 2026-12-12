import type { BySyntax, Deck, ObjectMethod, ObjectState, StackState } from '../../kit.data';
import { M, T, obj, plan, ref, stack } from '../objects';
import { code, only } from './code';

// Aula 3 da trilha Programação Orientada a Objetos. Conteúdo em PT; roteiro em
// .specs/016 - Heranca/context.md
// Metáfora: a planta da filha montada sobre a da mãe (uma faixa por classe, a herdada em tom
// apagado); o botão sobrescrito ganha a tampa da filha, e o super acende o botão da mãe por baixo.

/** Linha `js` no JS e no TS e `java` no Java (o `@Override` e o `// no main` mudam a conta). */
const L = (js: number, java: number): BySyntax<number> => ({ js, ts: js, java });

/** Botão herdado de Pessoa, sobrescrito ou não, aceso ou não. */
const apresentar = (extra: Partial<ObjectMethod> = {}): ObjectMethod => ({
  name: 'apresentar',
  inherited: 'Pessoa',
  ...extra,
});

/** Aluno #A1 (filha de Pessoa): nome herdado, nota própria. */
const aluno = (
  nome: string,
  nota: string,
  how: { focus?: 'nome' | 'nota'; method?: Partial<ObjectMethod> } = {},
): ObjectState =>
  obj(
    'Aluno',
    '#A1',
    [
      ['nome', nome, { inherited: 'Pessoa', focus: how.focus === 'nome' }],
      ['nota', nota, { focus: how.focus === 'nota' }],
    ],
    [apresentar(how.method)],
    { parent: 'Pessoa' },
  );

/** Aluno #A1 só com a nota e o apresentar sobrescrito (slide do super.apresentar). */
const alunoNota = (active?: ObjectMethod['active']): ObjectState =>
  obj('Aluno', '#A1', [['nota', '9']], [apresentar({ overridden: true, active })], { parent: 'Pessoa' });

/** Professor #P1 (filha de Pessoa) com o apresentar sobrescrito. */
const professor = (active?: ObjectMethod['active']): ObjectState =>
  obj('Professor', '#P1', [['nome', '""', { inherited: 'Pessoa' }]], [apresentar({ overridden: true, active })], {
    parent: 'Pessoa',
  });

const PLANTA_PESSOA = plan('Pessoa', [['nome', T.text]], ['apresentar']);
const PLANTA_ALUNO: ObjectState = {
  ...plan('Aluno', [['nota', T.int]]),
  parent: 'Pessoa',
  fields: [
    { name: 'nome', type: T.text, inherited: 'Pessoa' },
    { name: 'nota', type: T.int },
  ],
  methods: [apresentar()],
};

type Vars = [name: string, value: string][];
/** Salas dos construtores: `Aluno.constructor` no JS/TS, `Aluno` no Java, por cima da sala de baixo. */
const ctors = (calls: [cls: string, vars: Vars][]): BySyntax<StackState> => {
  const frames = (named: (cls: string) => string) =>
    calls.map(([cls, vars]) => ({ name: named(cls), vars: vars.map(([name, value]) => ({ name, value })) }));
  return {
    js: { frames: [{ vars: [] }, ...frames((c) => `${c}.constructor`)] },
    ts: { frames: [{ vars: [] }, ...frames((c) => `${c}.constructor`)] },
    java: { frames: [{ name: 'main', vars: [] }, ...frames((c) => c)] },
  };
};

const SUPER_ALUNO: Vars = [
  ['this', '#A1'],
  ['nome', '"Ana"'],
  ['nota', '9'],
];

const JS_SUPER =
  "ReferenceError: Must call super constructor in derived class before accessing 'this' or returning from derived constructor";
const TS_SUPER = "error: Constructors for derived classes must contain a 'super' call.";
const JAVA_SUPER = 'error: constructor Pessoa in class Pessoa cannot be applied to given types;';
const TS_TYPO =
  "error: This member cannot have an 'override' modifier because it is not declared in the base class 'Pessoa'. Did you mean 'apresentar'?";
const JAVA_TYPO = 'error: method does not override or implement a method from a supertype';

export const deck: Deck = {
  slides: [
    // 1 · E
    {
      id: 'capa',
      kind: 'cover',
      depth: 'core',
      eyebrow: 'Programação Orientada a Objetos',
      title: 'Herança',
      subtitle: 'Escrever uma vez o que várias classes têm em comum',
      notes: [
        'Retomar as aulas 1 e 2: classe, objeto, construtor, privado',
        'Pergunta de abertura: o que um aluno e um professor têm em comum num sistema de escola?',
        'Hoje: o terceiro pilar, a herança',
      ],
    },

    // 2 · E
    {
      id: 'problema',
      kind: 'scene',
      depth: 'core',
      noRun: true,
      title: 'Classes que se repetem',
      description: 'As plantas de Aluno e Professor lado a lado, cada uma com nome e apresentar iguais.',
      code: code.repeated,
      steps: [
        {
          caption: 'Aluno tem nome, nota e apresentar.',
          activeLine: 4,
          objects: [plan('Aluno', [['nome', T.text], ['nota', T.int]], ['apresentar'])],
        },
        {
          caption: 'Professor tem nome, disciplina e... o mesmo apresentar.',
          activeLine: 9,
          objects: [
            plan('Aluno', [['nome', T.text], ['nota', T.int]], ['apresentar']),
            plan('Professor', [['nome', T.text], ['disciplina', T.text]], ['apresentar']),
          ],
        },
        {
          caption: 'Mudar o jeito de se apresentar é mudar nas duas. E no Coordenador, no Monitor...',
          activeLine: null,
        },
      ],
      notes: [
        'Mesma dor das funções (aula 9 de Lógica): código repetido, agora entre classes',
        'Com 5 tipos de pessoa, seriam 5 cópias de nome e apresentar',
        'Pergunta: o que aluno e professor são, os dois? Pessoas',
      ],
    },

    // 3 · E
    {
      id: 'extends',
      kind: 'scene',
      depth: 'core',
      title: 'extends: a filha herda da mãe',
      description: 'A planta de Aluno aparece em camadas: em cima a nota, embaixo a faixa de Pessoa com nome e apresentar.',
      code: code.extends,
      steps: [
        {
          caption: 'O que é comum vai para a classe Pessoa: nome e apresentar.',
          value: '{n:a}.{f:apresentar}()',
          activeLine: 1,
          objects: [PLANTA_PESSOA],
        },
        {
          caption: 'class Aluno extends Pessoa: o Aluno herda tudo da Pessoa e escreve só a nota.',
          activeLine: 5,
          objects: [PLANTA_PESSOA, PLANTA_ALUNO],
        },
      ],
      notes: [
        'Pessoa é a classe mãe (ou superclasse); Aluno é a filha (subclasse)',
        'extends: "estende", acrescenta à mãe',
        'A faixa de baixo, apagada, é o que veio da Pessoa: está no Aluno sem estar escrito nele',
      ],
    },

    // 4 · E
    {
      id: 'usa-o-herdado',
      kind: 'scene',
      depth: 'core',
      title: 'A filha usa o que herdou',
      description: 'O objeto Aluno em #A1 tem as duas faixas; apresentar, herdado de Pessoa, devolve Sou Ana.',
      code: code.extends,
      steps: [
        {
          caption: 'O objeto Aluno nasce com as duas faixas: a própria e a da Pessoa.',
          value: '{n:a}.{f:apresentar}()',
          activeLine: M(8),
          objects: [aluno('""', '0')],
          chests: [ref('a', '#A1', 'Aluno')],
        },
        {
          caption: 'nome não está escrito em Aluno, mas existe: veio da Pessoa.',
          activeLine: M(9),
          objects: [aluno('"Ana"', '0', { focus: 'nome' })],
        },
        {
          caption: 'apresentar também: o botão herdado funciona no Aluno.',
          activeLine: M(10),
          objects: [aluno('"Ana"', '0', { method: { active: true } })],
          stack: stack([['apresentar', [['this', '#A1']]]], '"Sou Ana"'),
        },
        {
          caption: 'A filha usa o que herdou como se fosse dela.',
          objects: [aluno('"Ana"', '0')],
          stack: stack(),
          output: 'Sou Ana',
        },
        {
          caption: {
            js: 'O contrário não vale: uma Pessoa não tem nota. O JavaScript devolve undefined.',
            ts: 'O contrário não vale: uma Pessoa não tem nota. O TypeScript recusa.',
            java: 'O contrário não vale: uma Pessoa não tem nota. O Java não compila.',
          },
          value: '{k:new} {t:Pessoa}().{n:nota}',
          activeLine: M(10),
          objects: [aluno('"Ana"', '0'), obj('Pessoa', '#P1', [['nome', '""']], ['apresentar'], { error: true })],
          stack: null,
          output: {
            js: 'undefined',
            ts: "error: Property 'nota' does not exist on type 'Pessoa'.",
            java: 'error: cannot find symbol',
          },
          outputTone: { js: 'ok', ts: 'error', java: 'error' },
        },
      ],
      notes: [
        'A herança vai da mãe para a filha, nunca o contrário',
        'Todo Aluno é uma Pessoa; nem toda Pessoa é um Aluno',
        'Mudar apresentar na Pessoa muda em todas as filhas de uma vez',
      ],
    },

    // 5 · E
    {
      id: 'super',
      kind: 'scene',
      depth: 'core',
      title: 'super(...): a mãe monta a parte dela',
      description: 'O construtor do Aluno chama super(nome); a sala do construtor da Pessoa abre por cima e preenche o nome.',
      code: code.superCtor,
      steps: [
        {
          caption: 'new Aluno("Ana", 9): abre a sala do construtor do Aluno.',
          activeLine: M(12),
          objects: [aluno('…', '…')],
          stack: ctors([['Aluno', SUPER_ALUNO]]),
        },
        {
          caption: 'super(nome) chama o construtor da mãe: a sala da Pessoa abre por cima.',
          activeLine: 8,
          stack: ctors([
            ['Aluno', SUPER_ALUNO],
            ['Pessoa', [['this', '#A1'], ['nome', '"Ana"']]],
          ]),
        },
        {
          caption: 'A Pessoa preenche a faixa dela: o nome.',
          activeLine: 3,
          objects: [aluno('"Ana"', '…', { focus: 'nome' })],
        },
        {
          caption: 'De volta ao Aluno, que preenche a parte dele: a nota.',
          activeLine: 9,
          objects: [aluno('"Ana"', '9', { focus: 'nota' })],
          stack: ctors([['Aluno', SUPER_ALUNO]]),
        },
        {
          caption: 'Cada classe cuida dos próprios atributos.',
          activeLine: M(12),
          objects: [aluno('"Ana"', '9')],
          chests: [ref('a', '#A1', 'Aluno')],
          stack: null,
        },
      ],
      notes: [
        'super(...) roda o construtor da mãe com os argumentos dados',
        'Tem que vir antes de usar this: a parte da mãe é montada primeiro',
        'Se a mãe mudar a regra do nome, a filha não precisa mudar nada',
      ],
    },

    // 6 · A
    {
      id: 'sem-super',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Esquecer o super',
      code: code.noSuper,
      steps: [
        {
          caption: 'O construtor do Aluno sem a chamada super(nome).',
          activeLine: 7,
        },
        {
          caption: {
            js: 'O JavaScript para ao criar o objeto: a mãe não foi montada.',
            ts: 'O TypeScript recusa: o construtor da filha precisa do super.',
            java: 'O Java chama super() sozinho, e a Pessoa não tem construtor vazio.',
          },
          activeLine: M(9),
          output: { js: JS_SUPER, ts: TS_SUPER, java: JAVA_SUPER },
          outputTone: 'error',
        },
      ],
      notes: [
        'JS: o erro só aparece quando o new roda (em tempo de execução)',
        'TS: também acusa o this antes do super (TS17009)',
        'Java: sem super(...), o compilador põe super() sozinho; com uma mãe sem construtor vazio, não compila',
      ],
    },

    // 7 · E
    {
      id: 'e-um-ou-tem-um',
      kind: 'cards',
      depth: 'core',
      title: 'É um ou tem um?',
      lead: 'A pergunta que decide se é herança.',
      cards: [
        {
          title: 'É um: herança',
          value: '{k:class} {t:Aluno} {k:extends} {t:Pessoa}',
          text: 'Aluno é uma pessoa. Tudo o que vale para pessoa vale para aluno.',
        },
        {
          title: 'Tem um: atributo',
          value: '{n:motor} = {k:new} {t:Motor}()',
          text: 'Carro tem um motor. O motor é uma peça do carro, não a mãe dele.',
        },
        {
          title: 'A armadilha',
          value: '{k:class} {t:Carro} {k:extends} {t:Motor}',
          text: 'Herdar só para aproveitar código. Carro não é um motor.',
        },
      ],
      notes: [
        'Teste: leia em voz alta "todo X é um Y"; se soar estranho, não é herança',
        'Ter um atributo de outra classe é composição (slide 15)',
        'Herança errada prende a filha a tudo o que a mãe tem e terá',
      ],
    },

    // 8 · E
    {
      id: 'sobrescrever',
      kind: 'scene',
      depth: 'core',
      title: 'Sobrescrever: a filha faz do seu jeito',
      description: 'O botão apresentar do Professor ganha a tampa da filha; ao apertar, roda a versão do Professor.',
      code: code.override,
      steps: [
        {
          caption: {
            js: 'Professor escreve de novo o apresentar, com o mesmo nome.',
            ts: 'Professor escreve de novo o apresentar, com o mesmo nome.',
            java: 'Professor escreve de novo o apresentar, marcado com @Override.',
          },
          activeLine: L(6, 7),
          objects: [professor()],
        },
        {
          caption: 'O botão herdado ganhou a tampa do Professor: apertar roda a versão dele.',
          activeLine: L(9, 11),
          objects: [professor('own')],
          chests: [ref('p', '#P1', 'Professor')],
          stack: stack([['apresentar', [['this', '#P1']]]], '"Ensino Física"'),
        },
        {
          caption: 'A versão da Pessoa continua lá, por baixo, para quem não sobrescreveu.',
          objects: [professor()],
          stack: stack(),
          output: 'Ensino Física',
        },
      ],
      notes: [
        'Sobrescrever (override): mesmo nome, mesmos parâmetros, outro corpo',
        'Diferente de sobrecarga (aula 9): lá, mesmo nome com parâmetros diferentes',
        'Java: @Override é opcional, mas pega erros (slide 10). TS: override, também no slide 10',
      ],
    },

    // 9 · E
    {
      id: 'super-metodo',
      kind: 'scene',
      depth: 'core',
      title: 'super.metodo(): aproveitar e acrescentar',
      description: 'O apresentar do Aluno chama super.apresentar(): acendem a tampa e o botão da Pessoa por baixo.',
      code: code.superMethod,
      steps: [
        {
          caption: 'apresentar() no Aluno: roda a versão do Aluno.',
          activeLine: L(10, 12),
          objects: [alunoNota('own')],
          stack: stack([['apresentar', [['this', '#A1']]]]),
        },
        {
          caption: 'super.apresentar() chama a versão da mãe: acende o botão de baixo.',
          activeLine: L(7, 8),
          objects: [alunoNota('both')],
          stack: stack([
            ['apresentar', [['this', '#A1']]],
            ['super.apresentar', [['this', '#A1']]],
          ]),
        },
        {
          caption: 'A mãe devolve "Sou uma pessoa"; o Aluno acrescenta a nota.',
          activeLine: L(7, 8),
          objects: [alunoNota('own')],
          stack: stack([['apresentar', [['this', '#A1']]]], '"Sou uma pessoa, nota 9"'),
        },
        {
          caption: 'Aproveitou a frase da mãe sem copiar.',
          objects: [alunoNota()],
          stack: stack(),
          output: 'Sou uma pessoa, nota 9',
        },
      ],
      notes: [
        'super.apresentar(): a versão da mãe, mesmo com a da filha por cima',
        'Se a Pessoa mudar a frase, o Aluno acompanha',
        'Funciona com qualquer método da mãe, não só o sobrescrito',
      ],
    },

    // 10 · A
    {
      id: 'erro-de-digitacao',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'O aviso que pega erro de digitação',
      code: code.typo,
      steps: [
        {
          caption: {
            js: 'apresentr, sem o a: o JavaScript cria um método novo, sem avisar.',
            ts: 'apresentr, sem o a, marcado com override.',
            java: 'apresentr, sem o a, marcado com @Override.',
          },
          activeLine: L(5, 6),
        },
        {
          caption: {
            js: 'E a versão da mãe continua sendo chamada.',
            ts: 'O TypeScript recusa: não existe apresentr na mãe para sobrescrever.',
            java: 'O Java não compila: não existe apresentr na mãe para sobrescrever.',
          },
          activeLine: L(7, 9),
          output: { js: 'Sou uma pessoa', ts: TS_TYPO, java: JAVA_TYPO },
          outputTone: { js: 'ok', ts: 'error', java: 'error' },
        },
      ],
      notes: [
        'override (TS) e @Override (Java) dizem: "isto substitui um método da mãe"',
        'Sem a marca, um erro de digitação vira um método a mais, e o bug passa',
        'TS: com noImplicitOverride no tsconfig, o override vira obrigatório',
      ],
    },

    // 11 · A (só TS/Java)
    {
      id: 'protected',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['ts', 'java'],
      title: 'protected: a família vê',
      code: only.protectedEmail,
      steps: [
        {
          caption: 'protected: a classe e as filhas enxergam. contato() lê o email herdado.',
          value: '{n:a}.{f:contato}()',
          activeLine: { ts: 8, java: 9 },
          output: 'ana@escola.com',
        },
        {
          caption: {
            ts: 'De fora da família, o TypeScript recusa.',
            java: 'No Java, o mesmo pacote também enxerga: aqui roda (as notas explicam).',
          },
          value: '{n:a}.{n:email}',
          activeLine: { ts: 8, java: 9 },
          output: {
            ts: "error: Property 'email' is protected and only accessible within class 'Pessoa' and its subclasses.",
            java: 'ana@escola.com',
          },
          outputTone: { ts: 'error', java: 'ok' },
        },
      ],
      notes: [
        'Três níveis: private (só a classe), protected (a família), público (todos)',
        'Java: protected também é visível no mesmo pacote; com a Pessoa em outro pacote, a.email não compila',
        'JS não tem protected: a convenção é o sublinhado (_email), que avisa mas não tranca',
      ],
    },

    // 12 · A
    {
      id: 'object',
      kind: 'scene',
      depth: 'extra',
      tag: 'Curiosidade',
      title: 'A mãe de todas: Object',
      code: code.toString,
      steps: [
        {
          caption: {
            js: 'Toda classe herda de Object. O texto padrão de um objeto é [object Object].',
            ts: 'Toda classe herda de Object. O texto padrão de um objeto é [object Object].',
            java: 'Toda classe herda de Object. O texto padrão é o nome da classe, @ e um número.',
          },
          activeLine: L(7, 9),
          output: { js: '[object Object]', ts: '[object Object]', java: 'Pessoa@1b6d3586' },
        },
        {
          caption: 'O Aluno sobrescreve toString, herdado de Object, e escolhe o próprio texto.',
          activeLine: L(8, 10),
          output: { js: '[object Object]\nAluno Rui', ts: '[object Object]\nAluno Rui', java: 'Pessoa@1b6d3586\nAluno Rui' },
        },
      ],
      notes: [
        'Mesmo sem extends, toda classe tem uma mãe: Object',
        'Java: o número depois do @ muda a cada execução (é derivado do hashCode)',
        'Node: console.log(a) mostra os atributos, mas isso não é o toString; String(a) e `${a}` usam o toString',
        'Java: equals e hashCode também vêm de Object e costumam ser sobrescritos juntos',
      ],
    },

    // 13 · A
    {
      id: 'niveis',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Herança em vários níveis',
      description: 'O objeto Professor tem três faixas: a própria, a de Funcionario e a de Pessoa.',
      code: code.levels,
      steps: [
        {
          caption: 'Professor herda de Funcionario, que herda de Pessoa: três faixas.',
          activeLine: M(10),
          objects: [
            obj(
              'Professor',
              '#P1',
              [
                ['nome', '"Rui"', { inherited: 'Pessoa' }],
                ['salario', '5000', { inherited: 'Funcionario' }],
                ['disciplina', '"Física"'],
              ],
              [],
              { parent: ['Pessoa', 'Funcionario'] },
            ),
          ],
          chests: [ref('p', '#P1', 'Professor')],
        },
        {
          caption: 'O Professor tem tudo: o que é dele e o que veio de cada nível acima.',
          activeLine: M(11),
          output: 'Rui 5000',
        },
      ],
      notes: [
        'Cada nível acrescenta: Pessoa (nome), Funcionario (salario), Professor (disciplina)',
        'Cuidado com hierarquias fundas: mudar uma classe lá em cima afeta todas embaixo',
        'Regra prática: dois ou três níveis costumam bastar',
      ],
    },

    // 14 · A
    {
      id: 'so-uma-mae',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Só uma mãe',
      code: code.twoParents,
      steps: [
        {
          caption: 'Um monitor é aluno e professor ao mesmo tempo. Herdar dos dois?',
          activeLine: 3,
        },
        {
          caption: {
            js: 'O JavaScript nem lê o arquivo: depois do extends vem uma classe só.',
            ts: 'O TypeScript recusa: uma classe só pode estender uma classe.',
            java: 'O Java não compila: depois do extends vem uma classe só.',
          },
          activeLine: 3,
          output: {
            js: "SyntaxError: Unexpected token ','",
            ts: 'error: Classes can only extend a single class.',
            java: "error: '{' expected",
          },
          outputTone: 'error',
        },
      ],
      notes: [
        'JS, TS e Java permitem uma mãe só (C++ e Python permitem várias)',
        'Duas mães com o mesmo método: qual versão vale? É o problema do diamante',
        'Convite: na aula Polimorfismo, uma classe assume vários papéis com interfaces',
      ],
    },

    // 15 · A
    {
      id: 'composicao',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Tem um: composição',
      description: 'O objeto Carro em #C1 guarda o endereço #M1 do objeto Motor; ligar roda no motor.',
      code: code.composition,
      steps: [
        {
          caption: 'O carro nasce com um motor: o compartimento motor guarda o endereço do objeto Motor.',
          activeLine: M(7),
          objects: [obj('Carro', '#C1', [['motor', '#M1']]), obj('Motor', '#M1', [], ['ligar'])],
          chests: [ref('carro', '#C1', 'Carro')],
        },
        {
          caption: 'carro.motor.ligar(): do carro para o motor, e o botão do motor.',
          activeLine: M(8),
          objects: [obj('Carro', '#C1', [['motor', '#M1']]), obj('Motor', '#M1', [], [{ name: 'ligar', active: true }])],
          stack: stack([['ligar', [['this', '#M1']]]], '"Vrum"'),
        },
        {
          caption: 'O carro usa o motor sem ser um motor.',
          objects: [obj('Carro', '#C1', [['motor', '#M1']]), obj('Motor', '#M1', [], ['ligar'])],
          stack: stack(),
          output: 'Vrum',
        },
      ],
      notes: [
        'Composição: montar um objeto com outros objetos dentro, como peças',
        'Trocar o motor (elétrico, a gasolina) não muda a classe Carro',
        'É o mesmo endereço da aula 1, agora guardado num compartimento',
      ],
    },

    // 16 · A
    {
      id: 'exercicio-e-um-ou-tem-um',
      kind: 'sort',
      depth: 'extra',
      tag: 'Exercício',
      title: 'É um ou tem um?',
      lead: 'Para cada par, a primeira classe herda da segunda ou guarda um objeto dela?',
      bins: [
        { id: 'heranca', shape: 'text', label: 'Herança (é um)' },
        { id: 'atributo', shape: 'text', label: 'Atributo (tem um)' },
      ],
      items: [
        { value: 'Cachorro e Animal', bin: 'heranca' },
        { value: 'Gerente e Funcionario', bin: 'heranca' },
        { value: 'Moto e Veiculo', bin: 'heranca' },
        { value: 'Casa e Porta', bin: 'atributo' },
        { value: 'Pedido e Item', bin: 'atributo' },
        { value: 'Celular e Bateria', bin: 'atributo' },
      ],
      notes: [
        'Ler em voz alta: "todo cachorro é um animal" soa certo; "toda casa é uma porta", não',
        'Pedido tem vários itens: uma lista de objetos Item (aula 6)',
        'Discussão: Gerente é um Funcionario ou tem um cargo? As duas respostas aparecem em sistemas reais',
      ],
    },

    // 17 · A
    {
      id: 'exercicio-quem-responde',
      kind: 'predict',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Quem responde?',
      question: 'O que aparece na tela, linha por linha?',
      code: code.whoAnswers,
      options: ['Pessoa, Pessoa, Professor', 'Pessoa, Aluno, Professor', 'Pessoa, erro, Professor', 'Professor, Professor, Professor'],
      answer: 0,
      explanation: 'Aluno não tem apresentar: usa o herdado da Pessoa. Professor sobrescreveu e usa o próprio.',
      trace: [
        { activeLine: L(8, 10), output: 'Pessoa' },
        { activeLine: L(9, 11), output: 'Pessoa\nPessoa' },
        { activeLine: L(10, 12), output: 'Pessoa\nPessoa\nProfessor' },
      ],
      notes: [
        '30 segundos para cada pessoa decidir sozinha, depois votação',
        'Quem marcou "erro" esqueceu que o Aluno herda o apresentar',
        'Quem marcou "Aluno" achou que o método usa o nome da classe',
      ],
    },

    // 18 · A
    {
      id: 'prefira-composicao',
      kind: 'cards',
      depth: 'extra',
      tag: 'Curiosidade',
      title: 'Prefira composição',
      lead: 'Em 1994, o livro Design Patterns resumiu a lição numa frase.',
      cards: [
        {
          title: 'O livro',
          value: '{t:Design Patterns}',
          text: 'Gamma, Helm, Johnson e Vlissides, a "Gangue dos Quatro", catalogaram 23 padrões de projeto.',
        },
        {
          title: 'A frase',
          value: '{v:"Favor object composition over class inheritance"}',
          text: 'Prefira compor objetos a herdar classes.',
        },
        {
          title: 'Por quê',
          value: '{n:motor} = {k:new} {t:Motor}()',
          text: 'A peça troca sem mexer na classe; a mãe muda e arrasta todas as filhas.',
        },
      ],
      notes: [
        'Design Patterns: Elements of Reusable Object-Oriented Software (Addison-Wesley, 1994), capítulo 1',
        'O livro não proíbe herança: usa muito, mas para "é um" de verdade',
        'Muitos padrões do livro (Strategy, Decorator) trocam herança por composição',
      ],
    },

    // 19 · E
    {
      id: 'desafio-escola',
      kind: 'scene',
      depth: 'core',
      title: 'Desafio: a escola',
      code: code.school,
      steps: [
        {
          caption: 'Coordenador é um Funcionario e sobrescreve apresentar.',
          activeLine: L(4, 4),
        },
        {
          caption: 'Aproveita a frase da mãe com super e acrescenta. Sua vez: Veiculo, Carro e Moto com descrever().',
          activeLine: L(7, 9),
          output: 'Sou funcionário e coordeno',
        },
      ],
      notes: [
        'Junta tudo: extends, sobrescrever e super.metodo(); o Professor (slide 8) é o outro jeito de sobrescrever, sem aproveitar a mãe',
        'Desafio: Veiculo com rodas e descrever(); Carro e Moto herdam e sobrescrevem descrever()',
        'Extra: Moto chama super.descrever() e acrescenta "e empina"',
      ],
    },

    // 20 · E
    {
      id: 'resumo',
      kind: 'cards',
      depth: 'core',
      title: 'Resumo',
      columns: 4,
      cards: [
        { title: 'extends', value: '{k:class} {t:Aluno} {k:extends} {t:Pessoa}', text: 'A filha herda atributos e métodos.' },
        { title: 'super(...)', value: '{k:super}({n:nome})', text: 'A mãe monta a parte dela.' },
        { title: 'Sobrescrever', value: '{k:@Override}', text: 'A filha faz do seu jeito.' },
        { title: 'É um?', value: '{t:Aluno} é {t:Pessoa}', text: 'Herança só quando é um.' },
      ],
      notes: [
        'Herança foi o terceiro pilar',
        'Próxima aula, Polimorfismo: um código só que funciona com todas as filhas',
        'Abrir para perguntas',
      ],
    },
  ],
};
