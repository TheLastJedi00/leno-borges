import type { BySyntax, Deck, ObjectState, StackState } from '../../kit.data';
import { M, obj, ref, stack } from '../objects';
import { code, only } from './code';

// Aula 2 da trilha Programação Orientada a Objetos. Conteúdo em PT; roteiro em
// .specs/015 - Construtor e Encapsulamento/context.md
// Metáfora: o new abre a sala do construtor, que leva os parâmetros para os compartimentos; o
// compartimento privado tem cadeado, que só abre por dentro (um método do próprio objeto).

/**
 * Sala do construtor por cima da sala de baixo: `constructor` no JS/TS, o nome da classe no Java.
 */
const ctorStack = (cls: string, vars: [string, string][]): BySyntax<StackState> => {
  const v = vars.map(([name, value]) => ({ name, value }));
  return {
    js: { frames: [{ vars: [] }, { name: 'constructor', vars: v }] },
    ts: { frames: [{ vars: [] }, { name: 'constructor', vars: v }] },
    java: { frames: [{ name: 'main', vars: [] }, { name: cls, vars: v }] },
  };
};

/** Aluno com nome e nota. */
const aluno = (address: string, nome: string, nota: string, focus?: 'nome' | 'nota'): ObjectState =>
  obj('Aluno', address, [
    ['nome', nome, { focus: focus === 'nome' }],
    ['nota', nota, { focus: focus === 'nota' }],
  ]);

/** Conta com o saldo privado (cadeado); `open` quando um método dela está rodando. */
const conta = (saldo: string, methods: string[] = [], how: { open?: boolean; error?: boolean; focus?: boolean; active?: string } = {}): ObjectState =>
  obj(
    'Conta',
    '#C1',
    [['saldo', saldo, { locked: true, open: how.open, error: how.error, focus: how.focus }]],
    methods.map((name) => ({ name, active: how.active === name })),
  );

/** Aluno com a nota privada. */
const alunoNota = (nota: string, how: { open?: boolean; focus?: boolean; active?: string } = {}): ObjectState =>
  obj(
    'Aluno',
    '#A1',
    [['nota', nota, { locked: true, open: how.open, focus: how.focus }]],
    ['setNota', 'getNota'].map((name) => ({ name, active: how.active === name })),
  );

const TS_INIT = "error: Property 'nome' has no initializer and is not definitely assigned in the constructor.";
const TS_ARGS = 'error: Expected 2 arguments, but got 1.';
const JAVA_ARGS = 'error: constructor Aluno in class Aluno cannot be applied to given types;';
const JS_PRIVATE = "SyntaxError: Private field '#saldo' must be declared in an enclosing class";
const TS_PRIVATE = "error: Property 'saldo' is private and only accessible within class 'Conta'.";
const JAVA_PRIVATE = 'error: saldo has private access in Conta';

