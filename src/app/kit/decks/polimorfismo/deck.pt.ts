import type { BySyntax, Deck, ListState, ObjectMethod, ObjectState } from '../../kit.data';
import { M, obj, plan, ref, stack } from '../objects';
import { code, only } from './code';

// Aula 4 da trilha Programação Orientada a Objetos, a última. Conteúdo em PT; roteiro em
// .specs/017 - Polimorfismo/context.md
// Metáfora: o laço aperta o mesmo botão em cada gaveta e cada objeto responde do seu jeito; a
// planta abstrata tem o selo e não constrói objeto; a interface é a placa de contrato ao lado.

/** Linha `js` no JS e no TS e `java` no Java. */
const L = (js: number, java: number): BySyntax<number> => ({ js, ts: js, java });
/** Linha diferente nas três sintaxes (a interface não existe no JS). */
const L3 = (js: number, ts: number, java: number): BySyntax<number> => ({ js, ts, java });
/** O mesmo valor só no TS e no Java; no JS, outro. */
const typed = <T>(js: T, other: T): BySyntax<T> => ({ js, ts: other, java: other });

/** Gaveteiro de objetos: o laço aperta `method` na gaveta `at`. */
const drawers = (name: string, classes: string[], method: string, at?: number): ListState => ({
  name,
  items: classes.map((c, i) => ({ id: c, value: c, object: { method, active: i === at } })),
  focus: at ?? null,
});

/** Botão `area` herdado de Forma e sobrescrito. */
const area = (active?: ObjectMethod['active']): ObjectMethod => ({
  name: 'area',
  inherited: 'Forma',
  overridden: true,
  active,
});

const circulo = (active?: ObjectMethod['active']): ObjectState =>
  obj('Circulo', '#C1', [], [area(active)], { parent: 'Forma' });

/** Planta abstrata da Forma (TS/Java); no JS, uma classe comum com o area que lança erro. */
const formaAbstrata = (error = false): BySyntax<ObjectState[]> =>
  typed(
    [plan('Forma', [], ['area'])],
    [{ ...plan('Forma', [], []), abstract: true, error, methods: [{ name: 'area', abstract: true }] }],
  );

const PAGAVEL = [{ name: 'Pagavel', methods: ['pagar'] }];
/** Objeto Pix, com a placa do contrato no TS e no Java. */
const pix = (active?: boolean): BySyntax<ObjectState[]> =>
  typed(
    [obj('Pix', '#X1', [], [{ name: 'pagar', active }])],
    [obj('Pix', '#X1', [], [{ name: 'pagar', active }], { contracts: PAGAVEL })],
  );

const pato = (active?: 'nadar' | 'voar'): ObjectState[] => [
  obj(
    'Pato',
    '#P1',
    [],
    ['nadar', 'voar'].map((name) => ({ name, active: active === name })),
    {
      contracts: [
        { name: 'Nadador', methods: ['nadar'] },
        { name: 'Voador', methods: ['voar'] },
      ],
    },
  ),
];

