import type { Deck, ObjectState } from '../../kit.data';
import { M, T, obj, plan, ref, stack } from '../objects';
import { code, only } from './code';

// Aula 1 da trilha Programação Orientada a Objetos. Conteúdo em PT; roteiro em
// .specs/014 - Classes e Objetos/context.md
// Metáfora: a classe é a planta de um baú com compartimentos etiquetados (atributos) e botões
// (métodos); o new constrói um baú a partir da planta, num endereço; a variável guarda o endereço.

const PLANTA = plan('Aluno', [['nome', T.text], ['nota', T.int]]);
const PLANTA_APROVADO = plan('Aluno', [['nota', T.int]], ['aprovado']);

/** Aluno com nome e nota. */
const aluno = (address: string, nome: string, nota: string, focus?: 'nome' | 'nota'): ObjectState =>
  obj('Aluno', address, [
    ['nome', nome, { focus: focus === 'nome' }],
    ['nota', nota, { focus: focus === 'nota' }],
  ]);

/** Aluno com nota e o botão aprovado (aceso quando o método roda). */
const comNota = (address: string, nota: string, active = false, focus = false): ObjectState =>
  obj('Aluno', address, [['nota', nota, { focus }]], [{ name: 'aprovado', active }]);

/** Aluno só com a nota. */
const notaSo = (address: string, nota: string, focus = false): ObjectState =>
  obj('Aluno', address, [['nota', nota, { focus }]]);

const TS_THIS = "error: Cannot find name 'nota'. Did you mean the instance member 'this.nota'?";
const TS_IDADE = "error: Property 'idade' does not exist on type 'Aluno'.";
const JAVA_STATIC = 'error: non-static method aprovado() cannot be referenced from a static context';

