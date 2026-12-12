import { type PredictSlide, type SortSlide, nextLesson, pick, tracks } from '../../kit.data';
import {
  deckProblems,
  jsOutputProblems,
  objectProblems,
  snippetProblems,
  stackProblems,
} from '../deck-checks';
import { code, only } from './code';
import { deck } from './deck.pt';

const track = tracks.find((t) => t.slug === 'programacao-orientada-a-objetos')!;
const lesson = track.lessons.find((l) => l.slug === 'classes-e-objetos')!;

describe('aula classes e objetos', () => {
  it('abre a trilha de orientação a objetos e vem depois de funções', () => {
    expect(track.lessons[0]).toBe(lesson);
    expect(nextLesson('logica-de-programacao', 'funcoes')?.lesson).toBe(lesson);
  });

  it('trechos de código nas três sintaxes', () => {
    expect(snippetProblems(code)).toEqual([]);
    expect(snippetProblems({ literal: { ...only.literal, java: '-' } })).toEqual([]);
    expect(only.noStatic).toContain('@@.{f:aprovado}()');
  });

  it('no Java, as classes vêm antes do // no main e os métodos não levam static', () => {
    for (const [name, snippet] of Object.entries(code)) {
      const java = snippet.java;
      if (!java.includes('{k:class}')) continue;
      expect(java).withContext(name).toContain('{c:// no main}');
      expect(java.indexOf('{k:class}')).withContext(name).toBeLessThan(java.indexOf('{c:// no main}'));
      expect(java).withContext(name).not.toContain('{k:static}');
    }
  });

  it('estrutura do deck e contagem do catálogo', () => {
    expect(deckProblems(deck, lesson)).toEqual([]);
  });

  it('a saída em JS mostrada no slide é a que o código imprime', () => {
    expect(jsOutputProblems(deck)).toEqual([]);
  });

  it('pilha: this na sala do método, main no Java, o return chega à saída', () => {
    const problems = stackProblems(deck, lesson.syntaxes);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('objetos: endereços sem repetição e baús guardando o endereço do objeto', () => {
    const problems = objectProblems(deck, lesson.syntaxes);
    expect(problems).withContext(problems.join(' | ')).toEqual([]);
  });

  it('o this das salas é o endereço de um objeto da cena', () => {
    for (const slide of deck.slides) {
      if (slide.kind !== 'scene') continue;
      for (const step of slide.steps) {
        const frames = pick(step.stack ?? undefined, 'js')?.frames ?? [];
        for (const frame of frames.slice(1)) {
          expect(frame.vars?.[0]?.name).withContext(`${slide.id}`).toBe('this');
        }
      }
    }
  });

  it('exercício de prever: 8', () => {
    const predict = deck.slides.find((s): s is PredictSlide => s.kind === 'predict')!;
    expect(predict.options[predict.answer]).toBe('8');
  });

  it('exercícios de classificar: dois escaninhos, três itens cada', () => {
    for (const sort of deck.slides.filter((s): s is SortSlide => s.kind === 'sort')) {
      for (const bin of sort.bins) {
        expect(sort.items.filter((i) => i.bin === bin.id).length).withContext(`${sort.id} ${bin.id}`).toBe(3);
      }
    }
  });
});
