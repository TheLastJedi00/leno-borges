import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../../i18n/i18n';
import {
  type ObjectField,
  type ObjectMethod,
  type ObjectState,
  type Syntax,
  parentsOf,
  pick,
} from '../../kit.data';

/** Largura de um caractere da JetBrains Mono a 22px (0,6 em). */
const CHAR = 13.2;
/** Medidas do objeto: cabeçalho, linha de compartimento, faixa de botões, vãos e bordas. */
const HEAD_H = 48;
const ROW_H = 46;
const BUTTONS_H = 52;
const PAD = 18;
const MIN_W = 220;
/** Faixa de uma classe mãe: rótulo, vão e borda. */
const BAND_H = 44;
/** Placa de contrato (interface): letra de 16px, cabeçalho, linha de botão, vãos. */
const PLATE_CHAR = 9.6;
const PLATE_PAD = 14;
const PLATE_HEAD = 40;
const PLATE_ROW = 38;
const PLATE_GAP = 14;
/** Vão entre objetos lado a lado. */
export const OBJECT_GAP = 32;

/** Texto do compartimento: o valor (objeto) ou o tipo (planta). */
function cellText(f: ObjectField, syntax: Syntax): string {
  return f.value ?? pick(f.type, syntax) ?? '';
}

/** Tamanho de um objeto no palco (para a escala fixa do slide). */
export function objectSize(o: ObjectState, syntax: Syntax): { width: number; height: number } {
  const body = objectBodySize(o, syntax);
  const plates = (o.contracts ?? []).map((c) => ({
    width: Math.max(c.name.length + 10, ...c.methods.map((m) => m.length + 4)) * PLATE_CHAR + 2 * PLATE_PAD,
    height: PLATE_HEAD + c.methods.length * PLATE_ROW + PLATE_PAD,
  }));
  if (!plates.length) return body;
  return {
    width: body.width + PLATE_GAP + Math.max(...plates.map((p) => p.width)),
    height: Math.max(body.height, plates.reduce((h, p) => h + p.height + PLATE_GAP, -PLATE_GAP)),
  };
}

/** Tamanho do corpo do objeto, sem as placas de contrato. */
export function objectBodySize(o: ObjectState, syntax: Syntax): { width: number; height: number } {
  const head = (o.className.length + (o.address?.length ?? 0) + 2) * CHAR + 2 * PAD + 24;
  const row = Math.max(
    0,
    ...o.fields.map((f) => (f.name.length + cellText(f, syntax).length) * CHAR + 56 + (f.locked ? 26 : 0)),
  );
  const bands = objectBands(o);
  const buttons = Math.max(
    0,
    ...bands.map((b) => b.methods.reduce((sum, m) => sum + (m.name.length + 2) * CHAR + 40, 0)),
  );
  const inner = bands.length > 1 ? 2 * PAD : 0;
  const height = bands.reduce(
    (h, b, i) => h + b.fields.length * ROW_H + (b.methods.length ? BUTTONS_H : 0) + (i ? BAND_H : 0),
    0,
  );
  return {
    width: Math.max(MIN_W, head + (o.abstract ? 9 * CHAR : 0), row + 2 * PAD + inner, buttons + 2 * PAD + inner),
    height: HEAD_H + height + PAD,
  };
}

/** Faixa do objeto: a da própria classe (`from` vazio) e uma por classe mãe, da mais nova à mais antiga. */
export interface ObjectBand {
  from?: string;
  fields: ObjectField[];
  methods: ObjectMethod[];
}

export function objectBands(o: ObjectState): ObjectBand[] {
  const methods = o.methods ?? [];
  const own: ObjectBand = {
    fields: o.fields.filter((f) => !f.inherited),
    methods: methods.filter((m) => !m.inherited),
  };
  const parents = [...parentsOf(o)].reverse().map((from) => ({
    from,
    fields: o.fields.filter((f) => f.inherited === from),
    methods: methods.filter((m) => m.inherited === from),
  }));
  return [own, ...parents];
}

/** Tamanho de uma fileira de objetos lado a lado. */
export function objectsSize(list: ObjectState[], syntax: Syntax): { width: number; height: number } {
  const sizes = list.map((o) => objectSize(o, syntax));
  return {
    width: sizes.reduce((a, s) => a + s.width, 0) + OBJECT_GAP * Math.max(0, sizes.length - 1),
    height: Math.max(0, ...sizes.map((s) => s.height)),
  };
}

/**
 * Objeto da aula de classes. A planta (classe) é tracejada, com os compartimentos vazios (só o
 * tipo) e os botões desenhados; o objeto é o baú construído a partir dela, com os valores nos
 * compartimentos, os botões que acendem quando o método roda e o endereço no canto.
 */