export const deck: Deck = {
  slides: [
    // 1 · E
    {
      id: 'capa',
      kind: 'cover',
      depth: 'core',
      eyebrow: 'Programação Orientada a Objetos',
      title: 'Classes e Objetos',
      subtitle: 'Como juntar dados e comportamento num objeto só',
      notes: [
        'Começo de trilha nova: tudo de Lógica continua valendo (variável, if, laço, função)',
        'Pergunta de abertura: o que um aplicativo de banco precisa saber sobre você? E sobre a sua conta?',
        'Hoje: o primeiro pilar, a abstração, e as peças básicas: classe, objeto, atributo e método',
      ],
    },

    // 2 · E
    {
      id: 'problema',
      kind: 'scene',
      depth: 'core',
      title: 'Dados espalhados',
      description: 'O gaveteiro nomes perde a Bia; as notas continuam no lugar, e a nota da Bia passa para o Caio.',
      code: code.scattered,
      steps: [
        {
          caption: 'Com listas (aula 7), uma guarda os nomes e outra as notas. A posição liga um ao outro.',
          activeLine: { js: 2, ts: 2, java: 3 },
          list: {
            name: 'nomes',
            items: [
              { id: 'ana', value: '"Ana"' },
              { id: 'bia', value: '"Bia"' },
              { id: 'caio', value: '"Caio"' },
            ],
          },
        },
        {
          caption: 'A Bia saiu da lista de nomes, mas a nota dela ficou. Agora o Caio está na posição 1.',
          activeLine: { js: 3, ts: 3, java: 4 },
          list: {
            name: 'nomes',
            items: [
              { id: 'ana', value: '"Ana"' },
              { id: 'caio', value: '"Caio"' },
            ],
            focus: 1,
          },
        },
        {
          caption: 'Resultado: o Caio ficou com o 6 da Bia. Os dados de um aluno deviam andar juntos.',
          activeLine: { js: 4, ts: 4, java: 5 },
          output: 'Caio tirou 6',
        },
      ],
      notes: [
        'Antes das listas era pior: nome1, nota1, nome2, nota2... uma variável para cada dado de cada aluno',
        'Listas paralelas: qualquer mudança precisa ser feita nas duas, na mesma posição',
        'E se o aluno tiver também matrícula, e-mail e frequência? Cinco listas para manter alinhadas',
        'A pergunta da aula: como guardar tudo de um aluno num lugar só?',
      ],
    },

    // 3 · E
    {
      id: 'abstracao',
      kind: 'cards',
      depth: 'core',
      title: 'Abstração: o que o sistema guarda',
      lead: 'Um aluno de verdade tem muita coisa. O sistema escolhe só o que precisa.',
      cards: [
        {
          title: 'O mundo real',
          value: '{v:"Ana"}',
          text: 'Nome, nota, matrícula, altura, time do coração, cor favorita…',
        },
        {
          title: 'O sistema de notas',
          value: '{n:nome}, {n:nota}',
          text: 'Para fechar o boletim, importam o nome e a nota.',
          tone: 'good',
        },
        {
          title: 'O que fica de fora',
          value: '{n:altura}, {n:time}',
          text: 'Existe, mas não muda nada no boletim.',
          tone: 'bad',
        },
      ],
      notes: [
        'Abstração: olhar para uma coisa do mundo real e escolher o que importa para o problema',
        'O mesmo aluno, num sistema de academia, guardaria peso e altura: depende do sistema',
        'Esse é o primeiro dos quatro pilares da orientação a objetos; os outros três vêm nas próximas aulas',
      ],
    },

    // 4 · E
    {
      id: 'classe',
      kind: 'scene',
      depth: 'core',
      title: 'A classe é a planta',
      description: 'A planta da classe Aluno, tracejada: dois compartimentos vazios, nome e nota, com o tipo de cada um.',
      code: code.blueprint,
      steps: [
        {
          caption: 'class Aluno descreve como todo aluno vai ser: um nome e uma nota.',
          lines: 4,
          activeLine: 1,
          objects: [PLANTA],
        },
        {
          caption: {
            js: 'Cada atributo começa com um valor inicial: nome = "" e nota = 0.',
            ts: 'Cada atributo tem um tipo e um valor inicial: nome: string = "".',
            java: 'Cada atributo tem um tipo e um valor inicial: String nome = "".',
          },
          activeLine: 2,
        },
        {
          caption: {
            js: 'É só a planta: nenhum aluno existe ainda.',
            ts: 'É só a planta: nenhum aluno existe ainda.',
            java: 'É só a planta. Nos próximos slides, as classes ficam em cima e, depois de // no main, o que roda no main.',
          },
          activeLine: null,
        },
      ],
      notes: [
        'Classe: o molde, a receita, a planta da casa. Não é o aluno, é a descrição de como um aluno é',
        'Atributos são as variáveis da classe; o valor inicial evita um aluno sem nota',
        'Nome de classe começa com maiúscula (Aluno); nome de atributo, com minúscula (nota)',
        'Java: em projeto de verdade, cada classe pública fica no próprio arquivo (Aluno.java); nos slides, ficam juntas',
      ],
    },

    // 5 · E
    {
      id: 'new',
      kind: 'scene',
      depth: 'core',
      title: 'new: construir o objeto',
      description: 'Da planta sai um objeto Aluno no endereço #A1; o baú a1 guarda #A1.',
      code: code.blueprint,
      steps: [
        {
          caption: 'new Aluno() constrói um objeto a partir da planta, num endereço da memória: #A1.',
          activeLine: M(5),
          objects: [PLANTA, aluno('#A1', '""', '0')],
        },
        {
          caption: 'O baú a1 não guarda o aluno inteiro: guarda o endereço dele.',
          activeLine: M(5),
          objects: [PLANTA, { ...aluno('#A1', '""', '0'), focus: true }],
          chests: [ref('a1', '#A1', 'Aluno', { focus: 'item' })],
        },
      ],
      notes: [
        'Objeto: um aluno de verdade, feito a partir da classe. Também se diz instância da classe',
        'Uma planta, quantas casas quiser: cada new constrói um objeto novo',
        'O endereço (#A1) é como o das listas na aula 7: a variável aponta para onde o objeto está',
        'Java: o tipo da variável é o nome da classe (Aluno a1)',
      ],
    },

    // 6 · E
    {
      id: 'atributos',
      kind: 'scene',
      depth: 'core',
      title: 'Atributos: o ponto abre o compartimento',
      description: 'O objeto #A1 recebe nome "Ana" e nota 8; ler a1.nome mostra Ana.',
      code: code.attributes,
      steps: [
        {
          caption: 'a1.nome: o ponto abre o compartimento nome do objeto a1.',
          activeLine: M(6),
          objects: [aluno('#A1', '"Ana"', '0', 'nome')],
          chests: [ref('a1', '#A1', 'Aluno')],
        },
        {
          caption: 'Do mesmo jeito, a nota recebe 8.',
          activeLine: M(7),
          objects: [aluno('#A1', '"Ana"', '8', 'nota')],
        },
        {
          caption: 'Para ler, também é o ponto: a1.nome vale "Ana".',
          activeLine: M(8),
          objects: [aluno('#A1', '"Ana"', '8', 'nome')],
          output: 'Ana',
        },
      ],
      notes: [
        'variável.atributo: o ponto quer dizer "de dentro de"',
        'Ler e escrever funcionam como numa variável comum (aula 1)',
        'Já usamos o ponto antes: nomes.length, nomes.size(), System.out.println',
      ],
    },

    // 7 · E
    {
      id: 'dois-objetos',
      kind: 'scene',
      depth: 'core',
      title: 'Dois objetos, cada um com o seu',
      description: 'Dois objetos Aluno, #A1 com Ana e 8 e #A2 com Bia e 6, apontados pelos baús a1 e a2.',
      code: code.twoObjects,
      steps: [
        {
          caption: 'O primeiro aluno: Ana, nota 8.',
          activeLine: M(6),
          objects: [aluno('#A1', '"Ana"', '8')],
          chests: [ref('a1', '#A1', 'Aluno')],
        },
        {
          caption: 'Outro new, outro objeto, outro endereço. Bia, nota 6.',
          activeLine: M(8),
          objects: [aluno('#A1', '"Ana"', '8'), aluno('#A2', '"Bia"', '6')],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a2', '#A2', 'Aluno')],
        },
        {
          caption: 'Mesma planta, compartimentos separados: cada aluno tem a própria nota.',
          activeLine: M(9),
          objects: [aluno('#A1', '"Ana"', '8', 'nota'), aluno('#A2', '"Bia"', '6', 'nota')],
          output: '8 e 6',
        },
      ],
      notes: [
        'Resolveu o problema do slide 2: nome e nota da Bia andam juntos, no mesmo objeto',
        'Mudar a nota da Bia não mexe na nota da Ana',
        'Dez alunos, dez new: a classe é escrita uma vez só',
      ],
    },

    // 8 · A
    {
      id: 'exercicio-quanto-vale',
      kind: 'predict',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Quanto vale?',
      question: 'O que aparece na tela?',
      code: code.copyValue,
      options: ['8', '10', '0', '18'],
      answer: 0,
      explanation: 'a2.nota recebeu uma cópia do 8. Mudar a1.nota depois não muda a de a2.',
      trace: [
        {
          activeLine: M(7),
          objects: [notaSo('#A1', '8'), notaSo('#A2', '8', true)],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a2', '#A2', 'Aluno')],
        },
        {
          activeLine: M(8),
          objects: [notaSo('#A1', '10', true), notaSo('#A2', '8')],
        },
        { activeLine: M(9), output: '8' },
      ],
      notes: [
        '30 segundos para cada pessoa decidir sozinha, depois votação',
        'Copiar um número copia o valor, como na aula 1',
        'Quem marcou 10 achou que os dois compartimentos estão ligados: não estão',
      ],
    },

    // 9 · E
    {
      id: 'metodos',
      kind: 'scene',
      depth: 'core',
      title: 'Métodos: o que o objeto sabe fazer',
      description: 'O botão aprovado do objeto #A1 acende; a sala aprovado abre com this valendo #A1 e devolve true.',
      code: code.method,
      steps: [
        {
          caption: {
            js: 'aprovado() é um método: uma função que mora dentro da classe.',
            ts: 'aprovado() é um método: uma função que mora dentro da classe. A resposta é boolean.',
            java: 'aprovado() é um método, agora sem static: ele pertence ao objeto.',
          },
          activeLine: 3,
          objects: [PLANTA_APROVADO],
        },
        {
          caption: 'a1.aprovado() aperta o botão do objeto a1. A sala abre com this valendo #A1.',
          activeLine: 4,
          objects: [comNota('#A1', '8', true)],
          chests: [ref('a1', '#A1', 'Aluno')],
          stack: stack([['aprovado', [['this', '#A1']]]], 'true'),
        },
        {
          caption: 'this.nota é a nota do objeto que apertou o botão: 8 >= 7 dá true.',
          activeLine: M(9),
          objects: [comNota('#A1', '8')],
          stack: stack(),
          output: 'true',
        },
      ],
      notes: [
        'Atributos guardam (substantivos); métodos fazem (verbos): aprovado, depositar, acelerar',
        'É a função da aula 9, só que presa ao objeto: chama com objeto.metodo()',
        'this: "este objeto", o que está antes do ponto na chamada',
        'Java: lembra do static de todas as funções da aula 9? Aqui ele sai. O porquê está no slide 16',
      ],
    },

    // 10 · A
    {
      id: 'this',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'this: de qual objeto estamos falando',
      description: 'O mesmo método roda duas vezes: com this valendo #A1 devolve true, com this valendo #A2 devolve false.',
      code: code.thisObject,
      steps: [
        {
          caption: 'a1.aprovado(): a sala abre com this valendo #A1, a nota 8.',
          activeLine: 3,
          objects: [comNota('#A1', '8', true), comNota('#A2', '6')],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a2', '#A2', 'Aluno')],
          stack: stack([['aprovado', [['this', '#A1']]]], 'true'),
        },
        {
          caption: 'Devolve true e fecha.',
          activeLine: M(7),
          objects: [comNota('#A1', '8'), comNota('#A2', '6')],
          stack: stack(),
          output: 'true',
        },
        {
          caption: 'a2.aprovado(): o mesmo código, agora com this valendo #A2, a nota 6.',
          activeLine: 3,
          objects: [comNota('#A1', '8'), comNota('#A2', '6', true)],
          stack: stack([['aprovado', [['this', '#A2']]]], 'false'),
        },
        {
          caption: 'Um método escrito uma vez, uma resposta para cada objeto.',
          activeLine: M(8),
          objects: [comNota('#A1', '8'), comNota('#A2', '6')],
          stack: stack(),
          output: 'true\nfalse',
        },
      ],
      notes: [
        'O this é um parâmetro escondido: quem chama a1.aprovado() passa a1 sem escrever',
        'O método não sabe de antemão qual aluno vai receber; o this decide na hora da chamada',
        'Pergunta: o que daria a3.aprovado() com nota 7? true, porque 7 >= 7',
      ],
    },

    // 11 · A
    {
      id: 'muda-o-objeto',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Método que muda o objeto',
      description: 'receberBonus(2) abre a sala com this #A1 e pontos 2; a nota do objeto passa de 6 para 8.',
      code: code.bonus,
      steps: [
        {
          caption: 'a1.receberBonus(2): a sala abre com this valendo #A1 e o parâmetro pontos valendo 2.',
          activeLine: M(9),
          objects: [obj('Aluno', '#A1', [['nota', '6']], ['receberBonus'])],
          chests: [ref('a1', '#A1', 'Aluno')],
          stack: stack([['receberBonus', [['this', '#A1'], ['pontos', '2']]]]),
        },
        {
          caption: 'Lá dentro, this.nota recebe 6 + 2. O compartimento do objeto muda.',
          activeLine: 4,
          objects: [obj('Aluno', '#A1', [['nota', '8', { focus: true }]], [{ name: 'receberBonus', active: true }])],
        },
        {
          caption: {
            js: 'A sala fecha, mas a mudança fica no objeto: a1.nota agora vale 8.',
            ts: 'A sala fecha, mas a mudança fica no objeto (o tipo da resposta é void).',
            java: 'A sala fecha, mas a mudança fica no objeto (o método é void: não devolve nada).',
          },
          activeLine: M(10),
          objects: [obj('Aluno', '#A1', [['nota', '8']], ['receberBonus'])],
          stack: stack(),
          output: '8',
        },
      ],
      notes: [
        'Na aula 9, o que a função mudava lá dentro sumia com a sala; aqui, o objeto continua existindo',
        'O método pode receber parâmetros como qualquer função',
        'Ganho: a regra do bônus fica num lugar só (na aula 2, o objeto vai poder recusar um bônus negativo)',
      ],
    },

    // 12 · A
    {
      id: 'sem-this',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Esquecer o this',
      code: code.noThis,
      steps: [
        {
          caption: 'Dentro do método, nota sem o this. na frente.',
          activeLine: 4,
        },
        {
          caption: {
            js: 'O JavaScript procura uma variável nota, não o atributo: o programa para com um erro.',
            ts: 'O TypeScript avisa antes de rodar e ainda sugere: this.nota.',
            java: 'Em Java funciona: dentro do método, nota já quer dizer this.nota.',
          },
          activeLine: 4,
          output: { js: 'ReferenceError: nota is not defined', ts: TS_THIS, java: 'true' },
          outputTone: { js: 'error', ts: 'error', java: 'ok' },
        },
      ],
      notes: [
        'JS/TS: dentro da classe, o atributo é sempre this.atributo',
        'Java: o this fica subentendido; por isso aparece menos no código Java',
        'Java: o this volta a ser obrigatório quando um parâmetro tem o mesmo nome do atributo (aula 2)',
      ],
    },

    // 13 · A
    {
      id: 'atributo-que-nao-existe',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Atributo que não existe',
      code: code.newField,
      steps: [
        {
          caption: 'A classe Aluno não tem idade. E se o programa escrever a1.idade?',
          activeLine: M(6),
          objects: [aluno('#A1', '""', '0')],
          chests: [ref('a1', '#A1', 'Aluno')],
        },
        {
          caption: {
            js: 'O JavaScript cria o compartimento na hora, sem avisar: o objeto ficou diferente da planta.',
            ts: 'O TypeScript recusa: Aluno não tem idade.',
            java: 'O Java nem compila: Aluno não tem idade.',
          },
          activeLine: M(6),
          objects: {
            js: [obj('Aluno', '#A1', [['nome', '""'], ['nota', '0'], ['idade', '20', { focus: true }]])],
            ts: [obj('Aluno', '#A1', [['nome', '""'], ['nota', '0'], ['idade', '20', { error: true }]])],
            java: [obj('Aluno', '#A1', [['nome', '""'], ['nota', '0'], ['idade', '20', { error: true }]])],
          },
          output: { js: '20', ts: TS_IDADE, java: 'error: cannot find symbol' },
          outputTone: { js: 'ok', ts: 'error', java: 'error' },
        },
      ],
      notes: [
        'JS: cômodo, mas um erro de digitação (a1.ntoa = 8) cria um atributo novo e a nota fica 0',
        'TS e Java: a classe é um contrato, e o compilador confere',
        'Para guardar a idade, o lugar certo é a classe: acrescentar o atributo na planta',
      ],
    },

    // 14 · A
    {
      id: 'endereco',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'A variável guarda o endereço',
      description: 'Os baús a1 e a3 guardam o mesmo endereço #A1: só existe um objeto, e a nota dele vira 10.',
      code: code.sameAddress,
      steps: [
        {
          caption: 'a1 guarda o endereço do aluno, #A1.',
          activeLine: M(6),
          objects: [aluno('#A1', '""', '8')],
          chests: [ref('a1', '#A1', 'Aluno')],
        },
        {
          caption: 'a3 = a1 copia o endereço, não o objeto. Os dois baús guardam #A1.',
          activeLine: M(7),
          chests: [ref('a1', '#A1', 'Aluno', { focus: 'item' }), ref('a3', '#A1', 'Aluno', { focus: 'item' })],
        },
        {
          caption: 'Mudar a nota por a3 muda o único objeto que existe.',
          activeLine: M(8),
          objects: [aluno('#A1', '""', '10', 'nota')],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a3', '#A1', 'Aluno')],
        },
        {
          caption: 'Por isso a1.nota também vale 10.',
          activeLine: M(9),
          output: '10',
        },
      ],
      notes: [
        'Compare com o exercício do slide 8: lá, copiar um número copiava o valor',
        'Copiar uma variável de objeto copia o endereço: as duas apontam para o mesmo objeto',
        'É o mesmo comportamento das listas na aula 9 (mudar a lista dentro da função mudava a de fora)',
        'JS/TS: por isso const não impede mudar o objeto: o endereço não muda, o conteúdo pode mudar',
      ],
    },

    // 15 · A
    {
      id: 'comparar',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      title: 'Mesmos dados, objetos diferentes',
      description: 'Dois objetos com nota 8, em #A1 e #A2: comparar a1 com a2 dá false.',
      code: code.compare,
      steps: [
        {
          caption: 'Dois alunos com a mesma nota, cada um no seu endereço.',
          activeLine: M(6),
          objects: [aluno('#A1', '""', '8'), aluno('#A2', '""', '8')],
          chests: [ref('a1', '#A1', 'Aluno'), ref('a2', '#A2', 'Aluno')],
        },
        {
          caption: {
            js: '=== compara o endereço: #A1 não é #A2, então dá false.',
            ts: '=== compara o endereço: #A1 não é #A2, então dá false.',
            java: '== compara o endereço: #A1 não é #A2, então dá false.',
          },
          activeLine: M(7),
          chests: [ref('a1', '#A1', 'Aluno', { focus: 'item' }), ref('a2', '#A2', 'Aluno', { focus: 'item' })],
          output: 'false',
        },
      ],
      notes: [
        'Com objetos, igual quer dizer "o mesmo objeto", não "o mesmo conteúdo"',
        'Para comparar o conteúdo, compara-se atributo por atributo (a1.nota === a2.nota)',
        'Java: o jeito oficial é o método equals, que cada classe pode escrever do seu jeito (o String já tem o dele)',
      ],
    },

    // 16 · A (só Java)
    {
      id: 'adeus-static',
      kind: 'scene',
      depth: 'extra',
      tag: 'Aprofundamento',
      syntaxes: ['java'],
      title: 'Adeus static',
      code: only.noStatic,
      steps: [
        {
          caption: 'Na aula 9, toda função levava static. E se chamar aprovado() pela classe, sem objeto?',
          value: '{t:Aluno}',
          activeLine: 8,
          output: JAVA_STATIC,
          outputTone: 'error',
        },
        {
          caption: 'Sem static, o método é do objeto: precisa de um aluno para saber de qual nota falar.',
          value: '{n:a1}',
          activeLine: 8,
          output: 'true',
          outputTone: 'ok',
        },
      ],
      notes: [
        'static: pertence à classe, roda sem objeto (por isso as funções da aula 9 rodavam direto do main)',
        'Sem static: pertence ao objeto, e usa os atributos dele pelo this',
        'O main continua static porque a JVM chama o main antes de existir qualquer objeto',
        'Math.max e Integer.parseInt são static: não pertencem a nenhum objeto',
      ],
    },

    // 17 · A (só JS/TS)
    {
      id: 'objeto-sem-classe',
      kind: 'scene',
      depth: 'extra',
      tag: 'Curiosidade',
      syntaxes: ['js', 'ts'],
      title: 'Objeto sem classe',
      description: 'Um objeto com nome Ana e nota 8, criado direto com chaves, sem planta.',
      code: only.literal,
      steps: [
        {
          caption: {
            js: 'Em JavaScript, dá para criar um objeto direto, com chaves, sem classe.',
            ts: 'Em TypeScript também; o tipo é deduzido: { nome: string; nota: number }.',
          },
          activeLine: 1,
          objects: [obj('Object', '#A1', [['nome', '"Ana"'], ['nota', '8']])],
          chests: [ref('ana', '#A1', 'Object')],
        },
        {
          caption: 'Serve para um objeto. Para dez alunos com o mesmo método, a classe é o molde.',
          activeLine: 2,
          output: 'Ana 8',
        },
      ],
      notes: [
        'Objeto literal: muito usado em JS para agrupar dados soltos (configurações, respostas de API)',
        'Não tem métodos em comum nem garantia de que todos os alunos têm os mesmos atributos',
        'Java não tem objeto literal; o mais próximo é o record (Java 16+), uma classe curta só com dados',
      ],
    },

    // 18 · A
    {
      id: 'exercicio-atributo-ou-metodo',
      kind: 'sort',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Atributo ou método?',
      lead: 'Numa conta bancária e num carro: isto é algo que o objeto guarda ou algo que ele faz?',
      bins: [
        { id: 'atributo', shape: 'text', label: 'Guarda (atributo)' },
        { id: 'metodo', shape: 'text', label: 'Faz (método)' },
      ],
      items: [
        { value: 'saldo', bin: 'atributo' },
        { value: 'cor', bin: 'atributo' },
        { value: 'velocidade', bin: 'atributo' },
        { value: 'depositar', bin: 'metodo' },
        { value: 'acelerar', bin: 'metodo' },
        { value: 'frear', bin: 'metodo' },
      ],
      notes: [
        'Dica: substantivo costuma ser atributo; verbo costuma ser método',
        'Pergunta extra: "estaLigado" é o quê? Um atributo boolean (ou um método que responde sim ou não)',
        'Pedir à turma mais um atributo e mais um método para cada objeto',
      ],
    },

    // 19 · A
    {
      id: 'exercicio-abstraia',
      kind: 'sort',
      depth: 'extra',
      tag: 'Exercício',
      title: 'Abstraia o livro',
      lead: 'Num sistema de empréstimo da biblioteca, a classe Livro guarda ou ignora isto?',
      bins: [
        { id: 'guarda', shape: 'text', label: 'O sistema guarda' },
        { id: 'ignora', shape: 'text', label: 'O sistema ignora' },
      ],
      items: [
        { value: 'título', bin: 'guarda' },
        { value: 'autor', bin: 'guarda' },
        { value: 'disponível', bin: 'guarda' },
        { value: 'cheiro do papel', bin: 'ignora' },
        { value: 'cor da capa', bin: 'ignora' },
        { value: 'peso', bin: 'ignora' },
      ],
      notes: [
        'Não existe resposta universal: numa livraria on-line, o peso importa para o frete',
        'A pergunta certa é sempre: o que este sistema precisa para funcionar?',
        'Guardar o que não importa custa: mais campos para preencher, mais coisa para manter',
      ],
    },

    // 20 · A
    {
      id: 'origem',
      kind: 'cards',
      depth: 'extra',
      tag: 'Curiosidade',
      title: 'De onde vêm os objetos',
      lead: 'A ideia nasceu para simular o mundo real dentro do computador.',
      cards: [
        {
          title: 'Simula 67',
          value: '{t:Noruega}, {v:1967}',
          text: 'Ole-Johan Dahl e Kristen Nygaard criaram classes e objetos para simular filas, navios e fábricas.',
        },
        {
          title: 'Smalltalk',
          value: '{t:Xerox PARC}, {v:1970s}',
          text: 'Alan Kay e a equipe levaram a ideia adiante; Kay cunhou o termo "programação orientada a objetos".',
        },
        {
          title: 'Hoje',
          value: '{t:Java}, {t:TypeScript}…',
          text: 'Quase toda linguagem popular tem classes e objetos.',
        },
      ],
      notes: [
        'Simula foi criada no Centro Norueguês de Computação (Norsk Regnesentral), em Oslo',
        'Dahl e Nygaard receberam o Prêmio Turing em 2001; Alan Kay, em 2003',
        'Kay descrevia objetos como pequenos computadores que trocam mensagens entre si',
        'Fonte para citar: o artigo "The Early History of Smalltalk", de Alan Kay (1993)',
      ],
    },

    // 21 · E
    {
      id: 'turma',
      kind: 'scene',
      depth: 'core',
      title: 'Desafio: a turma inteira',
      code: code.classroom,
      steps: [
        {
          caption: {
            js: 'Uma lista de alunos (aula 7): cada posição guarda o endereço de um objeto.',
            ts: 'Uma lista de alunos (aula 7): o tipo é Aluno[], e cada posição guarda um endereço.',
            java: 'Uma lista de alunos (aula 7): List<Aluno>, e cada posição guarda um endereço.',
          },
          activeLine: M(5),
        },
        {
          caption: 'O laço da aula 8 percorre a turma e pergunta a cada aluno: aprovado?',
          activeLine: M(9),
        },
        {
          caption: 'Dois aprovados. Sua vez: a classe Produto, com comDesconto(pct).',
          activeLine: M(11),
          output: '2',
        },
      ],
      notes: [
        'Junta tudo: lista, laço, if, método e objeto',
        'O aluno do meio ficou com a nota inicial, 0: preencher atributo por atributo é trabalhoso (a aula 2 resolve com o construtor)',
        'Desafio: Produto com nome e preco; comDesconto(pct) devolve this.preco - this.preco * pct / 100; testar com preço 50 e 10% (45)',
      ],
    },

    // 22 · E
    {
      id: 'resumo',
      kind: 'cards',
      depth: 'core',
      title: 'Resumo',
      columns: 4,
      cards: [
        { title: 'Abstração', value: '{n:nome}, {n:nota}', text: 'Escolher o que o sistema guarda.' },
        { title: 'Classe', value: '{k:class} {t:Aluno}', text: 'A planta: atributos e métodos.' },
        {
          title: 'Objeto',
          value: { js: '{k:new} {t:Aluno}()', ts: '{k:new} {t:Aluno}()', java: '{k:new} {t:Aluno}()' },
          text: 'Construído com new, num endereço.',
        },
        { title: 'Ponto', value: '{n:a1}.{f:aprovado}()', text: 'Abre o atributo ou aperta o método.' },
      ],
      notes: [
        'A variável guarda o endereço do objeto, não o objeto',
        'Abstração foi o primeiro de quatro pilares',
        'Próxima aula: o construtor (o objeto já nasce pronto) e o encapsulamento (o objeto protege os próprios dados)',
        'Abrir para perguntas',
      ],
    },
  ],
};
