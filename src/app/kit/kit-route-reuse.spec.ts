import type { ActivatedRouteSnapshot, Route } from '@angular/router';
import { convertToParamMap } from '@angular/router';
import { KitRouteReuseStrategy } from './kit-route-reuse';
import { type Track, lessonNumber, nextLesson } from './kit.data';

function snap(routeConfig: Route | null, params: Record<string, string>): ActivatedRouteSnapshot {
  return { routeConfig, paramMap: convertToParamMap(params) } as ActivatedRouteSnapshot;
}

describe('KitRouteReuseStrategy', () => {
  const strategy = new KitRouteReuseStrategy();
  const player: Route = { path: 'kit/:trilha/:aula/:slide' };
  const lesson1 = { trilha: 'logica', aula: 'a1' };

  it('reaproveita ao trocar só o slide', () => {
    expect(
      strategy.shouldReuseRoute(snap(player, { ...lesson1, slide: '3' }), snap(player, { ...lesson1, slide: '2' })),
    ).toBeTrue();
  });

  it('recria ao trocar de aula', () => {
    expect(
      strategy.shouldReuseRoute(
        snap(player, { trilha: 'logica', aula: 'a2', slide: '1' }),
        snap(player, { ...lesson1, slide: '9' }),
      ),
    ).toBeFalse();
  });

  it('não reaproveita rotas diferentes', () => {
    expect(strategy.shouldReuseRoute(snap({ path: 'kit' }, {}), snap(player, lesson1))).toBeFalse();
  });

  it('rotas sem parâmetros seguem o padrão do Angular', () => {
    const home: Route = { path: '' };
    expect(strategy.shouldReuseRoute(snap(home, {}), snap(home, {}))).toBeTrue();
  });
});

describe('nextLesson', () => {
  const load = async () => ({ slides: [] });
  const lesson = (slug: string) => ({ slug, syntaxes: ['js'], counts: { essencial: 1, completo: 1 }, load });
  const list = [
    { slug: 'logica-de-programacao', lessons: [lesson('variaveis-e-tipos'), lesson('funcoes')] },
    { slug: 'vazia', lessons: [] },
    { slug: 'programacao-orientada-a-objetos', lessons: [lesson('classes-e-objetos'), lesson('heranca')] },
  ] as unknown as Track[];

  it('devolve a aula seguinte da trilha', () => {
    const next = nextLesson('logica-de-programacao', 'variaveis-e-tipos', list);
    expect(next?.lesson.slug).toBe('funcoes' as never);
    expect(next?.track).toBe(list[0]);
  });

  it('depois da última aula, a primeira da próxima trilha com aulas', () => {
    const next = nextLesson('logica-de-programacao', 'funcoes', list);
    expect(next?.track).toBe(list[2]);
    expect(next?.lesson.slug).toBe('classes-e-objetos' as never);
    expect(lessonNumber(next!.track, next!.lesson, list)).toBe('3.1');
  });

  it('última aula da última trilha, aula ou trilha desconhecida: sem próxima', () => {
    expect(nextLesson('programacao-orientada-a-objetos', 'heranca', list)).toBeUndefined();
    expect(nextLesson('logica-de-programacao', 'x', list)).toBeUndefined();
    expect(nextLesson('x', 'variaveis-e-tipos', list)).toBeUndefined();
  });
});