@Component({
  selector: 'kit-object',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './object.css',
  host: { class: 'inline-block' },
  template: `
    @let o = state();
    <div class="wrap" role="img" [attr.aria-label]="description()">
    <div
      class="object"
      [class.is-abstract]="o.abstract"
      [class.is-blueprint]="o.blueprint"
      [class.is-focus]="o.focus"
      [class.is-error]="o.error"
      [class.is-dim]="o.dim"
      [style.min-width.px]="width()"
    >
      <div class="head" aria-hidden="true">
        <span class="class-name">{{ o.className }}</span>
        @if (o.abstract) {
          <span class="seal">{{ abstractLabel() }}</span>
        }
        @if (o.address) {
          <span class="address">{{ o.address }}</span>
        }
      </div>
      @for (b of bands(); track b.from ?? '') {
        <div class="band" [class.is-parent]="b.from" aria-hidden="true">
          @if (b.from) {
            <span class="band-name">{{ b.from }}</span>
          }
          @if (b.fields.length) {
            <div class="fields">
              @for (f of b.fields; track f.name) {
                <div
                  class="field"
                  [class.is-focus]="f.focus"
                  [class.is-error]="f.error"
                  [class.is-locked]="f.locked"
                  animate.enter="kit-rise"
                >
                  <span class="field-name"
                    >{{ f.name }}
                    @if (f.locked) {
                      <svg class="lock" [class.is-open]="f.open" viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="5" y="11" width="14" height="10" rx="2.5" />
                        <path
                          [attr.d]="f.open ? 'M8 11V7a4 4 0 0 1 7.5-2' : 'M8 11V7a4 4 0 0 1 8 0v4'"
                          fill="none"
                          stroke-width="2.4"
                        />
                      </svg>
                    }
                  </span>
                  @if (f.value !== undefined) {
                    @for (v of [f.value]; track v) {
                      <span class="field-value" animate.enter="value-in">{{ v }}</span>
                    }
                  } @else {
                    <span class="field-type">{{ typeOf(f) }}</span>
                  }
                </div>
              }
            </div>
          }
          @if (b.methods.length) {
            <div class="methods">
              @for (m of b.methods; track m.name) {
                <span
                  class="method"
                  [class.is-overridden]="m.overridden"
                  [class.is-abstract]="m.abstract"
                  [class.is-error]="m.error"
                  [class.is-active]="lit(m, 'own')"
                  [class.is-super]="lit(m, 'super')"
                  >{{ m.name }}()</span
                >
              }
            </div>
          }
        </div>
      }
    </div>
    @if (o.contracts?.length) {
      <div class="contracts" aria-hidden="true">
        @for (c of o.contracts; track c.name) {
          <div class="contract">
            <span class="contract-name">{{ c.name }}</span>
            @for (m of c.methods; track m) {
              <span class="contract-method" [class.is-missing]="missing(m)">{{ m }}()</span>
            }
          </div>
        }
      </div>
    }
    </div>
  `,
})
export class KitObject {
  state = input.required<ObjectState>();
  syntax = input.required<Syntax>();
  private readonly t = inject(I18n).t;

  /** Largura do corpo (sem as placas, que ficam ao lado). */
  readonly width = computed(() => objectBodySize(this.state(), this.syntax()).width);
  readonly bands = computed(() => objectBands(this.state()));
  readonly abstractLabel = computed(() => this.t().kit.exercise.objectAbstract);

  /** Botão exigido pelo contrato que o objeto não tem, ou que ficou vazio (`error`). */
  missing(name: string): boolean {
    const m = this.state().methods?.find((x) => x.name === name);
    return !m || !!m.error;
  }

  /**
   * Botão aceso: `true` acende o botão; no sobrescrito, `own` a tampa, `super` o botão da mãe
   * por baixo e `both` os dois.
   */
  lit(m: ObjectMethod, part: 'own' | 'super'): boolean {
    if (!m.active) return false;
    if (m.active === true) return part === 'own';
    return m.active === 'both' || m.active === part;
  }

  typeOf(f: ObjectField): string {
    return pick(f.type, this.syntax()) ?? '';
  }

  /** Leitor de tela: `objeto Aluno em #A1: nome "Ana", nota 8; métodos: aprovado`. */
  readonly description = computed(() => {
    const ex = this.t().kit.exercise;
    const o = this.state();
    const kind = o.blueprint ? ex.objectBlueprint : ex.objectLabel;
    const at = o.address ? ` ${ex.objectAt} ${o.address}` : '';
    const notes = (item: { locked?: boolean; inherited?: string; overridden?: boolean; abstract?: boolean }) =>
      [
        item.abstract ? ex.objectAbstract : '',
        item.locked ? ex.objectPrivate : '',
        item.inherited ? `${ex.objectInherited} ${item.inherited}` : '',
        item.overridden ? `${ex.objectOverridden} ${o.className}` : '',
      ]
        .filter(Boolean)
        .map((n) => ` (${n})`)
        .join('');
    const fields = o.fields
      .map((f) => `${f.name}${notes(f)} ${cellText(f, this.syntax())}`.trim())
      .join(', ');
    const methods = o.methods?.length
      ? `; ${ex.objectMethods}: ${o.methods.map((m) => `${m.name}${notes(m)}`).join(', ')}`
      : '';
    const contracts = (o.contracts ?? []).map((c) => `; ${ex.objectContract} ${c.name}`).join('');
    const abstract = o.abstract ? ` (${ex.objectAbstract})` : '';
    return `${kind} ${o.className}${abstract}${at}: ${fields}${methods}${contracts}`;
  });
}
