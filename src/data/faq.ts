import type { FaqItem } from './types';

/** Page FAQ — deux ensembles, comme dans le design. */
export const faqTrending: FaqItem[] = [
  {
    category: 'process',
    question: {
      fr: 'Comment se déroule un projet type avec vous ?',
      en: 'How does a typical project go with you?',
    },
    answer: {
      fr: 'Trois temps : un atelier de cadrage d’une semaine pour aligner le périmètre, une phase architecture et design où je livre schéma de données, maquettes et design system, puis un développement par sprints de deux semaines avec démonstration à la fin de chaque sprint. La mise en production et le transfert de compétences clôturent la mission.',
      en: 'Three stages: a one-week scoping workshop to align scope, an architecture and design phase where I deliver the data model, mockups and design system, then development in two-week sprints with a demo at the end of each one. Deployment and knowledge transfer close the engagement.',
    },
  },
  {
    category: 'process',
    question: {
      fr: 'Quels sont vos tarifs et comment facturez-vous ?',
      en: 'What are your rates and how do you invoice?',
    },
    answer: {
      fr: 'Je facture au forfait par phase, ce qui vous donne un prix ferme avant de commencer. Le paiement se fait en deux fois : 50 % à la signature, 50 % à la livraison de la phase. Pour les collaborations longues, je passe au forfait mensuel avec un engagement de volume.',
      en: 'I charge a fixed price per phase, which gives you a firm number before we start. Payment is split in two: 50% on signature, 50% on phase delivery. For long engagements I move to a monthly retainer with a volume commitment.',
    },
  },
  {
    category: 'client',
    question: {
      fr: 'Travaillez-vous avec des clients hors du Bénin ?',
      en: 'Do you work with clients outside Benin?',
    },
    answer: {
      fr: 'Oui. Je travaille en français et en anglais, avec des points de suivi asynchrones sur Slack ou par e-mail, et des appels vidéo hebdomadaires. Les clients actuels sont répartis entre le Bénin, la France et le Canada.',
      en: 'Yes. I work in French and English, with asynchronous updates on Slack or by email, and weekly video calls. Current clients are spread across Benin, France and Canada.',
    },
  },
  {
    category: 'process',
    question: {
      fr: 'Que se passe-t-il si le projet change en cours de route ?',
      en: 'What happens if the project changes midway?',
    },
    answer: {
      fr: 'Les changements font partie du travail. Je chiffre la demande en une demi-journée, je vous transmets l’impact en effort et en délai, et je n’engage rien tant que vous n’avez pas validé. Un projet sans ligne de base écrite est un projet sans frein.',
      en: 'Changes are normal. I size the request in half a day, send you the impact in effort and delay, and commit nothing until you approve. A project without a written baseline is a project without brakes.',
    },
  },
];

export const faqAsked: FaqItem[] = [
  {
    category: 'tech',
    question: {
      fr: 'Pourquoi Laravel plutôt que Symfony ou Node pur ?',
      en: 'Why Laravel rather than Symfony or plain Node?',
    },
    answer: {
      fr: 'Laravel offre le meilleur rapport entre vitesse de développement et maintenabilité sur les applications métier : conventions fortes, ORM mature, écosystème de paquets très large. Je reste à l’aise avec Symfony et Node, et je choisis la stack en fonction de votre équipe cible plutôt que par préférence personnelle.',
      en: 'Laravel offers the best balance between development speed and maintainability for business applications: strong conventions, a mature ORM, and a very broad package ecosystem. I am equally comfortable with Symfony and Node, and I pick the stack based on your target team rather than personal preference.',
    },
  },
  {
    category: 'tech',
    question: {
      fr: 'Pouvez-vous reprendre un projet existant ?',
      en: 'Can you take over an existing project?',
    },
    answer: {
      fr: 'Oui, et c’est une part importante de mon activité. Je commence par un audit court : structure, dette technique, couverture de tests et risques de sécurité. Vous repartez avec un document de priorisation et, si vous le souhaitez, je continue le développement.',
      en: 'Yes, and it is a significant part of my work. I start with a short audit: structure, technical debt, test coverage and security risks. You get a prioritisation document, and if you want I continue the development.',
    },
  },
  {
    category: 'tech',
    question: {
      fr: 'Utilisez-vous l’IA dans vos développements ?',
      en: 'Do you use AI in your development work?',
    },
    answer: {
      fr: 'Oui, comme copilote de code et pour l’intégration de modèles dans les produits. Mais je n’en fais jamais un substitut à la compréhension du domaine : dans MediConseil, la qualité de la recommandation dépend du modèle de données métier, pas du modèle de langage.',
      en: 'Yes, as a coding copilot and to integrate models into products. I never use it as a substitute for understanding the domain: in MediConseil, recommendation quality depends on the business data model, not on the language model.',
    },
  },
  {
    category: 'client',
    question: {
      fr: 'Êtes-vous disponible pour une mission courte ?',
      en: 'Are you available for a short mission?',
    },
    answer: {
      fr: 'Oui, à partir de trois jours. Un audit, une mise en production bloquée, une correction de faille ou une reprise de projet compte comme une mission courte. Pour une collaboration plus durable, préférez un forfait mensuel.',
      en: 'Yes, from three days. An audit, a blocked deployment, a security fix or a project takeover counts as a short mission. For something longer, a monthly retainer works better.',
    },
  },
];