export const deck: Deck = {
  slides: [
    // 1 · E
    {
      id: 'capa',
      kind: 'cover',
      depth: 'core',
      eyebrow: 'Programação Orientada a Objetos',
      title: 'Polimorfismo',
      subtitle: 'A mesma chamada, e cada objeto responde do seu jeito',
      notes: [
        'Retomar a aula 3: herança e sobrescrita',
        'Pergunta de abertura: o botão "play" funciona igual num vídeo, numa música e num podcast?',
        'Hoje: o quarto e último pilar, o polimorfismo',
      ],
    },

    // 2 · E
    {
      id: 'problema',
      kind: 'scene',
      depth: 'core',
      title: 'Um if para cada tipo',
      code: code.ifs,
      steps: [
        {
          caption: 'A área depende do tipo: um if para o retângulo...',
          activeLine: 2,
        },
        {
          caption: '...e outro para o triângulo.',
          activeLine: 4,
          output: '3.75',
        },
        {
          caption: 'Chega o círculo: mais um else if aqui e em todo lugar que pergunta o tipo.',
          activeLine: 4,
        },
      ],
      notes: [
        'Os if e else if da aula 5 de Lógica, agora para decidir o tipo',
        'Perímetro, desenho, nome: cada um repete a mesma escada de if',
        'Esquecer um lugar é bug na certa; a pergunta da aula: dá para cada forma saber a própria área?',
      ],
    },

    // 3 · E
    {
      id: 'mesma-chamada',
      kind: 'scene',
      depth: 'core',
      title: 'A mesma chamada, respostas diferentes',
      description: 'O gaveteiro formas com um Quadrado e um Circulo; o laço aperta area() em cada gaveta.',
      code: code.sameCall,
      steps: [
        {
          caption: 'Cada forma sobrescreve area() do seu jeito (aula 3).',
          activeLine: M(10),
          list: drawers('formas', ['Quadrado', 'Circulo'], 'area'),
        },
        {
          caption: 'O laço aperta area() na primeira gaveta: responde o Quadrado.',
          activeLine: M(11),
          list: drawers('formas', ['Quadrado', 'Circulo'], 'area', 0),
          output: '2.25',
        },
        {
          caption: 'A mesma chamada na segunda: responde o Circulo. Nenhum if.',
          list: drawers('formas', ['Quadrado', 'Circulo'], 'area', 1),
          output: '2.25\n3.14',
        },
      ],
      notes: [
        'Polimorfismo: "muitas formas"; a mesma chamada, um comportamento por objeto',
        'Quem decide qual area() roda é o objeto, na hora da chamada',
        'O laço não sabe que formas existem: só que todas têm area()',
      ],
    },

    // 4 · E
    {
      id: 'tipo-da-mae',
      kind: 'scene',
      depth: 'core',
      title: 'A variável do tipo da mãe',
      description: 'O baú f, com a etiqueta Forma, guarda o endereço #C1 de um Circulo; area() responde como Circulo.',
      code: code.parentType,
      steps: [
        {
          caption: {
            js: 'f guarda um Circulo. No JavaScript, a variável não tem tipo.',
            ts: 'f tem a etiqueta Forma e guarda um Circulo: todo Circulo é uma Forma.',
            java: 'f tem a etiqueta Forma e guarda um Circulo: todo Circulo é uma Forma.',
          },
          activeLine: M(7),
          objects: [circulo()],
          chests: [ref('f', '#C1', 'Forma')],
        },
        {
          caption: 'f.area(): quem responde é o objeto, não a etiqueta.',
          activeLine: M(8),
          objects: [circulo('own')],
          stack: stack([['area', [['this', '#C1']]]], '3.14'),
        },
        {
          caption: 'A tampa do Circulo acendeu, não a da Forma.',
          objects: [circulo()],
          stack: stack(),
          output: '3.14',
        },
      ],
      notes: [
        'A etiqueta (o tipo da variável) diz o que dá para chamar; o objeto diz como responde',
        'TS/Java: f.raio não compila se raio for só do Circulo (a etiqueta Forma não tem raio)',
        'É o que permite uma lista de Forma com quadrados, círculos e triângulos',
      ],
    },

    // 5 · E
    {
      id: 'tipo-novo',
      kind: 'scene',
      depth: 'core',
      title: 'Um tipo novo sem mexer no laço',
      description: 'Entra um Triangulo no gaveteiro; o mesmo laço aperta area() e ele responde 3.75.',
      code: code.newType,
      steps: [
        {
          caption: 'Chega o Triangulo: uma classe nova, com a própria area().',
          activeLine: 7,
          list: drawers('formas', ['Quadrado', 'Triangulo'], 'area'),
        },
        {
          caption: 'O laço é o mesmo do slide anterior, letra por letra.',
          activeLine: M(11),
          list: drawers('formas', ['Quadrado', 'Triangulo'], 'area', 0),
          output: '2.25',
        },
        {
          caption: 'E o Triangulo responde. Nenhum if para mudar.',
          list: drawers('formas', ['Quadrado', 'Triangulo'], 'area', 1),
          output: '2.25\n3.75',
        },
      ],
      notes: [
        'Aberto para extensão, fechado para modificação: acrescentar sem mexer no que funciona',
        'Comparar com o slide 2: lá, cada tipo novo era um else if em vários lugares',
        'O Circulo saiu da lista só para caber no slide; com ele, o laço também seria o mesmo',
      ],
    },

    // 6 · A
    {
      id: 'exercicio-qual-area',
      kind: 'predict',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Qual área sai?',
      question: 'Qual total aparece na tela?',
      code: code.sum,
      options: ['12', '6', '10', '0'],
      answer: 0,
      explanation: 'Retangulo dá 6; Quadrado herda o area() do Retangulo e também dá 6; Forma dá 0. Total: 12.',
      trace: [
        { activeLine: M(8), list: drawers('formas', ['Retangulo', 'Quadrado', 'Forma'], 'area') },
        { activeLine: M(10), list: drawers('formas', ['Retangulo', 'Quadrado', 'Forma'], 'area', 1) },
        { activeLine: M(11), list: drawers('formas', ['Retangulo', 'Quadrado', 'Forma'], 'area'), output: '12' },
      ],
      notes: [
        '30 segundos para cada pessoa decidir sozinha, depois votação',
        'Quem marcou 6 achou que o Quadrado, sem area(), dá 0',
        'Quem marcou 10 pensou num quadrado de lado 2: o código manda, não o nome da classe',
      ],
    },

    // 7 · E
    {
      id: 'abstrata',
      kind: 'scene',
      depth: 'core',
      title: 'Classe abstrata: a mãe que não vira objeto',
      description: 'A planta Forma tem o selo de abstrata e o botão area só com o contorno; o new bate no selo.',
      code: code.abstract,
      steps: [
        {
          caption: {
            js: 'O JavaScript não tem abstract. A convenção: o area() da mãe lança um erro.',
            ts: 'abstract: a Forma é só a planta da família, e area() é só a promessa, sem corpo.',
            java: 'abstract: a Forma é só a planta da família, e area() é só a promessa, sem corpo.',
          },
          activeLine: 2,
          objects: formaAbstrata(),
        },
        {
          caption: {
            js: 'O new funciona, mas chamar area() dá o erro da convenção.',
            ts: 'new Forma() bate no selo: o TypeScript recusa.',
            java: 'new Forma() bate no selo: o Java não compila.',
          },
          activeLine: L3(5, 4, 5),
          objects: formaAbstrata(true),
          output: {
            js: 'Error: implemente area()',
            ts: 'error: Cannot create an instance of an abstract class.',
            java: 'error: Forma is abstract; cannot be instantiated',
          },
          outputTone: 'error',
        },
      ],
      notes: [
        'Uma "forma" sem ser quadrado, círculo ou triângulo não existe: por isso a Forma é abstrata',
        'Método abstrato: a mãe promete, cada filha cumpre',
        'JS: new.target === Forma no constructor também barra o new direto',
      ],
    },

    // 8 · A
    {
      id: 'esquecer-abstrato',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Esquecer o método abstrato',
      code: code.forgotAbstract,
      steps: [
        {
          caption: 'Hexagono herda da Forma e não escreve area().',
          activeLine: 4,
          objects: typed<ObjectState[]>(
            [plan('Hexagono', [], [], { parent: 'Forma', methods: [{ name: 'area', inherited: 'Forma' }] })],
            [plan('Hexagono', [], [], { parent: 'Forma', methods: [{ name: 'area', inherited: 'Forma', abstract: true }] })],
          ),
        },
        {
          caption: {
            js: 'O JavaScript só descobre ao chamar area().',
            ts: 'O TypeScript recusa a classe: falta cumprir a promessa da mãe.',
            java: 'O Java não compila a classe: falta cumprir a promessa da mãe.',
          },
          activeLine: L3(6, 4, 4),
          objects: typed<ObjectState[]>(
            [plan('Hexagono', [], [], { parent: 'Forma', methods: [{ name: 'area', inherited: 'Forma', error: true }] })],
            [
              plan('Hexagono', [], [], {
                parent: 'Forma',
                methods: [{ name: 'area', inherited: 'Forma', abstract: true, error: true }],
              }),
            ],
          ),
          output: {
            js: 'Error: implemente area()',
            ts: "error: Non-abstract class 'Hexagono' does not implement inherited abstract member area from class 'Forma'.",
            java: 'error: Hexagono is not abstract and does not override abstract method area() in Forma',
          },
          outputTone: 'error',
        },
      ],
      notes: [
        'TS e Java pegam o esquecimento antes de rodar; o JS, só quando alguém chama',
        'Saídas: escrever area() no Hexagono ou marcar o Hexagono como abstract também',
        'É o botão sem tampa: a filha precisava pôr a dela',
      ],
    },

    // 9 · E
    {
      id: 'interface',
      kind: 'scene',
      depth: 'core',
      title: 'Interface: um contrato',
      description: 'O objeto Pix em #X1 com a placa do contrato Pagavel ao lado, exigindo pagar().',
      code: code.contract,
      steps: [
        {
          caption: {
            js: 'O JavaScript não tem interface: qualquer objeto com pagar() serve.',
            ts: 'interface: o contrato. Quem assina promete ter pagar(valor).',
            java: 'interface: o contrato. Quem assina promete ter pagar(valor).',
          },
          activeLine: 1,
        },
        {
          caption: {
            js: 'Pix tem pagar(). É o que basta.',
            ts: 'Pix implements Pagavel: assina o contrato e cumpre com pagar().',
            java: 'Pix implements Pagavel: assina o contrato e cumpre com pagar().',
          },
          activeLine: L3(4, 7, 8),
          objects: pix(),
          chests: [ref('p', '#X1', 'Pagavel')],
        },
        {
          caption: 'p.pagar(50): quem paga é o Pix.',
          activeLine: L3(5, 8, 9),
          objects: pix(true),
          stack: stack(
            [
              [
                'pagar',
                [
                  ['this', '#X1'],
                  ['valor', '50'],
                ],
              ],
            ],
            '"Pix de 50"',
          ),
        },
        {
          caption: 'Qualquer classe que assine Pagavel cabe na variável p.',
          objects: pix(),
          stack: stack(),
          output: 'Pix de 50',
        },
      ],
      notes: [
        'Interface: só o que o objeto sabe fazer, sem como (sem corpo, sem atributos)',
        'JS: "se anda como pato e grasna como pato, é pato" (duck typing)',
        'Java: os métodos da interface são públicos, por isso o public no pagar do Pix',
      ],
    },

    // 10 · A (só TS/Java)
    {
      id: 'varios-contratos',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['ts', 'java'],
      title: 'Vários contratos',
      description: 'O objeto Pato com duas placas, Nadador e Voador.',
      code: only.twoContracts,
      steps: [
        {
          caption: 'Pato implements Nadador, Voador: duas placas no mesmo objeto.',
          activeLine: 3,
          objects: pato(),
          chests: [ref('pato', '#P1', 'Pato')],
        },
        {
          caption: 'Uma mãe só (aula 3), mas quantos contratos quiser.',
          activeLine: { ts: 9, java: 10 },
          objects: pato('voar'),
          output: 'Nadando\nVoando',
        },
      ],
      notes: [
        'É a resposta ao "só uma mãe" da aula 3: o Monitor pode assinar Aluno e Professor como interfaces',
        'Cada interface é um papel: nadador, voador, pagável, imprimível',
        'Java: interfaces podem ter métodos default (com corpo); assunto para depois',
      ],
    },

    // 11 · A (só TS/Java)
    {
      id: 'contrato-nao-cumprido',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['ts', 'java'],
      title: 'Contrato não cumprido',
      description: 'A planta Boleto com a placa Pagavel; o botão pagar exigido está vazio e vermelho.',
      code: only.brokenContract,
      steps: [
        {
          caption: 'Boleto assina Pagavel e não escreve pagar().',
          activeLine: 4,
          objects: [
            {
              ...plan('Boleto', [], []),
              error: true,
              contracts: PAGAVEL,
              methods: [{ name: 'pagar', abstract: true, error: true }],
            },
          ],
        },
        {
          caption: {
            ts: 'O TypeScript recusa: falta pagar, que o contrato exige.',
            java: 'O Java não compila: falta pagar, que o contrato exige.',
          },
          activeLine: 4,
          output: {
            ts: "error: Class 'Boleto' incorrectly implements interface 'Pagavel'.",
            java: 'error: Boleto is not abstract and does not override abstract method pagar(int) in Pagavel',
          },
          outputTone: 'error',
        },
      ],
      notes: [
        'TS: a mensagem continua "Property \'pagar\' is missing in type \'Boleto\'..."',
        'Java: a interface é tratada como uma mãe abstrata, por isso a mensagem é a mesma do slide 8',
        'No JS, o erro só aparece ao chamar: TypeError: b.pagar is not a function',
      ],
    },

    // 12 · E
    {
      id: 'abstrata-ou-interface',
      kind: 'cards',
      depth: 'core',
      title: 'Abstrata ou interface?',
      cards: [
        {
          title: 'Classe abstrata',
          value: '{k:abstract} {k:class} {t:Forma}',
          text: 'É um. Tem código e atributos para as filhas. Uma só por classe.',
        },
        {
          title: 'Interface',
          value: '{k:interface} {t:Pagavel}',
          text: 'Sabe fazer. Só o contrato. Várias por classe.',
        },
        {
          title: 'Em dúvida',
          value: '{k:implements}',
          text: 'Comece pela interface: é mais fácil acrescentar uma mãe depois do que tirar.',
        },
      ],
      notes: [
        'Abstrata: família com código em comum (Forma com nome, cor, descrever())',
        'Interface: papel que classes sem parentesco assumem (Pix, Cartao e Boleto pagam)',
        'JS: sem as duas, a convenção e o duck typing fazem o papel',
      ],
    },

    // 13 · A
    {
      id: 'instanceof',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'instanceof: quando o if volta',
      code: code.instanceOf,
      steps: [
        {
          caption: 'instanceof pergunta a classe do objeto: f é um Circulo?',
          activeLine: M(8),
          output: 'É círculo',
        },
        {
          caption: 'Funciona, mas um if por tipo traz de volta o problema do slide 2.',
          activeLine: M(8),
        },
      ],
      notes: [
        'Quando aparece um if (x instanceof ...), pergunte: dá para ser um método sobrescrito?',
        'Uso aceitável: na borda do sistema (dados que chegam de fora) e no equals',
        'Java 16+: if (f instanceof Circulo c) já cria a variável c do tipo Circulo',
      ],
    },

    // 14 · A (só Java)
    {
      id: 'sobrecarga',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['java'],
      title: 'Sobrecarga não é sobrescrita',
      code: only.overload,
      steps: [
        {
          caption: 'Dois imprimir: um recebe Forma, outro recebe Circulo (sobrecarga).',
          activeLine: 6,
        },
        {
          caption: 'f guarda um Circulo, mas a etiqueta é Forma: a sobrecarga escolhe pela etiqueta.',
          activeLine: 11,
          output: 'Forma',
        },
        {
          caption: 'Com a etiqueta Circulo, vai o outro. A sobrescrita escolhe pelo objeto; a sobrecarga, pela etiqueta.',
          activeLine: 12,
          output: 'Forma\nCirculo',
        },
      ],
      notes: [
        'Sobrecarga: decidida ao compilar, pelo tipo da variável',
        'Sobrescrita: decidida ao rodar, pelo objeto (o polimorfismo desta aula)',
        'TS só tem assinaturas de sobrecarga (um corpo só); JS não tem',
      ],
    },

    // 15 · A
    {
      id: 'exercicio-escolha-a-forma',
      kind: 'branch',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Escolha a forma',
      lead: 'Troque o objeto guardado em f e veja quem responde area().',
      variable: 'f',
      code: code.pickShape,
      choices: [
        { value: '{k:new} {t:Quadrado}()', output: '2.25' },
        { value: '{k:new} {t:Circulo}()', output: '3.14' },
      ],
      goals: ['3.14', '2.25'],
      notes: [
        'A linha do print não muda: quem muda é o objeto',
        'Pergunta: e com new Forma()? Dá 0 no JS; no Java, 0.0 (o double)',
        'Extra: acrescentar um Triangulo e uma meta nova',
      ],
    },

    // 16 · A
    {
      id: 'exercicio-abstrata-ou-interface',
      kind: 'sort',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Abstrata ou interface?',
      lead: 'Cada um vira classe abstrata (família com código em comum) ou interface (papel)?',
      bins: [
        { id: 'abstrata', shape: 'text', label: 'Classe abstrata' },
        { id: 'interface', shape: 'text', label: 'Interface' },
      ],
      items: [
        { value: 'Animal (nome, idade)', bin: 'abstrata' },
        { value: 'Veiculo (placa)', bin: 'abstrata' },
        { value: 'Funcionario (salário)', bin: 'abstrata' },
        { value: 'Imprimivel', bin: 'interface' },
        { value: 'Comparavel', bin: 'interface' },
        { value: 'Exportavel', bin: 'interface' },
      ],
      notes: [
        'Pista: atributos em comum pedem classe abstrata; "-ável" costuma ser interface',
        'Um Funcionario pode ser Imprimivel e Exportavel ao mesmo tempo',
        'Discussão: Veiculo podia ser interface? Se não tiver código em comum, sim',
      ],
    },

    // 17 · A
    {
      id: 'muitas-formas',
      kind: 'cards',
      depth: 'extra',
      tag: 'Curiosidade',
      title: 'Muitas formas',
      lead: 'A palavra vem do grego: poli (muitas) e morfé (forma).',
      cards: [
        {
          title: '1967',
          value: '{t:Strachey}',
          text: 'Christopher Strachey separou o polimorfismo "ad hoc" do "paramétrico".',
        },
        {
          title: 'Simula 67',
          value: '{k:virtual}',
          text: 'A linguagem da aula 1 trouxe o de subtipos: a filha responde no lugar da mãe.',
        },
        {
          title: 'Hoje',
          value: '{n:f}.{f:area}()',
          text: 'É o que esta aula mostrou, em JS, TS e Java.',
        },
      ],
      notes: [
        'Strachey: notas de aula "Fundamental Concepts in Programming Languages" (1967), publicadas como artigo em 2000',
        'Ad hoc: a sobrecarga (slide 14). Paramétrico: os genéricos, List<T>, assunto para depois',
        'Simula 67 marcava com virtual os métodos que a filha podia substituir',
      ],
    },

    // 18 · E
    {
      id: 'desafio-checkout',
      kind: 'scene',
      depth: 'core',
      title: 'Desafio: o checkout',
      description: 'O gaveteiro meios com Pix e Cartao; o laço aperta pagar(50) em cada um.',
      code: code.checkout,
      steps: [
        {
          caption: {
            js: 'Pix e Cartao têm pagar(): o checkout não pergunta o tipo.',
            ts: 'Pix e Cartao assinam Pagavel: o checkout não pergunta o tipo.',
            java: 'Pix e Cartao assinam Pagavel: o checkout não pergunta o tipo.',
          },
          activeLine: L3(8, 11, 12),
          list: drawers('meios', ['Pix', 'Cartao'], 'pagar', 0),
          output: 'Pix de 50',
        },
        {
          caption: 'Sua vez: acrescente Cripto sem mexer no laço.',
          list: drawers('meios', ['Pix', 'Cartao'], 'pagar', 1),
          output: 'Pix de 50\nCartão de 50',
        },
      ],
      notes: [
        'Junta tudo: interface, variável do tipo do contrato e a mesma chamada',
        'Desafio: Cripto com pagar(valor) devolvendo "Cripto de " + valor',
        'Extra: Boleto com uma taxa de 3 no pagar',
      ],
    },

    // 19 · E
    {
      id: 'resumo',
      kind: 'cards',
      depth: 'core',
      title: 'Os quatro pilares',
      columns: 4,
      cards: [
        { title: 'Abstração', value: '{k:class} {t:Aluno}', text: 'Guardar o que importa.' },
        { title: 'Encapsulamento', value: '{k:private} {n:saldo}', text: 'O objeto protege os dados.' },
        { title: 'Herança', value: '{k:extends} {t:Pessoa}', text: 'A filha reaproveita a mãe.' },
        { title: 'Polimorfismo', value: '{n:f}.{f:area}()', text: 'Cada objeto responde do seu jeito.' },
      ],
      notes: [
        'Polimorfismo foi o quarto pilar e fecha a trilha',
        'Os quatro trabalham juntos: classes abstraem, escondem, herdam e respondem cada uma do seu jeito',
        'Abrir para perguntas; sugestão de projeto: um sistema de escola ou de loja com os quatro pilares',
      ],
    },
  ],
};
