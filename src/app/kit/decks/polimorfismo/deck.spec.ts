import { type PredictSlide, type SortSlide, nextLesson, tracks } from '../../kit.data';
import { branchProblems, deckProblems, jsOutputProblems, objectProblems, snippetProblems, stackProblems } from '../deck-checks';
import { code, only } from './code';
import { deck } from './deck.pt';

const track = tracks.find((t) => t.slug === 'programacao-orientada-a-objetos')!;
const lesson = track.lessons.find((l) => l.slug === 'polimorfismo')!;

describe('aula polimorfismo', () => {
  it('vem depois de herança e fecha a trilha (sem convite depois)', () => {
    expect(track.lessons.at(-1)).toBe(lesson);
    expect(nextLesson('programacao-orientada-a-objetos', 'heranca')?.lesson).toBe(lesson);
    expect(nextLesson('programacao-orientada-a-objetos', 'polimorfismo')).toBeUndefined();
  });

  it('trechos de código nas três sintaxes', () => {
    expect(snippetProblems(code)).toEqual([]);
    for (const [name, snippet] of Object.entries(only)) {
      if (typeof snippet === 'string') continue;
      expect(snippetProblems({ [name]: { js: '-', ...snippet } })).withContext(name).toEqual([]);
    }
  });

  it('JS sem abstract, interface nem implements', () => {
    for (const [name, snippet] of Object.entries(code)) {
      for (const word of ['{k:abstract}', '{k:interface}', '{k:implements}']) {
        expect(snippet.js).withContext(`${name} ${word}`).not.toContain(word);
      }
    }
  });

  it('estrutura do deck e contagem do catálogo', () => {
    const problems = deckProblems(deck, lesson);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('a saída em JS mostrada no slide é a que o código imprime', () => {
    const problems = [...jsOutputProblems(deck), ...branchProblems(deck)];
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('pilha, objetos e contratos', () => {
    const problems = [...stackProblems(deck, lesson.syntaxes), ...objectProblems(deck, lesson.syntaxes)];
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('exercícios: total 12 e classificar 3 + 3', () => {
    const predict = deck.slides.find((s): s is PredictSlide => s.kind === 'predict')!;
    expect(predict.options[predict.answer]).toBe('12');
    const sort = deck.slides.find((s): s is SortSlide => s.kind === 'sort')!;
    for (const bin of sort.bins) expect(sort.items.filter((i) => i.bin === bin.id).length).toBe(3);
  });
});
