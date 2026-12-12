import type {
  Education,
  Experience,
  Language,
  Metric,
  SkillGroup,
} from '../pages/home/home.data';
import type { Mode, TrackTexts } from '../kit/kit.data';

export type Lang = 'en' | 'fr' | 'pt';

/** Contrato de tradução: en.ts, fr.ts e pt.ts implementam esta interface (chave faltando = erro de build). */
export interface Dictionary {
  meta: { htmlLang: string; title: string; description: string };
  header: {
    navLabel: string;
    home: string;
    nav: { about: string; experience: string; skills: string; education: string };
    contact: string;
    /** Rótulo do cadeado que leva à área restrita (só ícone). */
    admin: string;
    langLabel: string;
    langNames: Record<Lang, string>;
  };
  hero: {
    location: string;
    roleLead: string;
    roleTail: string;
    tagline: string;
    ctaExperience: string;
    ctaContact: string;
  };
  owner: { alt: string; caption: string };
  about: { title: string; summary: string; summaryExtra: string; metrics: Metric[] };
  experience: {
    title: string;
    lead: string;
    techsLabel: string;
    /** Verbo do botão de link do card: "<visit> <domínio> ↗". */
    visit: string;
    /** Aviso sr-only de que o link abre em nova aba. */
    newTab: string;
    items: Experience[];
  };
  skills: { title: string; groups: SkillGroup[] };
  /** Linha de parceria em experiência e formação: "<label> · <nome> <linkedin sr-only>". */
  partners: { label: string; linkedin: string };
  education: { title: string; items: Education[] };
  languages: { title: string; items: Language[] };
  contact: {
    eyebrow: string;
    titleLead: string;
    titleAccent: string;
    emailLabel: string;
    whatsappMessage: string;
  };
  footer: { location: string; rights: string; admin: string };
  /** Kit de Ensino: interface trilíngue; o conteúdo das aulas fica no deck (PT). */
  kit: {
    /** Botão interno no card de experiência que leva ao kit. */
    cardButton: string;
    meta: { title: string; description: string; lessonSuffix: string };
    /** Aviso exibido em EN/FR: o conteúdo das aulas está em português. */
    ptOnly: string;
    catalog: {
      eyebrow: string;
      title: string;
      intro: string;
      back: string;
      duration: string;
      slides: string;
      essentialSlides: string;
      totalSlides: string;
      syntax: string;
      mode: string;
      present: string;
    };
    modes: Record<Mode, string>;
    modeHints: Record<Mode, string>;
    tracks: TrackTexts;
    player: {
      loading: string;
      controls: string;
      back: string;
      prev: string;
      next: string;
      fullscreen: string;
      exitFullscreen: string;
      presenter: string;
      syntax: string;
      mode: string;
      /** "<slide> <n> <of> <total>". */
      slide: string;
      of: string;
      slideRole: string;
      progress: string;
      /** Convite no fim da aula para seguir direto à próxima aula da trilha. */
      end: {
        badge: string;
        question: string;
        /** Rótulo antes do título da próxima aula ("Próxima aula"). */
        nextLabel: string;
        follow: string;
        stay: string;
        hint: string;
      };
    };
    presenter: {
      title: string;
      current: string;
      next: string;
      end: string;
      notes: string;
      noNotes: string;
      timer: string;
      start: string;
      pause: string;
      reset: string;
      hint: string;
    };
    exercise: {
      correct: string;
      wrong: string;
      reset: string;
      sortHint: string;
      items: string;
      placedIn: string;
      done: string;
      choose: string;
      reveal: string;
      answer: string;
      /** Estado da lâmpada do circuito, para leitor de tela. */
      lampOn: string;
      lampOff: string;
      /** Exercício de circuito. */
      circuitHint: string;
      challenge: string;
      goalOn: string;
      goalOff: string;
      solved: string;
      nextChallenge: string;
      allDone: string;
      /** Exercício "escolha o valor" (aulas de condicionais). */
      /** Antes da saída pedida: "Objetivo: fazer aparecer" `B`. */
      goalOutput: string;
      goalNothing: string;
      /** Rótulo do grupo de valores, antes do nome da variável. */
      valueOf: string;
      nothingPrinted: string;
      /** Gaveteiro da aula de listas, para leitor de tela: índice pedido que não existe. */
      outsideList: string;
      /** Placar da pista do laço (aula de laços): "voltas: 2". */
      loopLaps: string;
      /** Pilha de chamadas (aula de funções), para leitor de tela: "pilha de chamadas: ...". */
      stackLabel: string;
      /** Sala de baixo da pilha no JS/TS, que não tem `main`: o próprio arquivo. */
      stackFile: string;
      /** Antes do valor do return, para leitor de tela: "devolve 8". */
      stackReturns: string;
      /** Objeto da aula de classes, para leitor de tela: "objeto Aluno em #A1: ...". */
      objectLabel: string;
      objectBlueprint: string;
      objectAt: string;
      objectMethods: string;
      /** Selo da classe abstrata (aparece na planta) e rótulo do botão abstrato. */
      objectAbstract: string;
      /** Placa de interface: `assina o contrato Pagavel`. */
      objectContract: string;
      /** Item que veio da classe mãe: `herdado de Pessoa`. */
      objectInherited: string;
      /** Botão herdado reescrito pela filha: `sobrescrito em Professor`. */
      objectOverridden: string;
      /** Compartimento com cadeado (`private`). */
      objectPrivate: string;
    };
  };
}
