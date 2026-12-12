import { type PredictSlide, type SortSlide, nextLesson, tracks } from '../../kit.data';
import { deckProblems, jsOutputProblems, objectProblems, snippetProblems, stackProblems } from '../deck-checks';
import { code, only } from './code';
import { deck } from './deck.pt';

const track = tracks.find((t) => t.slug === 'programacao-orientada-a-objetos')!;
const lesson = track.lessons.find((l) => l.slug === 'heranca')!;

describe('aula herança', () => {
  it('vem depois de construtor e encapsulamento', () => {
    expect(track.lessons[2]).toBe(lesson);
    expect(nextLesson('programacao-orientada-a-objetos', 'construtor-e-encapsulamento')?.lesson).toBe(lesson);
  });

  it('trechos de código nas três sintaxes', () => {
    expect(snippetProblems(code)).toEqual([]);
    expect(snippetProblems({ protectedEmail: { ...only.protectedEmail, js: '-' } })).toEqual([]);
  });

  it('@Override só no Java; override do TS só no slide do erro de digitação', () => {
    for (const [name, snippet] of Object.entries(code)) {
      expect(snippet.js).withContext(name).not.toContain('Override');
      expect(snippet.ts).withContext(name).not.toContain('@Override');
      if (name !== 'typo') expect(snippet.ts).withContext(name).not.toContain('{k:override}');
    }
    expect(code.override.java).toContain('{k:@Override}');
  });

  it('estrutura do deck e contagem do catálogo', () => {
    const problems = deckProblems(deck, lesson);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('a saída em JS mostrada no slide é a que o código imprime', () => {
    const problems = jsOutputProblems(deck);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('pilha e objetos: faixas de mães que o objeto tem', () => {
    const problems = [...stackProblems(deck, lesson.syntaxes), ...objectProblems(deck, lesson.syntaxes)];
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('exercícios: quem responde e classificar 3 + 3', () => {
    const predict = deck.slides.find((s): s is PredictSlide => s.kind === 'predict')!;
    expect(predict.options[predict.answer]).toBe('Pessoa, Pessoa, Professor');
    const sort = deck.slides.find((s): s is SortSlide => s.kind === 'sort')!;
    for (const bin of sort.bins) expect(sort.items.filter((i) => i.bin === bin.id).length).toBe(3);
  });
});
