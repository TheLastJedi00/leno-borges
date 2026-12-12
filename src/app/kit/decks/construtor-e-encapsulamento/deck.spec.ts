import { type BranchSlide, type PredictSlide, type SortSlide, nextLesson, tracks } from '../../kit.data';
import { deckProblems, jsOutputProblems, objectProblems, snippetProblems, stackProblems } from '../deck-checks';
import { code, only } from './code';
import { deck } from './deck.pt';

const track = tracks.find((t) => t.slug === 'programacao-orientada-a-objetos')!;
const lesson = track.lessons.find((l) => l.slug === 'construtor-e-encapsulamento')!;

describe('aula construtor e encapsulamento', () => {
  it('vem depois de classes e objetos', () => {
    expect(track.lessons[1]).toBe(lesson);
    expect(nextLesson('programacao-orientada-a-objetos', 'classes-e-objetos')?.lesson).toBe(lesson);
  });

  it('trechos de código nas três sintaxes', () => {
    expect(snippetProblems(code)).toEqual([]);
    expect(snippetProblems({ accessor: { ...only.accessor, java: '-' } })).toEqual([]);
  });

  it('privado: # no JS, private no TS e no Java', () => {
    expect(code.privateBalance.js).toContain('{n:#saldo}');
    expect(code.privateBalance.ts).toContain('{k:private}');
    expect(code.privateBalance.java).toContain('{k:private}');
    expect(code.privateBalance.js).not.toContain('{k:private}');
  });

  it('estrutura do deck e contagem do catálogo', () => {
    const problems = deckProblems(deck, lesson);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('a saída em JS mostrada no slide é a que o código imprime', () => {
    expect(jsOutputProblems(deck)).toEqual([]);
  });

  it('pilha e objetos: o privado só muda com um método do objeto na pilha', () => {
    const problems = [...stackProblems(deck, lesson.syntaxes), ...objectProblems(deck, lesson.syntaxes)];
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('exercícios: prever 8, classificar 3 + 3, sacar com um valor por meta', () => {
    const predict = deck.slides.find((s): s is PredictSlide => s.kind === 'predict')!;
    expect(predict.options[predict.answer]).toBe('8');
    const sort = deck.slides.find((s): s is SortSlide => s.kind === 'sort')!;
    for (const bin of sort.bins) expect(sort.items.filter((i) => i.bin === bin.id).length).toBe(3);
    const branch = deck.slides.find((s): s is BranchSlide => s.kind === 'branch')!;
    for (const goal of branch.goals) expect(branch.choices.some((c) => c.output === goal)).withContext(goal).toBeTrue();
  });
});
