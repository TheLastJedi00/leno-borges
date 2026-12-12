import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ObjectState } from '../../kit.data';
import { KitObject, objectBands, objectSize, objectsSize } from './object';

const planta: ObjectState = {
  id: 'aluno',
  className: 'Aluno',
  blueprint: true,
  fields: [
    { name: 'nome', type: { js: '', ts: 'string', java: 'String' } },
    { name: 'nota', type: { js: '', ts: 'number', java: 'double' } },
  ],
  methods: [{ name: 'aprovado' }],
};

const ana: ObjectState = {
  id: 'a1',
  className: 'Aluno',
  address: '#A1',
  fields: [
    { name: 'nome', value: '"Ana"', focus: true },
    { name: 'nota', value: '8' },
  ],
  methods: [{ name: 'aprovado', active: true }],
};

describe('objeto (tamanho)', () => {
  it('cresce com os compartimentos, os valores e os objetos lado a lado', () => {
    const one = objectSize(ana, 'java');
    expect(objectSize({ ...ana, fields: [...ana.fields, { name: 'matricula', value: '"2026-001"' }] }, 'java').height)
      .toBeGreaterThan(one.height);
    expect(objectSize({ ...ana, fields: [{ name: 'nome', value: '"Ana Beatriz Moreira"' }] }, 'java').width)
      .toBeGreaterThan(one.width);
    expect(objectsSize([ana, { ...ana, id: 'a2' }], 'java').width).toBeGreaterThan(2 * one.width);
  });
});