/** FAQ courte affichée sur la page d'accueil. */
export const faqHome: FaqItem[] = [
  {
    category: 'process',
    question: {
      fr: 'Quel est le délai pour réaliser mon projet ?',
      en: 'How long does a project take?',
    },
    answer: {
      fr: 'Cela dépend du périmètre. Un site vitrine prend 1 à 3 semaines, une application web ou mobile 3 à 8 semaines. Le délai est fixé après le cadrage, avant la première ligne de code.',
      en: 'It depends on scope. A showcase site takes 1 to 3 weeks, a web or mobile app 3 to 8 weeks. The deadline is set after scoping, before the first line of code.',
    },
  },
  {
    category: 'process',
    question: {
      fr: 'Comment se passe le paiement ?',
      en: 'How does payment work?',
    },
    answer: {
      fr: 'Je fonctionne au devis ferme par phase : 50 % à la signature et 50 % à la livraison. Pour un suivi régulier, un forfait mensuel est possible.',
      en: 'I work with a fixed quote per phase: 50% on signature and 50% on delivery. For ongoing work, a monthly retainer is available.',
    },
  },
  {
    category: 'client',
    question: {
      fr: 'Travaillez-vous avec des clients hors du Bénin ?',
      en: 'Do you work with clients outside Benin?',
    },
    answer: {
      fr: 'Oui. Je travaille en français et en anglais, avec des points de suivi à distance et des appels vidéo. Les échanges se font par WhatsApp, e-mail ou visioconférence.',
      en: 'Yes. I work in French and English, with remote updates and video calls. We can communicate via WhatsApp, email or video conference.',
    },
  },
  {
    category: 'tech',
    question: {
      fr: 'Pouvez-vous reprendre un projet existant ?',
      en: 'Can you take over an existing project?',
    },
    answer: {
      fr: 'Oui. Je commence par un audit court du code et de la base de données, puis je vous propose un plan de priorisation avant de continuer le développement.',
      en: 'Yes. I start with a short audit of the code and database, then propose a prioritisation plan before continuing development.',
    },
  },
  {
    category: 'client',
    question: {
      fr: 'Comment vous contacter rapidement ?',
      en: 'How can I reach you quickly?',
    },
    answer: {
      fr: 'Le plus simple est WhatsApp au 01 58 82 16 92. Vous pouvez aussi écrire à mansouroutoures@gmail.com : je réponds généralement sous 24 h.',
      en: 'The easiest is WhatsApp on 01 58 82 16 92. You can also email mansouroutoures@gmail.com: I usually reply within 24 hours.',
    },
  },
];

/** Titres des deux blocs FAQ. */
export const faqBlocks = {
  trending: {
    title: { fr: 'Questions et réponses de la semaine', en: 'Question and answer trending weekly' },
    text: {
      fr: 'Les sujets qui reviennent le plus dans mes échanges cette semaine. Réponses directes, sans détour commercial.',
      en: 'The topics that come up most in my conversations this week. Direct answers, no sales pitch.',
    },
  },
  asked: {
    title: { fr: 'Questions posées par mes clients', en: 'Usually asked question clients' },
    text: {
      fr: 'Les questions qui reviennent systématiquement lors des premiers rendez-vous, sur la stack, la méthode et le suivi.',
      en: 'The questions that consistently come up in first calls, about stack, method and follow-up.',
    },
  },
};