export const deck: Deck = {
  slides: [
    // 1 · E
    {
      id: 'capa',
      kind: 'cover',
      depth: 'core',
      eyebrow: 'Programação Orientada a Objetos',
      title: 'Construtor e Encapsulamento',
      subtitle: 'Como o objeto já nasce pronto e protege os próprios dados',
      notes: [
        'Retomar a aula 1: classe, objeto, atributo, método, this',
        'Pergunta de abertura: por que o caixa eletrônico não deixa você digitar o seu saldo?',
        'Hoje: o construtor e o segundo pilar, o encapsulamento',
      ],
    },

    // 2 · E
    {
      id: 'problema',
      kind: 'scene',
      depth: 'core',
      title: 'Montar o objeto peça por peça',
      description: 'Dois objetos Aluno: Ana com nota 8 e Bia, que ficou com a nota inicial 0.',
      code: code.pieces,
      steps: [
        {
          caption: 'Como na aula 1: criar o aluno e preencher cada atributo numa linha.',
          activeLine: M(7),
          objects: [aluno('#A1', '"Ana"', '8')],
          chests: [ref('a1', '#A1', 'Aluno')],
        },
        {
          caption: 'No segundo aluno, a linha da nota foi esquecida. Nada avisa.',
          activeLine: M(9),
          objects: [aluno('#A1', '"Ana"', '8'), aluno('#A2', '"Bia"', '0', 'nota')],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a2', '#A2', 'Aluno')],
        },
        {
          caption: 'A Bia ficou com 0 no boletim. O objeto devia nascer completo.',
          activeLine: M(10),
          output: '0',
        },
      ],
      notes: [
        'Três linhas por aluno; com dez atributos, onze linhas',
        'Esquecer uma delas não dá erro: o atributo fica com o valor inicial',
        'Pergunta da aula: dá para obrigar o aluno a nascer com nome e nota?',
      ],
    },

    // 3 · E
    {
      id: 'construtor',
      kind: 'scene',
      depth: 'core',
      title: 'Construtor: o objeto já nasce pronto',
      description: 'O new abre a sala do construtor com nome Ana e nota 8; os valores vão para os compartimentos do objeto #A1.',
      code: code.constructor,
      steps: [
        {
          caption: {
            js: 'constructor é um método especial: roda sozinho a cada new.',
            ts: 'constructor é um método especial: roda sozinho a cada new.',
            java: 'O construtor tem o nome da classe e nenhum tipo de resposta: roda sozinho a cada new.',
          },
          activeLine: 4,
        },
        {
          caption: 'new Aluno("Ana", 8): o objeto nasce e a sala do construtor abre com os valores.',
          activeLine: M(9),
          objects: [obj('Aluno', '#A1', [['nome', '…'], ['nota', '…']])],
          stack: ctorStack('Aluno', [['this', '#A1'], ['nome', '"Ana"'], ['nota', '8']]),
        },
        {
          caption: 'Lá dentro, cada valor vai para o seu compartimento.',
          activeLine: 6,
          objects: [aluno('#A1', '"Ana"', '8', 'nota')],
        },
        {
          caption: 'A sala fecha e o objeto sai pronto, numa linha só.',
          activeLine: M(10),
          objects: [aluno('#A1', '"Ana"', '8')],
          chests: [ref('a1', '#A1', 'Aluno')],
          stack: null,
          output: 'Ana 8',
        },
      ],
      notes: [
        'Construtor: o que precisa acontecer para o objeto existir',
        'Agora é impossível criar um aluno sem nome e nota (TS e Java conferem; JS, não: slide 6)',
        'Na aula 1, o compartimento já tinha valor inicial; com o construtor, o valor vem de quem cria',
        'Os "…" no objeto: os compartimentos existem, mas ainda não receberam o valor do construtor',
      ],
    },

    // 4 · E
    {
      id: 'dois-nomes',
      kind: 'scene',
      depth: 'core',
      title: 'this.nome = nome: dois nomes iguais',
      description: 'O baú nome da sala do construtor e o compartimento nome do objeto: o valor passa de um para o outro.',
      code: code.constructor,
      steps: [
        {
          caption: 'nome, sozinho, é o parâmetro: o baú da sala do construtor.',
          activeLine: 5,
          objects: [obj('Aluno', '#A1', [['nome', '…'], ['nota', '…']])],
          stack: ctorStack('Aluno', [['this', '#A1'], ['nome', '"Ana"'], ['nota', '8']]),
        },
        {
          caption: 'this.nome é o compartimento do objeto. A linha leva o valor do baú para o compartimento.',
          activeLine: 5,
          objects: [obj('Aluno', '#A1', [['nome', '"Ana"', { focus: true }], ['nota', '…']])],
        },
      ],
      notes: [
        'Usar o mesmo nome no parâmetro e no atributo é o costume nas três linguagens',
        'O this desfaz a confusão: com ele é o atributo; sem ele, o parâmetro',
        'Dá para usar nomes diferentes (n, nomeInicial), mas o código fica menos claro',
      ],
    },

    // 5 · A
    {
      id: 'sem-this',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Esquecer o this no construtor',
      code: code.noThis,
      steps: [
        {
          caption: 'nome = nome, sem this: o parâmetro recebe ele mesmo.',
          activeLine: 5,
        },
        {
          caption: {
            js: 'O JavaScript roda e os atributos ficam vazios: undefined.',
            ts: 'O TypeScript percebe: os atributos nunca recebem valor.',
            java: 'O Java roda e os atributos ficam com o valor padrão: null e 0.',
          },
          activeLine: M(10),
          output: { js: 'undefined undefined', ts: TS_INIT, java: 'null 0' },
          outputTone: { js: 'ok', ts: 'error', java: 'ok' },
        },
      ],
      notes: [
        'Erro silencioso no JS e no Java: compila, roda e o aluno sai vazio',
        'TS: o --strict exige que todo atributo receba valor (TS2564); por isso pegou',
        'Lembrete da aula 1: em Java, o this é opcional só quando não há parâmetro com o mesmo nome',
      ],
    },

    // 6 · A
    {
      id: 'faltou-argumento',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Faltou argumento',
      code: code.missingArg,
      steps: [
        {
          caption: 'new Aluno("Ana"): só o nome, sem a nota.',
          activeLine: M(7),
        },
        {
          caption: {
            js: 'O JavaScript aceita: a nota fica undefined.',
            ts: 'O TypeScript recusa: o construtor pede dois argumentos.',
            java: 'O Java não compila: não existe construtor que receba só um texto.',
          },
          activeLine: M(7),
          output: { js: 'Ana undefined', ts: TS_ARGS, java: JAVA_ARGS },
          outputTone: { js: 'ok', ts: 'error', java: 'error' },
        },
      ],
      notes: [
        'Mesma regra das funções da aula 9: os argumentos seguem os parâmetros',
        'JS e TS: dá para ter valor padrão no parâmetro: constructor(nome, nota = 0)',
        'Java: o jeito é ter outro construtor (próximo slide)',
      ],
    },

    // 7 · A (só Java)
    {
      id: 'dois-construtores',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['java'],
      title: 'Mais de um construtor',
      code: only.overload,
      steps: [
        {
          caption: 'Dois construtores: um com nome e nota, outro só com o nome (sobrecarga, aula 9).',
          activeLine: 4,
        },
        {
          caption: 'this(nome, 0) chama o outro construtor com nota 0. A regra fica num lugar só.',
          activeLine: 11,
          output: 'Ana 0',
        },
      ],
      notes: [
        'O Java escolhe o construtor pela quantidade e pelo tipo dos argumentos',
        'this(...) tem que ser a primeira linha do construtor',
        'JS/TS: um constructor só por classe; o valor padrão no parâmetro faz o mesmo papel',
      ],
    },

    // 8 · E
    {
      id: 'saldo-publico',
      kind: 'scene',
      depth: 'core',
      title: 'Qualquer um mexe no saldo',
      description: 'O objeto Conta em #C1 tem o saldo aberto; uma linha de fora troca o saldo para -500.',
      code: code.publicBalance,
      steps: [
        {
          caption: 'Uma conta bancária com o saldo como atributo comum.',
          activeLine: M(4),
          objects: [obj('Conta', '#C1', [['saldo', '0']])],
          chests: [ref('conta', '#C1', 'Conta')],
        },
        {
          caption: 'Qualquer linha do programa pode escrever no saldo. Até -500.',
          activeLine: M(5),
          objects: [obj('Conta', '#C1', [['saldo', '-500', { focus: true }]])],
        },
        {
          caption: 'O banco aceitou. Ninguém conferiu nada.',
          activeLine: M(6),
          output: '-500',
        },
      ],
      notes: [
        'Num sistema grande, centenas de lugares poderiam mexer no saldo: como achar quem estragou?',
        'A regra "não pode ficar negativo" teria que ser repetida em todo lugar',
        'Pergunta: quem deveria decidir se o saldo pode mudar? A própria conta',
      ],
    },

    // 9 · E
    {
      id: 'private',
      kind: 'scene',
      depth: 'core',
      title: 'private: o cadeado',
      description: 'O compartimento saldo ganha um cadeado; a tentativa de escrever de fora fica vermelha.',
      code: code.privateBalance,
      steps: [
        {
          caption: {
            js: 'No JavaScript, o # no nome tranca o atributo: #saldo.',
            ts: 'private na frente tranca o atributo.',
            java: 'private na frente tranca o atributo.',
          },
          activeLine: 2,
          objects: [conta('0')],
          chests: [ref('conta', '#C1', 'Conta')],
        },
        {
          caption: {
            js: 'De fora, nem roda: o arquivo inteiro é recusado antes de começar.',
            ts: 'De fora, o TypeScript recusa: saldo é privado.',
            java: 'De fora, o Java não compila: saldo é privado.',
          },
          activeLine: M(5),
          objects: [conta('0', [], { error: true })],
          output: { js: JS_PRIVATE, ts: TS_PRIVATE, java: JAVA_PRIVATE },
          outputTone: 'error',
        },
      ],
      notes: [
        'Encapsular: esconder os dados dentro do objeto e deixar só o objeto mexer neles',
        'Privado: só o código de dentro da classe enxerga',
        'Sem private, o atributo é público: qualquer um lê e escreve (o padrão no JS e no TS)',
        'Java: sem nada na frente, o acesso é "de pacote"; nas notas da aula 3 tem mais',
      ],
    },

    // 10 · E
    {
      id: 'porta',
      kind: 'scene',
      depth: 'core',
      title: 'Os métodos são a porta',
      description: 'depositar(50) abre o cadeado por dentro e o saldo vira 50; depositar(-20) é recusado pela regra.',
      code: code.deposit,
      steps: [
        {
          caption: 'depositar é um método da própria conta: por dentro, o cadeado abre.',
          activeLine: M(9),
          objects: [conta('0', ['depositar'], { active: 'depositar', open: true })],
          chests: [ref('conta', '#C1', 'Conta')],
          stack: stack([['depositar', [['this', '#C1'], ['valor', '50']]]]),
        },
        {
          caption: 'O valor passa pela regra e entra no saldo.',
          activeLine: 5,
          objects: [conta('50', ['depositar'], { active: 'depositar', open: true, focus: true })],
        },
        {
          caption: 'depositar(-20): a regra barra na entrada, e o saldo continua 50.',
          activeLine: 4,
          objects: [conta('50', ['depositar'], { active: 'depositar', open: true })],
          stack: stack([['depositar', [['this', '#C1'], ['valor', '-20']]]]),
        },
        {
          caption: 'Só a conta mexe no saldo, e sempre do jeito certo.',
          activeLine: null,
          objects: [conta('50', ['depositar'])],
          stack: null,
        },
      ],
      notes: [
        'A regra mora num lugar só: dentro do método',
        'return sem valor num método void: sai do método na hora (aula 9)',
        'Quem usa a conta não precisa saber como o saldo é guardado, só que existe depositar',
      ],
    },

    // 11 · E
    {
      id: 'getter',
      kind: 'scene',
      depth: 'core',
      title: 'Getter: ler sem poder mudar',
      description: 'getSaldo abre o cadeado por dentro e devolve 100; de fora, só dá para ler.',
      code: code.getter,
      steps: [
        {
          caption: 'getSaldo() devolve o saldo. É o único caminho para ler de fora.',
          activeLine: M(6),
          objects: [conta('100', ['getSaldo'], { active: 'getSaldo', open: true })],
          chests: [ref('conta', '#C1', 'Conta')],
          stack: stack([['getSaldo', [['this', '#C1']]]], '100'),
        },
        {
          caption: 'Ler, pode. Escrever, não: não existe método para isso.',
          activeLine: M(6),
          objects: [conta('100', ['getSaldo'])],
          stack: stack(),
          output: '100',
        },
      ],
      notes: [
        'Getter: método que devolve um atributo; o nome costuma ser get + atributo',
        'O par getter/setter é o padrão do Java (getNome, setNome)',
        'Nem todo atributo precisa de getter: só expor o que quem usa precisa saber',
      ],
    },

    // 12 · A
    {
      id: 'setter',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Setter com regra',
      description: 'setNota(8) entra; setNota(15) é recusado pela regra de 0 a 10; a nota fica 8.',
      code: code.setter,
      steps: [
        {
          caption: 'setNota(8): 8 está entre 0 e 10 (aula 4), então entra.',
          activeLine: 4,
          objects: [alunoNota('8', { active: 'setNota', open: true, focus: true })],
          chests: [ref('a1', '#A1', 'Aluno')],
          stack: stack([['setNota', [['this', '#A1'], ['n', '8']]]]),
        },
        {
          caption: 'setNota(15): fora da regra. A nota não muda.',
          activeLine: 4,
          objects: [alunoNota('8', { active: 'setNota', open: true })],
          stack: stack([['setNota', [['this', '#A1'], ['n', '15']]]]),
        },
        {
          caption: 'O aluno nunca fica com uma nota impossível.',
          activeLine: M(11),
          objects: [alunoNota('8')],
          stack: null,
          output: '8',
        },
      ],
      notes: [
        'Setter: método que muda um atributo, conferindo antes',
        'Setter sem regra (só this.nota = n) é quase o mesmo que deixar público',
        'Outra opção: avisar o erro em vez de ignorar (lançar uma exceção, assunto para depois)',
      ],
    },

    // 13 · A (só JS/TS)
    {
      id: 'get-set',
      kind: 'scene',
      depth: 'extra',
      tag: 'Curiosidade',
      syntaxes: ['js', 'ts'],
      title: 'get e set do JavaScript',
      code: only.accessor,
      steps: [
        {
          caption: 'get saldo() é um getter que se lê como atributo: conta.saldo, sem parênteses.',
          activeLine: 3,
          objects: [obj('Conta', '#C1', [['saldo', '100', { locked: true }]], ['saldo'])],
          chests: [ref('conta', '#C1', 'Conta')],
        },
        {
          caption: {
            js: 'Sem set, escrever não muda nada: o saldo continua 100.',
            ts: 'Sem set, o TypeScript recusa: saldo é só de leitura.',
          },
          activeLine: 6,
          output: { js: '100', ts: "error: Cannot assign to 'saldo' because it is a read-only property." },
          outputTone: { js: 'ok', ts: 'error' },
        },
      ],
      notes: [
        'JS: no modo estrito (módulos, classes de outro arquivo), a escrita dá TypeError em vez de ser ignorada',
        'set saldo(valor) { ... } seria o setter, com a regra dentro',
        'É o formato que o Angular e muitas bibliotecas usam',
      ],
    },

    // 14 · A (só TS)
    {
      id: 'private-some',
      kind: 'scene',
      depth: 'extra',
      tag: 'Curiosidade',
      syntaxes: ['ts'],
      title: 'O private do TypeScript some no JavaScript',
      code: only.erased,
      steps: [
        {
          caption: 'private é conferido pelo tsc, antes de rodar.',
          value: '{n:conta}',
          activeLine: 6,
          output: TS_PRIVATE,
          outputTone: 'error',
        },
        {
          caption: 'Mas o JavaScript gerado não tem cadeado: com as any, o tsc não confere e o saldo vira -500.',
          value: '({n:conta} {k:as} {t:any})',
          activeLine: 7,
          output: '-500',
          outputTone: 'ok',
        },
      ],
      notes: [
        'private do TS: só na compilação. #saldo: cadeado de verdade, também em tempo de execução',
        'as any desliga a conferência de tipos: use quase nunca',
        'Quando usar cada um: #saldo para proteger de verdade; private é comum em código Angular',
      ],
    },

    // 15 · A
    {
      id: 'nunca-muda',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Atributo que nunca muda',
      code: code.readOnly,
      steps: [
        {
          caption: {
            js: 'A matrícula é definida no construtor: #matricula com um get e sem set.',
            ts: 'A matrícula é definida no construtor e marcada como readonly.',
            java: 'A matrícula é definida no construtor e marcada como final.',
          },
          activeLine: 2,
        },
        {
          caption: {
            js: 'Escrever depois não muda nada: continua 2026-01.',
            ts: 'Escrever depois: o TypeScript recusa.',
            java: 'Escrever depois: o Java não compila.',
          },
          activeLine: { js: 9, ts: 8, java: 9 },
          output: {
            js: '2026-01',
            ts: "error: Cannot assign to 'matricula' because it is a read-only property.",
            java: 'error: cannot assign a value to final variable matricula',
          },
          outputTone: { js: 'ok', ts: 'error', java: 'error' },
        },
      ],
      notes: [
        'Matrícula, CPF, data de criação: dados que nascem com o objeto e não mudam',
        'É o const da aula 1, só que para atributos',
        'Java: o record (Java 16+) é uma classe em que todos os atributos são final',
      ],
    },

    // 16 · A
    {
      id: 'exercicio-quanto-ficou',
      kind: 'predict',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Quanto ficou?',
      question: 'O que aparece na tela?',
      code: code.predictNota,
      options: ['8', '15', '0', '23'],
      answer: 0,
      explanation: 'setNota(15) não passa pela regra (15 <= 10 é false); a nota continua 8.',
      trace: [
        {
          activeLine: 3,
          objects: [alunoNota('8', { active: 'setNota', open: true, focus: true })],
          stack: stack([['setNota', [['this', '#A1'], ['n', '8']]]]),
        },
        {
          activeLine: 3,
          objects: [alunoNota('8', { active: 'setNota', open: true })],
          stack: stack([['setNota', [['this', '#A1'], ['n', '15']]]]),
        },
        { activeLine: M(9), objects: [alunoNota('8')], stack: null, output: '8' },
      ],
      notes: [
        '30 segundos para cada pessoa decidir sozinha, depois votação',
        'Quem marcou 15 esqueceu da regra; quem marcou 23 somou',
        'Pergunta extra: e setNota(-3)? Passaria! A regra só confere o máximo',
      ],
    },

    // 17 · A
    {
      id: 'exercicio-publico-ou-privado',
      kind: 'sort',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Público ou privado?',
      lead: 'Numa classe Usuario, isto fica trancado ou aberto para o resto do programa?',
      bins: [
        { id: 'privado', shape: 'text', label: { js: 'Trancado (#)', ts: 'Trancado (private)', java: 'Trancado (private)' } },
        { id: 'publico', shape: 'text', label: 'Aberto (público)' },
      ],
      items: [
        { value: 'senha', bin: 'privado' },
        { value: 'tentativasErradas', bin: 'privado' },
        { value: 'saldo', bin: 'privado' },
        { value: 'login()', bin: 'publico' },
        { value: 'trocarSenha()', bin: 'publico' },
        { value: 'getNome()', bin: 'publico' },
      ],
      notes: [
        'Regra prática: atributos trancados, métodos abertos (os que quem usa precisa)',
        'trocarSenha() é aberto, mas confere a senha antiga antes de trocar',
        'Método ajudante, usado só lá dentro, também pode ser privado',
      ],
    },

    // 18 · A
    {
      id: 'exercicio-sacar',
      kind: 'branch',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Tente sacar',
      lead: 'A conta começa com 100. Troque o valor do saque e veja o saldo que sobra.',
      variable: 'valor',
      code: code.withdraw,
      objects: [conta('100')],
      choices: [
        { value: '30', output: '70', fields: { saldo: '70' } },
        { value: '100', output: '0', fields: { saldo: '0' } },
        { value: '150', output: '100' },
      ],
      goals: ['100', '0', '70'],
      notes: [
        'A regra está dentro de sacar: nenhum valor deixa o saldo negativo',
        'Meta 100: o saque maior que o saldo é recusado e o saldo fica como estava',
        'Com 100, sobra 0: 100 <= 100 é true (aula 3)',
        'Pergunta: o que mudaria para cobrar uma tarifa de 2 por saque?',
      ],
    },

    // 19 · A
    {
      id: 'mars-climate-orbiter',
      kind: 'cards',
      depth: 'extra',
      tag: 'Curiosidade',
      title: 'O valor que entrou sem conferência',
      lead: 'Em setembro de 1999, a sonda Mars Climate Orbiter, da NASA, se perdeu ao chegar a Marte.',
      cards: [
        {
          title: 'Um lado',
          value: '{t:libra-força}·{t:s}',
          text: 'O software de uma equipe entregava o impulso dos propulsores em unidades inglesas.',
        },
        {
          title: 'O outro lado',
          value: '{t:newton}·{t:s}',
          text: 'O software da navegação esperava unidades métricas. Ninguém conferiu na entrada.',
        },
        {
          title: 'A lição',
          value: '{f:setImpulso}({n:valor})',
          text: 'Um método com regra é a conferência na porta: valor estranho não entra.',
        },
      ],
      notes: [
        'A sonda passou baixo demais na atmosfera de Marte e foi perdida em 23 de setembro de 1999',
        'O software de solo da Lockheed Martin usava libra-força·segundo; o da navegação do JPL esperava newton·segundo',
        'Fonte para citar: o relatório da comissão de investigação da NASA (Mishap Investigation Board, novembro de 1999)',
        'Encapsular não resolve tudo, mas concentra a conferência num lugar só',
      ],
    },

    // 20 · E
    {
      id: 'conta-completa',
      kind: 'scene',
      depth: 'core',
      title: 'Desafio: a conta completa',
      code: code.account,
      steps: [
        {
          caption: 'O construtor recebe o saldo inicial; o saldo fica trancado.',
          activeLine: M(8),
        },
        {
          caption: 'Depositar 50 passa pela regra; sacar 500 não passa.',
          activeLine: M(10),
        },
        {
          caption: 'Sobra 150. Sua vez: Termometro, com setCelsius que recusa abaixo de -273.',
          activeLine: M(11),
          output: '150',
        },
      ],
      notes: [
        'Junta tudo: construtor, privado, métodos com regra e getter',
        'Desafio extra: acrescentar o titular (texto) no construtor, com getTitular',
        'Termometro: setCelsius(c) só aceita c >= -273.15 (o zero absoluto); getFahrenheit() devolve c * 9 / 5 + 32',
      ],
    },

    // 21 · E
    {
      id: 'resumo',
      kind: 'cards',
      depth: 'core',
      title: 'Resumo',
      columns: 4,
      cards: [
        {
          title: 'Construtor',
          value: { js: '{k:constructor}(…)', ts: '{k:constructor}(…)', java: '{t:Aluno}(…)' },
          text: 'O objeto já nasce pronto.',
        },
        { title: 'this.x = x', value: '{k:this}.{n:nome} = {n:nome};', text: 'Do parâmetro para o atributo.' },
        {
          title: 'Privado',
          value: { js: '{n:#saldo}', ts: '{k:private} {n:saldo}', java: '{k:private} {n:saldo}' },
          text: 'O cadeado: só a classe mexe.',
        },
        { title: 'A porta', value: '{f:depositar}({n:valor})', text: 'Métodos com regra.' },
      ],
      notes: [
        'Encapsulamento foi o segundo pilar',
        'Próxima aula: herança, para não repetir atributos entre classes parecidas',
        'Abrir para perguntas',
      ],
    },
  ],
};