describe('KitObject (componente)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] }));

  const render = (state: ObjectState, syntax: 'js' | 'ts' | 'java' = 'java') => {
    const fixture = TestBed.createComponent(KitObject);
    fixture.componentRef.setInput('state', state);
    fixture.componentRef.setInput('syntax', syntax);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('planta tracejada, sem endereço, com o tipo por sintaxe nos compartimentos', () => {
    const el = render(planta, 'ts');
    expect(el.querySelector('.object')!.classList).toContain('is-blueprint');
    expect(el.querySelector('.address')).toBeNull();
    expect(el.querySelector('.field-value')).toBeNull();
    expect(el.querySelector('.field-type')!.textContent).toBe('string');
  });

  it('objeto com valores, endereço, compartimento em destaque e botão aceso', () => {
    const el = render(ana);
    expect(el.querySelector('.address')!.textContent).toBe('#A1');
    const values = [...el.querySelectorAll('.field-value')].map((v) => v.textContent);
    expect(values).toEqual(['"Ana"', '8']);
    expect(el.querySelectorAll('.field.is-focus').length).toBe(1);
    expect(el.querySelector('.method.is-active')!.textContent).toBe('aprovado()');
  });

  it('rótulo para leitor de tela com a classe, o endereço e os compartimentos', () => {
    const label = render(ana).querySelector('[role="img"]')!.getAttribute('aria-label')!;
    expect(label).toContain('Aluno');
    expect(label).toContain('#A1');
    expect(label).toContain('nome "Ana"');
    expect(label).toContain('aprovado');
  });

  it('compartimento privado: cadeado fechado, aberto por dentro, vermelho no acesso de fora', () => {
    const conta = (extra: object): ObjectState => ({
      id: 'c',
      className: 'Conta',
      address: '#C1',
      fields: [{ name: 'saldo', value: '100', locked: true, ...extra }],
    });
    const closed = render(conta({}));
    expect(closed.querySelector('.field.is-locked .lock')).not.toBeNull();
    expect(closed.querySelector('.lock.is-open')).toBeNull();
    expect(closed.querySelector('[role="img"]')!.getAttribute('aria-label')).toMatch(/saldo \(\S+\) 100/);
    expect(render(conta({ open: true })).querySelector('.lock.is-open')).not.toBeNull();
    expect(render(conta({ error: true })).querySelector('.field.is-locked.is-error')).not.toBeNull();
    expect(render({ ...ana }).querySelector('.lock')).toBeNull();
  });

  it('herança: faixa da mãe com o herdado, tampa da filha e o super acendendo os dois', () => {
    const prof = (active: 'own' | 'super' | 'both'): ObjectState => ({
      id: 'p',
      className: 'Professor',
      address: '#P1',
      parent: 'Pessoa',
      fields: [
        { name: 'nome', value: '"Rui"', inherited: 'Pessoa' },
        { name: 'disciplina', value: '"Matemática"' },
      ],
      methods: [{ name: 'apresentar', inherited: 'Pessoa', overridden: true, active }],
    });
    const own = render(prof('own'));
    expect(own.querySelectorAll('.band').length).toBe(2);
    expect(own.querySelector('.band.is-parent .band-name')!.textContent).toBe('Pessoa');
    expect(own.querySelector('.band.is-parent .field-name')!.textContent).toContain('nome');
    expect(own.querySelector('.method.is-overridden.is-active')).not.toBeNull();
    expect(own.querySelector('.method.is-super')).toBeNull();
    const both = render(prof('both'));
    expect(both.querySelector('.method.is-active.is-super')).not.toBeNull();
    expect(render(prof('super')).querySelector('.method.is-active')).toBeNull();
    expect(own.querySelector('[role="img"]')!.getAttribute('aria-label')).toMatch(
      /nome \(\S+ \S+ Pessoa\) "Rui".*apresentar \(\S+ \S+ Pessoa\) \(\S+ \S+ Professor\)/,
    );
  });
  it('abstrata: selo na planta, botão só contorno, erro no new e no botão vazio', () => {
    const forma: ObjectState = {
      id: 'forma',
      className: 'Forma',
      blueprint: true,
      abstract: true,
      fields: [],
      methods: [{ name: 'area', abstract: true }],
    };
    const el = render(forma);
    expect(el.querySelector('.object.is-abstract .seal')).not.toBeNull();
    expect(el.querySelector('.method.is-abstract')).not.toBeNull();
    expect(render({ ...forma, error: true }).querySelector('.is-abstract.is-error .seal')).not.toBeNull();
    expect(el.querySelector('[role="img"]')!.getAttribute('aria-label')).toContain('Forma (');
    const vazio = render({ ...forma, abstract: false, methods: [{ name: 'area', abstract: true, error: true }] });
    expect(vazio.querySelector('.method.is-abstract.is-error')).not.toBeNull();
  });

  it('contratos: uma placa por interface; botão exigido que falta fica vermelho', () => {
    const pato: ObjectState = {
      id: 'p',
      className: 'Pato',
      address: '#P1',
      fields: [],
      methods: [{ name: 'nadar' }],
      contracts: [
        { name: 'Nadador', methods: ['nadar'] },
        { name: 'Voador', methods: ['voar'] },
      ],
    };
    const el = render(pato);
    expect(el.querySelectorAll('.contract').length).toBe(2);
    expect(el.querySelectorAll('.contract-method.is-missing').length).toBe(1);
    expect(el.querySelector('[role="img"]')!.getAttribute('aria-label')).toMatch(/Nadador.*Voador/);
    const withPlates = objectSize(pato, 'java').width;
    expect(withPlates).toBeGreaterThan(objectSize({ ...pato, contracts: undefined }, 'java').width);
  });
});

describe('objeto (faixas)', () => {
  it('três níveis: a classe em cima, depois a mãe mais nova, a mais antiga embaixo; mais alto', () => {
    const o: ObjectState = {
      id: 'p',
      className: 'Professor',
      parent: ['Pessoa', 'Funcionario'],
      fields: [
        { name: 'nome', value: '"Rui"', inherited: 'Pessoa' },
        { name: 'salario', value: '5000', inherited: 'Funcionario' },
        { name: 'disciplina', value: '"Física"' },
      ],
    };
    expect(objectBands(o).map((b) => b.from)).toEqual([undefined, 'Funcionario', 'Pessoa']);
    const flat = { ...o, parent: undefined, fields: o.fields.map((f) => ({ ...f, inherited: undefined })) };
    expect(objectSize(o, 'java').height).toBeGreaterThan(objectSize(flat, 'java').height);
  });
});
