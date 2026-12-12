// Monta o arquivo Java completo a partir do trecho do slide (usado pelo `npm run check:java`).
// Os slides mostram só o que importa; a classe e o `main` entram por fora.

/** Linha que separa, no slide, as funções (nível da classe) do que roda dentro do `main`. */
export const NO_MAIN = '// no main';

/** Declaração de tipo na coluna 0 (`class Aluno {`, `abstract class Forma`, `interface Pagavel`). */
const TYPE_DECL = /^(public\s+)?((abstract|final)\s+)?(class|interface|record|enum)\s/;

/** Chaves abertas menos fechadas na linha (os trechos dos slides não têm chave dentro de texto). */
const braces = (line: string) => (line.match(/{/g)?.length ?? 0) - (line.match(/}/g)?.length ?? 0);

/**
 * Separa as declarações de tipo (do `class X {` na coluna 0 até fechar a última chave, na mesma
 * linha em `class Forma {}`) do resto (as funções `static` soltas).
 */
function splitTypes(lines: string[]): { types: string[]; members: string[] } {
  const types: string[] = [];
  const members: string[] = [];
  let depth = 0;
  let inType = false;
  for (const line of lines) {
    if (!inType && TYPE_DECL.test(line)) inType = true;
    (inType ? types : members).push(line);
    if (inType) {
      depth += braces(line);
      if (depth <= 0) {
        inType = false;
        depth = 0;
      }
    }
  }
  return { types, members };
}

/**
 * Arquivo `Main.java` do trecho:
 * - com a linha `// no main`: o que vem antes é declarado fora do `main`. As classes (e
 *   interfaces) ficam no nível do arquivo, ao lado da classe `Main`; as funções `static` soltas,
 *   dentro da `Main`. O que vem depois da linha fica dentro do `main`;
 * - sem a linha e com `class`, `record` ou `enum`: o trecho já é o arquivo inteiro;
 * - sem nenhum dos dois: o trecho inteiro fica dentro do `main`.
 * Sem `import` no trecho, importa `java.util` (os slides de listas não repetem a linha).
 */
export function javaSource(code: string): string {
  const lines = code.replace(/\r/g, '').split('\n');
  const imports = lines.filter((l) => l.startsWith('import ')).join('\n') || 'import java.util.*;';
  const rest = lines.filter((l) => !l.startsWith('import '));
  const split = rest.findIndex((l) => l.trim() === NO_MAIN);
  if (split < 0 && /^\s*(public\s+)?(class|record|enum)\s/m.test(rest.join('\n'))) {
    return `${imports}\n${rest.join('\n')}\n`;
  }
  const { types, members } = splitTypes(split < 0 ? [] : rest.slice(0, split));
  const main = split < 0 ? rest : rest.slice(split + 1);
  const indent = (list: string[], pad: string) => list.map((l) => (l ? pad + l : l)).join('\n');
  const trimmed = (list: string[]) => list.join('\n').trim();
  return [
    imports,
    ...(trimmed(types) ? [trimmed(types), ''] : []),
    'public class Main {',
    ...(trimmed(members) ? [indent(members, '  '), ''] : []),
    '  public static void main(String[] args) throws Exception {',
    indent(main, '    '),
    '  }',
    '}',
    '',
  ].join('\n');
}

/**
 * Saída do Java sem o que muda a cada execução: o hash depois do `@` no texto padrão de um
 * objeto (`Aluno@1b6d3586`) ou de um array (`[Ljava.lang.String;@1b6d3586`). O slide mostra um
 * valor de exemplo; a conferência compara o resto.
 */
export function withoutHash(output: string): string {
  return output.replace(/([\w$.;\[]+)@[0-9a-f]{4,}\b/g, '$1@');
}
