import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { I18n } from '../../../i18n/i18n';
import { type ObjectField, type ObjectState, type Syntax, pick } from '../../kit.data';

/** Largura de um caractere da JetBrains Mono a 22px (0,6 em). */
const CHAR = 13.2;
/** Medidas do objeto: cabeçalho, linha de compartimento, faixa de botões, vãos e bordas. */
const HEAD_H = 48;
const ROW_H = 46;
const BUTTONS_H = 52;
const PAD = 18;
const MIN_W = 220;
/** Vão entre objetos lado a lado. */
export const OBJECT_GAP = 32;

/** Texto do compartimento: o valor (objeto) ou o tipo (planta). */
function cellText(f: ObjectField, syntax: Syntax): string {
  return f.value ?? pick(f.type, syntax) ?? '';
}

/** Tamanho de um objeto no palco (para a escala fixa do slide). */
export function objectSize(o: ObjectState, syntax: Syntax): { width: number; height: number } {
  const head = (o.className.length + (o.address?.length ?? 0) + 2) * CHAR + 2 * PAD + 24;
  const row = Math.max(
    0,
    ...o.fields.map((f) => (f.name.length + cellText(f, syntax).length) * CHAR + 56 + (f.locked ? 26 : 0)),
  );
  const buttons = (o.methods ?? []).reduce((sum, m) => sum + (m.name.length + 2) * CHAR + 40, 0);
  return {
    width: Math.max(MIN_W, head, row + 2 * PAD, buttons + 2 * PAD),
    height: HEAD_H + o.fields.length * ROW_H + (o.methods?.length ? BUTTONS_H : 0) + PAD,
  };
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
    <div
      class="object"
      role="img"
      [attr.aria-label]="description()"
      [class.is-blueprint]="o.blueprint"
      [class.is-focus]="o.focus"
      [class.is-error]="o.error"
      [class.is-dim]="o.dim"
      [style.min-width.px]="width()"
    >
      <div class="head" aria-hidden="true">
        <span class="class-name">{{ o.className }}</span>
        @if (o.address) {
          <span class="address">{{ o.address }}</span>
        }
      </div>
      <div class="fields" aria-hidden="true">
        @for (f of o.fields; track f.name) {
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
      @if (o.methods?.length) {
        <div class="methods" aria-hidden="true">
          @for (m of o.methods; track m.name) {
            <span class="method" [class.is-active]="m.active">{{ m.name }}()</span>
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

  readonly width = computed(() => objectSize(this.state(), this.syntax()).width);

  typeOf(f: ObjectField): string {
    return pick(f.type, this.syntax()) ?? '';
  }

  /** Leitor de tela: `objeto Aluno em #A1: nome "Ana", nota 8; métodos: aprovado`. */
  readonly description = computed(() => {
    const ex = this.t().kit.exercise;
    const o = this.state();
    const kind = o.blueprint ? ex.objectBlueprint : ex.objectLabel;
    const at = o.address ? ` ${ex.objectAt} ${o.address}` : '';
    const fields = o.fields
      .map((f) => `${f.name}${f.locked ? ` (${ex.objectPrivate})` : ''} ${cellText(f, this.syntax())}`.trim())
      .join(', ');
    const methods = o.methods?.length ? `; ${ex.objectMethods}: ${o.methods.map((m) => m.name).join(', ')}` : '';
    return `${kind} ${o.className}${at}: ${fields}${methods}`;
  });
}
