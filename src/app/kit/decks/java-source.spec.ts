import { javaSource } from './java-source';
import { withoutHash } from './java-source';

describe('javaSource (check:java)', () => {
  it('sem classe nem // no main, tudo dentro do main', () => {
    const src = javaSource('int x = 1;\nSystem.out.println(x);');
    expect(src).toContain('import java.util.*;');
    expect(src).toMatch(/main\(String\[\] args\) throws Exception \{\n {4}int x = 1;\n {4}System\.out\.println\(x\);\n {2}\}\n\}/);
  });

  it('com // no main, as funções ficam na classe e o resto no main', () => {
    const src = javaSource('static int dobro(int n) {\n    return n * 2;\n}\n// no main\nSystem.out.println(dobro(4));');
    const classAt = src.indexOf('public class Main {');
    const fnAt = src.indexOf('  static int dobro(int n) {');
    const mainAt = src.indexOf('public static void main');
    expect(classAt).toBeGreaterThan(-1);
    expect(fnAt).toBeGreaterThan(classAt);
    expect(mainAt).toBeGreaterThan(fnAt);
    expect(src.indexOf('    System.out.println(dobro(4));')).toBeGreaterThan(mainAt);
    expect(src).not.toContain('// no main');
  });

  it('com a classe no trecho, usa o trecho como está', () => {
    const code = 'public class Main {\n  public static void main(String[] args) {}\n}';
    expect(javaSource(code)).toBe(`import java.util.*;\n${code}\n`);
  });

  it('mantém os imports do trecho no topo', () => {
    expect(javaSource('import java.util.List;\nint x = 1;').startsWith('import java.util.List;\npublic class Main {')).toBeTrue();
  });

  it('com // no main, as classes ficam no nível do arquivo, fora da Main', () => {
    const code = [
      'class Aluno {',
      '    String nome = "";',
      '}',
      'abstract class Forma {',
      '    abstract double area();',
      '}',
      'interface Pagavel {',
      '    void pagar(double valor);',
      '}',
      'static int dobro(int n) {',
      '    return n * 2;',
      '}',
      '// no main',
      'Aluno a1 = new Aluno();',
    ].join('\n');
    const src = javaSource(code);
    const mainAt = src.indexOf('public class Main {');
    for (const decl of ['class Aluno {', 'abstract class Forma {', 'interface Pagavel {']) {
      expect(src.indexOf(`\n${decl}`)).withContext(decl).toBeGreaterThan(-1);
      expect(src.indexOf(decl)).withContext(decl).toBeLessThan(mainAt);
    }
    expect(src.indexOf('  static int dobro(int n) {')).toBeGreaterThan(mainAt);
    expect(src.indexOf('    Aluno a1 = new Aluno();')).toBeGreaterThan(src.indexOf('public static void main'));
  });
});

describe('saída do Java sem o hash', () => {
  it('ignora o hash do texto de um objeto e de um array, e mais nada', () => {
    expect(withoutHash('Aluno@1b6d3586')).toBe(withoutHash('Aluno@6d06d69c'));
    expect(withoutHash('[Ljava.lang.String;@7a81197d')).toBe('[Ljava.lang.String;@');
    expect(withoutHash('ana@escola.com')).toBe('ana@escola.com');
    expect(withoutHash('Aluno@1b6d3586')).not.toBe(withoutHash('Professor@1b6d3586'));
  });
});

describe('javaSource com classe de uma linha', () => {
  it('classe de uma linha fica no arquivo e o static seguinte dentro da Main', () => {
    const src = javaSource(
      ['class Forma {}', 'static void imprimir(Forma f) {', '  System.out.println("Forma");', '}', '// no main', 'imprimir(new Forma());'].join('\n'),
    );
    expect(src.indexOf('class Forma {}')).toBeLessThan(src.indexOf('public class Main'));
    expect(src.indexOf('static void imprimir')).toBeGreaterThan(src.indexOf('public class Main'));
  });
});
