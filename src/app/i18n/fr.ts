import type { Dictionary } from './dictionary';
import { kitPaths, partners, projectUrls } from '../pages/home/home.data';

// Français canadien (OQLF) : « courriel », « infonuagique », espace insécable avant « : » et
// espace fine avant « ? ». À faire relire par un locuteur natif avant publication.
export const fr: Dictionary = {
  meta: {
    htmlLang: 'fr-CA',
    title:
      'Leno Borges, développeur logiciel full stack et formateur techno | Barrie et RGT, Ontario',
    description:
      'Leno Borges, développeur logiciel full stack (TypeScript, Angular, Node.js/NestJS, Java/Spring Boot) et formateur techno à Barrie et dans la RGT, Ontario, Canada, et à Blumenau, Brésil. Plateformes SaaS et EdTech, API REST, IA générative et architecture infonuagique sans serveur.',
  },
  header: {
    navLabel: 'Principale',
    home: 'Page d’accueil de Leno Borges',
    nav: { about: 'À propos', experience: 'Expérience', skills: 'Compétences', education: 'Formation' },
    contact: 'Me joindre',
    admin: 'Espace réservé',
    langLabel: 'Langue',
    langNames: { en: 'English', fr: 'Français (Canada)', pt: 'Português (Brasil)' },
  },
  hero: {
    location: 'Barrie et RGT, Canada · Blumenau, SC, Brésil',
    roleLead: 'Développeur logiciel full stack',
    roleTail: 'formateur techno',
    tagline:
      'Plateformes SaaS et EdTech de bout en bout avec TypeScript, Angular, NestJS et Java/Spring, où l’IA générative automatise l’opérationnel.',
    ctaExperience: 'Voir l’expérience ↓',
    ctaContact: 'Me joindre',
  },
  owner: {
    alt: 'Leno Borges, en blouson de cuir noir, expliquant un concept en classe chez ProWay',
    caption: 'En classe · ProWay, Blumenau',
  },
  about: {
    title: 'À propos',
    summary:
      'Développeur logiciel full stack expérimenté dans la conception de plateformes SaaS et de solutions EdTech de bout en bout avec Angular, NestJS et l’écosystème Java/Spring. Axé sur la traduction de règles d’affaires complexes en architectures modulaires et efficaces.',
    summaryExtra:
      'Solide expérience pratique de l’intégration de l’IA générative pour automatiser les processus opérationnels, avec des choix d’architecture attentifs aux coûts, comme la migration d’un monolithe vers le sans serveur et le changement d’hébergeur. Profil pratique avec un historique de mentorat technique, alliant livraison agile et souci réel du produit et de l’utilisateur final.',
    metrics: [
      {
        value: '5 jours → 2 min',
        label: 'Production de matériel pédagogique avec l’IA générative chez BF Academy',
      },
      {
        value: '3 h → 1 min',
        label: 'Création de matériel personnalisé par l’IA générative chez Matriz do DNA',
      },
    ],
  },
  experience: {
    title: 'Expérience',
    lead: 'Leadership technique et ingénierie de bout en bout de solutions SaaS et EdTech, automatisation par l’IA et formation de développeurs.',
    techsLabel: 'Technologies',
    visit: 'Visiter',
    newTab: '(s’ouvre dans un nouvel onglet)',
    items: [
      {
        title: 'Liga Dev',
        subtitle: 'Cours de programmation personnel',
        role: 'Fondateur',
        period: 'Depuis 2026',
        location: 'À distance',
        badge: 'En cours',
        url: projectUrls.ligaDev,
        techs: ['Angular', 'NestJS', 'Serverless', 'IA générative', 'CI/CD'],
        paths: [
          {
            path: 'Cours de programmation',
            description:
              'Création de mon propre cours de programmation, alliant mon expérience de formateur technique à une plateforme maison.',
          },
          {
            path: 'Plateforme',
            description:
              'Bâtie sur la même architecture que BF Academy, avec Angular au frontal et NestJS en arrière-plan.',
          },
          {
            path: 'IA générative et sans serveur',
            description:
              'Matériel personnalisé généré par l’IA sur une infrastructure sans serveur, avec des pipelines CI/CD.',
          },
        ],
      },
      {
        title: 'Delcastanher',
        partners: [partners.lidianeDelcastanher],
        subtitle: 'Services administratifs · Projet à la pige',
        role: 'Développeur full stack',
        period: 'Depuis sept. 2026',
        location: 'À distance',
        badge: 'Actuel',
        url: projectUrls.delcastanher,
        techs: ['Angular', 'NestJS', 'Serverless', 'PostgreSQL'],
        paths: [
          {
            path: 'Plateforme',
            description:
              'Développement full stack de la plateforme de l’Imersão RH Estratégico (programme de RH stratégique), avec Angular au frontal et NestJS en arrière-plan.',
          },
          {
            path: 'Données',
            description: 'Modélisation et persistance des données avec PostgreSQL.',
          },
          {
            path: 'Sans serveur',
            description: 'Architecture sans serveur à haute disponibilité.',
          },
        ],
      },
      {
        title: 'Tichr',
        subtitle: 'Plateforme SaaS éducative multiforfait',
        role: 'Développeur full stack',
        period: 'Depuis avr. 2026',
        location: 'À distance',
        url: projectUrls.tichr,
        badge: 'Actuel',
        techs: [
          'Angular 20 (Signals)',
          'NestJS 11',
          'Firebase',
          'Firestore',
          'Gemini',
          'CQRS',
          'JWT',
        ],
        paths: [
          {
            path: 'Plateforme de bout en bout',
            description:
              'Développement d’une plateforme SaaS éducative multiforfait avec Angular 20 (Signals, Standalone) au frontal et NestJS 11 avec Firebase en arrière-plan.',
          },
          {
            path: 'Moteur de planification',
            description:
              'Moteur à base de règles qui projette et recalcule dynamiquement les horaires scolaires, éliminant le travail manuel de report des dates en cas d’imprévu.',
          },
          {
            path: 'CQRS et temps réel',
            description:
              'Architecture hybride fondée sur le CQRS et une séparation stricte des composants Smart et Dumb, combinant des commandes par API REST et la lecture d’état en temps réel (Firestore) pour des jeux éducatifs multijoueurs.',
          },
          {
            path: 'IA générative et sécurité',
            description:
              'Intégration de Gemini pour la création automatisée de contenu pédagogique et authentification personnalisée par NIP avec JWT, axée sur la sécurité et l’isolement du portail étudiant.',
          },
        ],
      },
      {
        title: 'ProWay',
        partners: [partners.proway],
        kitPath: kitPaths.root,
        subtitle: 'Éducation, formation de développeurs et consultation',
        role: 'Formateur technique',
        period: 'Depuis janv. 2026',
        location: 'Blumenau, SC, Brésil · Temps partiel',
        badge: 'Actuel',
        techs: ['Java', 'POO', 'Node.js', 'SQL', 'Angular', 'JavaScript', 'TypeScript', 'Git'],
        paths: [
          {
            path: 'Tech Explorers',
            description:
              'Initiation à la programmation et à la pensée informatique pour les adolescents.',
          },
          {
            path: 'Formation et spécialisation',
            description:
              'Formation technique intensive pour jeunes et adultes en réorientation de carrière ou en spécialisation.',
          },
          {
            path: 'Entreprises',
            description:
              'Consultation et formation sur mesure pour les entreprises, les entrepreneurs et les cadres.',
          },
        ],
      },
      {
        title: 'Matriz do DNA',
        partners: [partners.paulaMarjorie],
        subtitle: 'Plateforme de formation pour entrepreneures · Pige',
        role: 'Développeur',
        period: 'Depuis janv. 2026',
        location: 'À distance',
        badge: 'En cours',
        techs: ['Angular', 'NestJS', 'Gemini', 'Serverless', 'CI/CD'],
        paths: [
          {
            path: 'Plateforme',
            description:
              'Développement, avec Angular et NestJS, de la plateforme d’une entrepreneure qui forme d’autres entrepreneures.',
          },
          {
            path: 'Contenu avec Gemini',
            description:
              'Module d’IA générative avec Gemini qui personnalise le matériel de chaque élève, réduisant le temps de production de 3 heures à 1 minute.',
          },
          {
            path: 'Sans serveur et CI/CD',
            description:
              'Même architecture modulaire sans serveur que BF Academy, à haute disponibilité et avec des pipelines CI/CD.',
          },
        ],
      },
      {
        title: 'BF Academy',
        partners: [partners.barbaraFarias],
        subtitle: 'EdTech et LMS propriétaire',
        role: 'Cofondateur · Développeur logiciel',
        period: 'Depuis oct. 2025',
        location: 'À distance',
        url: projectUrls.bfAcademy,
        badge: 'Cofondateur',
        techs: ['Angular', 'NestJS', 'Serverless', 'IA générative', 'Vercel', 'CI/CD'],
        paths: [
          {
            path: 'LMS de bout en bout',
            description:
              'Leadership technique et développement de bout en bout d’un LMS, avec Angular au frontal et NestJS en arrière-plan.',
          },
          {
            path: 'IA générative',
            description:
              'Module qui a automatisé la création de matériel pédagogique, réduisant le temps de production de 5 jours à 2 minutes.',
          },
          {
            path: 'Cloud Run → Vercel',
            description:
              'Migration d’un service de Cloud Run vers Vercel pour réduire les coûts d’hébergement, dans une architecture modulaire sans serveur avec des pipelines CI/CD.',
          },
        ],
      },
      {
        title: 'Système de prise de rendez-vous',
        subtitle: 'Projet autonome',
        role: 'Développeur',
        period: 'D’oct. 2025 à nov. 2025',
        location: 'Blumenau, SC, Brésil',
        techs: ['Angular', 'Serverless'],
        paths: [
          {
            path: 'Rendez-vous en ligne',
            description: 'Développement d’un système de prise de rendez-vous en ligne avec Angular.',
          },
          {
            path: 'Monolithe → sans serveur',
            description:
              'Migration d’une architecture monolithique vers le sans serveur, éliminant les coûts de serveurs inactifs et augmentant la disponibilité.',
          },
        ],
      },
    ],
  },
  skills: {
    title: 'Compétences',
    groups: [
      { category: 'Langages', skills: ['TypeScript', 'Java', 'JavaScript', 'SQL'] },
      {
        category: 'Cadriciels et bibliothèques',
        skills: ['Angular', 'Node.js', 'NestJS', 'Spring Boot', 'RxJS', 'Signals'],
      },
      {
        category: 'Architecture et patrons',
        skills: ['API REST', 'Clean Architecture', 'Serverless', 'SOLID', 'Design Patterns', 'CQRS'],
      },
      {
        category: 'Infonuagique et DevOps',
        skills: ['Docker', 'CI/CD', 'GCP', 'Firebase', 'Vercel', 'Git/GitHub'],
      },
      { category: 'Intelligence artificielle', skills: ['Intégration de LLM', 'AI Studio'] },
      { category: 'Bases de données', skills: ['PostgreSQL', 'MySQL', 'Firestore'] },
    ],
  },
  partners: {
    label: 'Partenaire',
    linkedin: 'profil LinkedIn',
  },
  education: {
    title: 'Formation',
    items: [
      {
        title: 'Bootcamp en soutien AMS',
        institution: 'T-Systems / ProWay',
        partners: [partners.tsystems, partners.proway],
        period: 'déc. 2025',
        modules: [
          {
            name: 'Gestion des services et des processus',
            hours: 'ITIL et ITSM · 44 h',
            description:
              'Approche axée sur les services et les SLA pour organiser le travail des équipes et assurer des livraisons constantes.',
          },
          {
            name: 'Leadership d’équipes diversifiées',
            hours: 'Compétences humaines et communication · 24 h',
            description:
              'Intelligence émotionnelle et service à la clientèle pour gérer les parties prenantes et harmoniser les attentes entre équipes techniques et secteurs d’affaires.',
          },
          {
            name: 'Vision globale de l’architecture',
            hours: 'Infonuagique, DevOps et réseaux · 36 h',
            description:
              'Compréhension de l’infrastructure qui soutient le code, pour diriger des déploiements critiques et des discussions d’architecture.',
          },
          {
            name: 'Mentorat et excellence technique',
            hours: 'Java, API et BD · 100 h+',
            description:
              'Référence technique et mentor pour les collègues de classe pendant les projets pratiques, ce qui a mené à une invitation à se joindre à l’équipe de formateurs de ProWay.',
          },
        ],
      },
      {
        title: 'Analyse et développement de systèmes',
        institution: 'Uniasselvi',
        period: 'Fin prévue 06/2027',
      },
    ],
  },
  languages: {
    title: '05 · Langues',
    items: [
      { name: 'Portugais', level: 'Langue maternelle' },
      { name: 'Anglais', level: 'Intermédiaire (B1)' },
      { name: 'Français', level: 'Débutant (A1)' },
    ],
  },
  contact: {
    eyebrow: 'Me joindre',
    titleLead: 'On se',
    titleAccent: 'parle ?',
    emailLabel: 'Courriel',
    whatsappMessage: 'Bonjour Leno, j’ai vu votre portfolio et j’aimerais discuter avec vous !',
  },
  footer: {
    location: 'Barrie et RGT, Canada · Blumenau, SC, Brésil',
    rights: 'Tous droits réservés.',
    admin: 'Espace réservé',
  },
  kit: {
    cardButton: 'Trousse pédagogique',
    meta: {
      title: 'Trousse pédagogique · Leno Borges',
      description:
        'Présentations interactives de programmation, gratuites et sans connexion : logique de programmation avec des exemples en JavaScript, TypeScript et Java.',
      lessonSuffix: ' · Trousse pédagogique · Leno Borges',
    },
    ptOnly: 'Le contenu des cours est offert en portugais.',
    catalog: {
      eyebrow: 'Matériel pédagogique',
      title: 'Trousse pédagogique',
      intro:
        'Des présentations interactives que j’utilise dans mes cours, accessibles à tous, sans connexion. Choisissez le langage du groupe et le parcours, d’une révision rapide à un cours complet.',
      back: 'Retour au portfolio',
      duration: 'Durée',
      slides: 'Diapositives',
      essentialSlides: 'essentielles',
      totalSlides: 'au total',
      syntax: 'Syntaxe',
      mode: 'Parcours',
      present: 'Présenter',
    },
    modes: { essencial: 'Essentiel', completo: 'Complet' },
    modeHints: {
      essencial: 'Juste ce qu’il faut pour couvrir le sujet, environ 10 min',
      completo: 'Avec approfondissements, anecdotes et exercices',
    },
    tracks: {
      'logica-de-programacao': {
        title: 'Logique de programmation',
        description: 'La base pour commencer à programmer dans n’importe quel langage.',
        lessons: {
          'variaveis-e-tipos': {
            title: 'Variables et types de données',
            summary:
              'Comment un programme conserve, nomme et reconnaît l’information, expliqué avec des coffres, des étiquettes et des objets.',
            duration: '10 min à 4 h',
          },
          'operadores-aritmeticos': {
            title: 'Opérateurs arithmétiques',
            summary:
              'Comment calculer avec les valeurs conservées : les cinq opérateurs, l’ordre des opérations et les raccourcis d’affectation.',
            duration: '10 min à 3 h',
          },
          'operadores-relacionais': {
            title: 'Opérateurs relationnels',
            summary:
              'Comment comparer des valeurs et obtenir une réponse vraie ou fausse, expliqué avec une balance.',
            duration: '10 min à 3 h',
          },
          'operadores-logicos': {
            title: 'Opérateurs logiques',
            summary:
              'Comment combiner et inverser des questions vraies ou fausses avec &&, || et !, expliqué avec des interrupteurs et une ampoule.',
            duration: '10 min à 3 h',
          },
          condicionais: {
            title: 'Structures conditionnelles',
            summary:
              'Comment un programme choisit le code à exécuter avec if, else et else if, expliqué avec un organigramme qui éclaire le chemin suivi.',
            duration: '10 min à 3 h',
          },
          'switch-case': {
            title: 'Switch case',
            summary:
              'Comment choisir un chemin parmi plusieurs à partir d’une seule valeur avec switch, case, break et default, expliqué avec des casiers de tri.',
            duration: '10 min à 3 h',
          },
          listas: {
            title: 'Listes',
            summary:
              'Comment garder plusieurs valeurs sous un seul nom et lire, ajouter, remplacer, retirer et chercher des éléments, expliqué avec un classeur à tiroirs numérotés.',
            duration: '10 min à 3 h',
          },
          'lacos-de-repeticao': {
            title: 'Boucles',
            summary:
              'Comment répéter du code avec while et for, parcourir une liste et additionner des valeurs, expliqué avec une piste où chaque tour passe par la condition.',
            duration: '10 min à 3 h',
          },
          funcoes: {
            title: 'Fonctions',
            summary:
              'Comment nommer un bout de code, lui passer des valeurs et recevoir une réponse avec return, expliqué avec une pile de salles où chaque appel ouvre la sienne.',
            duration: '10 min à 3 h',
          },
        },
      },
      'programacao-orientada-a-objetos': {
        title: 'Programmation orientée objet',
        description: 'Organiser le code en objets : les quatre piliers, un par cours.',
        lessons: {
          'classes-e-objetos': {
            title: 'Classes et objets',
            summary:
              'Comment réunir les données et le comportement d’une chose dans un objet, expliqué avec le plan d’un coffre et les coffres construits à partir de lui.',
            duration: '10 min à 3 h',
          },
          'construtor-e-encapsulamento': {
            title: 'Constructeur et encapsulation',
            summary:
              'Comment l’objet naît prêt et protège ses propres données, expliqué avec le cadenas du compartiment qui ne s’ouvre que de l’intérieur.',
            duration: '10 min à 3 h',
          },
          heranca: {
            title: 'Héritage',
            summary:
              'Comment écrire une seule fois ce que plusieurs classes ont en commun, expliqué avec le plan de la classe fille monté sur celui de la classe mère.',
            duration: '10 min à 3 h',
          },
          polimorfismo: {
            title: 'Polymorphisme',
            summary:
              'Comment le même appel donne des réponses différentes selon l’objet, expliqué avec la boucle qui appuie sur le même bouton dans chaque tiroir.',
            duration: '10 min à 3 h',
          },
        },
      },
    },
    player: {
      loading: 'Chargement du cours…',
      controls: 'Commandes de la présentation',
      back: 'Retour à la trousse',
      prev: 'Précédente',
      next: 'Suivante',
      fullscreen: 'Plein écran',
      exitFullscreen: 'Quitter le plein écran',
      presenter: 'Ouvrir la fenêtre du présentateur',
      syntax: 'Syntaxe',
      mode: 'Parcours',
      slide: 'Diapositive',
      of: 'sur',
      slideRole: 'diapositive',
      progress: 'Progression de la présentation',
      end: {
        badge: 'Fin du cours',
        question: 'Passer au cours suivant ?',
        nextLabel: 'Cours suivant',
        follow: 'Continuer',
        stay: 'Rester sur ce cours',
        hint: '→ ou Entrée pour continuer · Échap pour rester',
      },
    },
    presenter: {
      title: 'Présentateur',
      current: 'Maintenant',
      next: 'Suivante',
      end: 'Fin du cours',
      notes: 'Points à aborder',
      noNotes: 'Aucun point pour cette diapositive.',
      timer: 'Temps',
      start: 'Démarrer',
      pause: 'Pause',
      reset: 'Remettre à zéro',
      hint: 'Cette fenêtre contrôle la présentation. Le groupe ne voit que la fenêtre principale.',
    },
    exercise: {
      correct: 'Bravo !',
      wrong: 'Pas encore. Essayez-en un autre.',
      reset: 'Recommencer',
      sortHint: 'Glissez chaque objet dans le bon coffre, ou cliquez sur l’objet puis sur le coffre.',
      items: 'Objets',
      placedIn: 'rangé dans',
      done: 'Tous les objets sont à leur place !',
      choose: 'Choisissez une réponse',
      reveal: 'Voir l’exécution',
      answer: 'Réponse',
      lampOn: 'ampoule allumée',
      lampOff: 'ampoule éteinte',
      circuitHint: 'Cliquez sur les interrupteurs, ou utilisez Tab et Entrée.',
      challenge: 'Défi',
      goalOn: 'Objectif : allumer l’ampoule.',
      goalOff: 'Objectif : éteindre l’ampoule.',
      solved: 'Réussi !',
      nextChallenge: 'Défi suivant',
      allDone: 'Tous les défis sont réussis !',
      goalOutput: 'Objectif : faire afficher',
      goalNothing: 'Objectif : que le programme n’affiche rien.',
      valueOf: 'Valeur de',
      nothingPrinted: '(rien ne s’affiche)',
      outsideList: 'hors de la liste',
      loopLaps: 'tours',
      stackLabel: 'pile d’appels',
      stackFile: 'fichier',
      stackReturns: 'renvoie',
      objectLabel: 'objet',
      objectBlueprint: 'plan de la classe',
      objectAt: 'à',
      objectPrivate: 'privé',
      objectInherited: 'hérité de',
      objectOverridden: 'redéfini dans',
      objectAbstract: 'abstraite',
      objectContract: 'signe le contrat',
      objectMethods: 'méthodes',
    },
  },
};
