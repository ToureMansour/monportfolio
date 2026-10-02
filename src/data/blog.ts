import type { BlogPost } from './types';

const date = (iso: string, lang: 'fr' | 'en') =>
  new Date(iso).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

const d = (iso: string) => ({ fr: date(iso, 'fr'), en: date(iso, 'en') });

export const posts: BlogPost[] = [
  {
    slug: 'choisir-une-agence-de-developpement',
    title: {
      fr: 'Comment choisir la bonne agence de développement',
      en: 'How to choose the right development agency',
    },
    excerpt: {
      fr: 'Dix questions à poser avant de signer, et les signaux d’alerte que vous croiserez dans toutes les réponses.',
      en: 'Ten questions to ask before signing, and the warning signs you will meet in every answer.',
    },
    category: { fr: 'Conseil', en: 'Advice' },
    date: d('2025-11-18'),
    readingTime: { fr: '7 min de lecture', en: '7 min read' },
    image: '/images/placeholders/blog-1.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'Choisir une agence ou un freelance est un arbitrage sur la confiance, pas sur le prix affiché. Le tarif le plus bas n’est pas le moins cher une fois le projet en production : c’est souvent le plus cher en heures de reprise. Voici la méthode que j’applique moi-même quand un client me demande d’auditer un prestataire.',
          en: 'Choosing an agency or a freelancer is a bet on trust, not on the advertised price. The lowest quote is rarely the cheapest once the project is live: it is often the most expensive in rework hours. Here is the method I use myself when a client asks me to review a vendor.',
        },
      },
      { type: 'h2', text: { fr: '1. Demandez à voir l’architecture, pas le portfolio', en: '1. Ask for the architecture, not the portfolio' } },
      {
        type: 'p',
        text: {
          fr: 'Un portfolio se maquille. Demandez un schéma de données réel et un exemple de découpage en modules sur un projet que vous ne leur avez pas demandés. Un prestataire sérieux décrit ses frontières en trois minutes. Un prestataire qui hésite vous vend du peut-être.',
          en: 'A portfolio can be dressed up. Ask for a real data model and a module breakdown on a project you did not ask about. A serious vendor describes their boundaries in three minutes. A vendor who hesitates is selling you a maybe.',
        },
      },
      {
        type: 'quote',
        text: {
          fr: 'Le coût d’un projet logiciel n’est pas le prix du code. C’est le prix du code plus le prix des décisions prises avant d’écrire le code.',
          en: 'The cost of a software project is not the price of the code. It is the price of the code plus the price of decisions made before writing any code.',
        },
        cite: { fr: 'Règle que j’applique à chaque cadrage', en: 'A rule I apply to every scoping call' },
      },
      { type: 'h2', text: { fr: '2. Mettez la maintenabilité au centre', en: '2. Put maintainability at the centre' } },
      {
        type: 'list',
        items: [
          {
            fr: 'Existe-t-il une documentation OpenAPI à jour ?',
            en: 'Is there an up-to-date OpenAPI document?',
          },
          {
            fr: 'La base de tests tourne-t-elle en moins de cinq minutes ?',
            en: 'Does the test suite run in under five minutes?',
          },
          {
            fr: 'Un nouveau développeur peut-il livrer une correction en une journée ?',
            en: 'Can a new developer ship a fix within a day?',
          },
          {
            fr: 'Les dépendances sont-elles verrouillées et auditées ?',
            en: 'Are dependencies pinned and audited?',
          },
        ],
      },
      {
        type: 'image',
        src: '/images/placeholders/post-inline-1.svg',
        alt: { fr: 'Schéma d’architecture modulaire', en: 'Modular architecture diagram' },
        caption: { fr: 'Frontières de modules explicites : le travail reste lisible six mois plus tard.', en: 'Explicit module boundaries: the work stays readable six months later.' },
      },
      { type: 'h2', text: { fr: '3. Le prix doit venir avant la signature', en: '3. The price must arrive before the signature' } },
      {
        type: 'p',
        text: {
          fr: 'Un devis ferme par phase vous engage autant que moi. Si le prestataire refuse de découper, c’est qu’il n’a pas compris le périmètre — ou qu’il compte sur les avenants pour remonter le prix.',
          en: 'A fixed price per phase commits you as much as it commits them. If the vendor refuses to break the work down, they have not understood the scope — or they are counting on change orders to raise the price.',
        },
      },
      { type: 'h2', text: { fr: '4. La communication est la vraie métrique', en: '4. Communication is the real metric' } },
      {
        type: 'p',
        text: {
          fr: 'Surveillez le délai de réponse avant même la signature. Un prestataire qui répond en deux jours sur une question commerciale répondira en deux jours sur un blocage technique. La réactivité ne se négocie pas en cours de projet.',
          en: 'Watch response times even before signing. A vendor who answers a commercial question in two days will answer a technical blocker in two days too. Responsiveness cannot be negotiated mid-project.',
        },
      },
      {
        type: 'image',
        src: '/images/placeholders/post-inline-2.svg',
        alt: { fr: 'Tableau de suivi de projet', en: 'Project tracking board' },
      },
      {
        type: 'p',
        text: {
          fr: 'En résumé : demandez l’architecture, exigez un prix par phase, observez la réactivité, et vérifiez que vous êtes le client le plus petit qu’ils aient. Sur ce dernier point, posez directement la question. La réponse vous dira tout.',
          en: 'In short: ask for the architecture, require a price per phase, watch responsiveness, and check whether you are their smallest client. On that last point, ask directly. The answer tells you everything.',
        },
      },
    ],
  },
  {
    slug: 'architecture-laravel-propre',
    title: {
      fr: 'Architecture Laravel : 5 décisions qui coûtent cher',
      en: 'Laravel architecture: 5 decisions that cost a lot',
    },
    excerpt: {
      fr: 'Modularisation, services, événements, formatters et tests : les cinq arbitrages que je défends sur chaque projet métier.',
      en: 'Modularisation, services, events, formatters and tests: the five trade-offs I defend on every business project.',
    },
    category: { fr: 'Backend', en: 'Backend' },
    date: d('2025-10-30'),
    readingTime: { fr: '9 min de lecture', en: '9 min read' },
    image: '/images/placeholders/blog-2.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'Laravel est un excellent framework, mais il ne vous empêche pas d’écrire un projet illisible. Cinq décisions prises tôt suffisent à garder un codebase maintenable à trois ans.',
          en: 'Laravel is an excellent framework, but it will not stop you from writing an unreadable project. Five early decisions are enough to keep a codebase maintainable three years later.',
        },
      },
      { type: 'h2', text: { fr: '1. Découper en modules dès le jour deux', en: '1. Split into modules from day two' } },
      {
        type: 'p',
        text: {
          fr: 'Un dossier par domaine métier — Locatif, Parcelles, Flotte — avec ses propres contrôleurs, requêtes, événements et tests. Le découpage vertical résiste au temps ; le découpage par type de fichier (tous les contrôleurs ensemble) ne tient pas six mois.',
          en: 'One folder per business domain — Rentals, Plots, Fleet — each with its own controllers, queries, events and tests. Vertical slicing ages well; slicing by file type (all controllers together) does not survive six months.',
        },
      },
      { type: 'h2', text: { fr: '2. Les formulaires au lieu des controllers géants', en: '2. Form requests over giant controllers' } },
      {
        type: 'p',
        text: {
          fr: 'Validation, autorisation et transformation dans un objet dédié. Un contrôleur qui valide, calcule, envoie un e-mail et renvoie du JSON est un contrôleur qui sera modifié par six personnes différentes en six mois.',
          en: 'Validation, authorisation and transformation in a dedicated object. A controller that validates, computes, sends an email and returns JSON is a controller six different people will change over six months.',
        },
      },
      {
        type: 'quote',
        text: {
          fr: 'Le meilleur test est celui qui échoue quand quelqu’un casse la règle métier. Le pire est celui qui échoue quand quelqu’un renomme une variable.',
          en: 'The best test is the one that fails when someone breaks the business rule. The worst is the one that fails when someone renames a variable.',
        },
      },
      { type: 'h2', text: { fr: '3. Les événements pour découpler les effets de bord', en: '3. Events to decouple side effects' } },
      {
        type: 'p',
        text: {
          fr: 'Enregistrer une écriture locative déclenche une notification, une mise à jour de statistique et une trace d’audit. Ces trois choses n’ont rien à faire dans le même service : elles s’abonnent à un événement, se testent isolément et peuvent échouer sans casser la transaction métier.',
          en: 'Recording a rental entry triggers a notification, a statistics update and an audit trail. None of those three belong in the same service: they subscribe to an event, test in isolation, and can fail without breaking the business transaction.',
        },
      },
      { type: 'h2', text: { fr: '4. Un formatter par couche, jamais dans le modèle', en: '4. One formatter per layer, never in the model' } },
      {
        type: 'p',
        text: {
          fr: 'Un modèle Eloquent ne doit pas connaître le format d’une réponse API. Les ressources et presenters font ce travail, ce qui permet de changer de format sans toucher au domaine.',
          en: 'An Eloquent model should not know the shape of an API response. Resources and presenters do that job, which lets you change format without touching the domain.',
        },
      },
      { type: 'h2', text: { fr: '5. Les tests qui tournent vite', en: '5. Tests that run fast' } },
      {
        type: 'p',
        text: {
          fr: 'Une suite qui met douze minutes à tourner ne sera pas lancée. Visez moins de cinq minutes : base de données rafraîchie, factories explicites, un seul test fonctionnel par endpoint critique.',
          en: 'A suite that takes twelve minutes will not be run. Target under five: refreshed database, explicit factories, one functional test per critical endpoint.',
        },
      },
    ],
  },
  {
    slug: 'react-native-vs-flutter',
    title: {
      fr: 'React Native ou Flutter en 2025 ?',
      en: 'React Native or Flutter in 2025?',
    },
    excerpt: {
      fr: 'J’ai migré une application de Flutter vers React Native. Voici ce que la migration a réellement changé, coûts compris.',
      en: 'I migrated an application from Flutter to React Native. Here is what the migration actually changed, costs included.',
    },
    category: { fr: 'Mobile', en: 'Mobile' },
    date: d('2025-09-22'),
    readingTime: { fr: '6 min de lecture', en: '6 min read' },
    image: '/images/placeholders/blog-3.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'Flutter est excellent pour des applications à forte identité visuelle. React Native l’est davantage quand le reste de votre stack est déjà en TypeScript — et c’est souvent le cas.',
          en: 'Flutter is excellent for apps with a strong visual identity. React Native is better when the rest of your stack is already TypeScript — which is often the case.',
        },
      },
      { type: 'h2', text: { fr: 'Le vrai critère : le recrutement', en: 'The real criterion: hiring' } },
      {
        type: 'p',
        text: {
          fr: 'Une application Flutter impose de recruter ou de garder un développeur Flutter. Sur une équipe web JavaScript, lDomesticiser un développeur React en React Native prend quelques semaines ; l’inverse est plus rare et plus cher.',
          en: 'A Flutter app forces you to hire or keep a Flutter developer. On a JavaScript web team, turning a React developer into a React Native developer takes a few weeks; the reverse is rarer and more expensive.',
        },
      },
      { type: 'h2', text: { fr: 'Ce que j’ai perdu, ce que j’ai gagné', en: 'What I lost, what I gained' } },
      {
        type: 'list',
        items: [
          { fr: 'Perdu : les animations implicites très gratuites de Flutter.', en: 'Lost: Flutter’s very cheap implicit animations.' },
          { fr: 'Perdu : un rendu identique sur chaque plateforme sans travail.', en: 'Lost: identical rendering on every platform for free.' },
          { fr: 'Gagné : un seul langage de tests et de types sur tout le projet.', en: 'Gained: one language for types and tests across the whole project.' },
          { fr: 'Gagné : le recrutement et la continuité d’équipe.', en: 'Gained: hiring and team continuity.' },
        ],
      },
      {
        type: 'quote',
        text: {
          fr: 'La migration n’était pas un gain technique. C’était une décision d’équipe, et c’est souvent le bon critère.',
          en: 'The migration was not a technical win. It was a team decision, and that is often the right criterion.',
        },
      },
      {
        type: 'p',
        text: {
          fr: 'Si votre cible est une application de terrain avec beaucoup d’écrans et peu d’animation exotique, React Native reste un choix défendable. Sinon, ne migrez pas pour migrer : le coût d’une migration complète dépasse largement celui d’un simple polish d’animation.',
          en: 'If your target is a field app with many screens and little exotic animation, React Native remains a defensible choice. Otherwise, do not migrate for the sake of it: a full migration costs far more than polishing the animations you already have.',
        },
      },
    ],
  },
  {
    slug: 'api-rest-conseils-pratiques',
    title: { fr: 'Concevoir une API REST qui tient dans le temps', en: 'Designing a REST API that ages well' },
    excerpt: {
      fr: 'Pagination, erreurs, versions et idempotence : les quatre détails qui séparent une API agréable d’une API pénible.',
      en: 'Pagination, errors, versioning and idempotency: the four details that separate a pleasant API from an annoying one.',
    },
    category: { fr: 'API', en: 'API' },
    date: d('2025-08-14'),
    readingTime: { fr: '8 min de lecture', en: '8 min read' },
    image: '/images/placeholders/blog-4.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'Une API consommée par une seule équipe peut tolérer des imprécisions. Une API consommée par une application mobile publiée sur le magasin ne les tolère plus : chaque correction devient un cycle de publication.',
          en: 'An API consumed by a single team can tolerate imprecision. An API consumed by a published mobile app cannot: every fix becomes a release cycle.',
        },
      },
      { type: 'h2', text: { fr: '1. Pagination explicite et stable', en: '1. Explicit, stable pagination' } },
      {
        type: 'p',
        text: {
          fr: 'Utilisez un curseur opaque plutôt que des offsets. Les offsets sautent des lignes dès qu’une donnée est insérée entre deux pages — un bug que l’on ne voit qu’en production.',
          en: 'Use an opaque cursor rather than offsets. Offsets skip rows as soon as data is inserted between two pages — a bug you only see in production.',
        },
      },
      { type: 'h2', text: { fr: '2. Des erreurs structurées', en: '2. Structured errors' } },
      {
        type: 'p',
        text: {
          fr: 'Une erreur doit dire quoi, où et comment corriger. Un message en texte libre oblige le front à faire du parsing de chaîne, ce qui casse silencieusement.',
          en: 'An error should say what, where and how to fix it. A free-text message forces the front-end into string parsing, which breaks silently.',
        },
      },
      {
        type: 'h2', text: { fr: '3. Versionner le chemin, pas les charges utiles entières', en: '3. Version the path, not whole payloads' } },
      {
        type: 'p',
        text: {
          fr: 'Ajoutez un champ plutôt que de supprimer. Un client qui ignore un champ supplémentaire continue de fonctionner ; un client qui perd un champ casse immédiatement.',
          en: 'Add a field rather than remove one. A client that ignores an extra field keeps working; a client that loses a field breaks immediately.',
        },
      },
      {
        type: 'h2', text: { fr: '4. Idempotence sur les écritures', en: '4. Idempotency on writes' } },
      {
        type: 'p',
        text: {
          fr: 'Une clé d’idempotence sur les créations et les paiements évite les doublons quand l’utilisateur appuie deux fois ou que la connexion tombe. C’est quinze lignes de code qui évitent un incident',
          en: 'An idempotency key on creations and payments prevents duplicates when a user double-taps or the connection drops. It is fifteen lines of code that prevent an incident.',
        },
      },
    ],
  },
  {
    slug: 'deployer-laravel-nginx',
    title: { fr: 'Déployer une application Laravel sans surprises', en: 'Deploying a Laravel app without surprises' },
    excerpt: {
      fr: 'Le runbook que j’utilise pour chaque mise en production : cache, migrations, queue, SSL et retour arrière.',
      en: 'The runbook I use for every deployment: cache, migrations, queue, TLS and rollback.',
    },
    category: { fr: 'DevOps', en: 'DevOps' },
    date: d('2025-07-09'),
    readingTime: { fr: '10 min de lecture', en: '10 min read' },
    image: '/images/placeholders/blog-5.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'Une mise en production qui marche à la première tentative est le résultat d’une procédure, pas d’un courage. Voici la mienne.',
          en: 'A deployment that works on the first try is the result of a procedure, not of courage. Here is mine.',
        },
      },
      { type: 'h2', text: { fr: 'Avant : vérifier que le retour arrière existe', en: 'Before: make sure rollback exists' } },
      {
        type: 'p',
        text: {
          fr: 'Un snapshot de la base, la version précédente de l’application taguée et le plan de retour écrit. Si vous ne pouvez pas revenir en arrière en cinq minutes, ne déployez pas.',
          en: 'A database snapshot, the previous application version tagged, and a written rollback plan. If you cannot go back within five minutes, do not deploy.',
        },
      },
      { type: 'h2', text: { fr: 'L’ordre des opérations', en: 'Order of operations' } },
      {
        type: 'list',
        items: [
          { fr: 'Mettre le site en maintenance (ou en mode lecture seule).', en: 'Put the site in maintenance (or read-only) mode.' },
          { fr: 'Tirer la version stable et installer les dépendances verrouillées.', en: 'Pull the stable tag and install locked dependencies.' },
          { fr: 'Exécuter les migrations avec --force.', en: 'Run migrations with --force.' },
          { fr: 'Vider les caches : config, routes, vues, application.', en: 'Clear caches: config, routes, views, application.' },
          { fr: 'Relancer le superviseur pour les workers de queue.', en: 'Restart the supervisor for queue workers.' },
          { fr: 'Recharger PHP-FPM et Nginx, puis vérifier une page réelle.', en: 'Reload PHP-FPM and Nginx, then check a real page.' },
        ],
      },
      {
        type: 'quote',
        text: {
          fr: 'Un déploiement sans vérification est un souhait. Vérifiez toujours une page qui traverse toute la chaîne : requête, base, vue, assets.',
          en: 'A deployment without verification is a wish. Always check a page that crosses the whole chain: request, database, view, assets.',
        },
      },
      {
        type: 'p',
        text: {
          fr: 'Ce runbook tient dans un script. Dès la deuxième mise en production, automatisez-le : la procédure exécutée à la main finit toujours par être exécutée de travers un jour.',
          en: 'This runbook fits in a script. From the second deployment onwards, automate it: a procedure run by hand is always run slightly wrong one day.',
        },
      },
    ],
  },
  {
    slug: 'ia-dans-un-produit-metier',
    title: { fr: 'L’IA dans un produit métier : par où commencer', en: 'AI in a business product: where to start' },
    excerpt: {
      fr: 'Trois usages qui rapportent réellement, un qui ne vaut pas le coup, et comment mesurer avant de miser.',
      en: 'Three uses that genuinely pay off, one that does not, and how to measure before betting on it.',
    },
    category: { fr: 'IA', en: 'AI' },
    date: d('2025-06-02'),
    readingTime: { fr: '7 min de lecture', en: '7 min read' },
    image: '/images/placeholders/blog-6.svg',
    author: 'Mansour Touré',
    body: [
      {
        type: 'p',
        text: {
          fr: 'La question « faut-il mettre de l’IA dans mon produit ? » est mal posée. La bonne question est : quelle décision de mon utilisateur coûte le plus de temps aujourd’hui ?',
          en: 'The question “should I put AI in my product?” is badly framed. The right question is: which of my user’s decisions costs the most time today?',
        },
      },
      { type: 'h2', text: { fr: 'Les trois usages qui rapportent', en: 'The three uses that pay off' } },
      {
        type: 'list',
        items: [
          {
            fr: 'La recherche en langage naturel sur une base métier structurée.',
            en: 'Natural language search over a structured business database.',
          },
          {
            fr: 'La classification automatique de demandes (support, tickets, formulaires).',
            en: 'Automatic classification of requests (support, tickets, forms).',
          },
          {
            fr: 'L’assistance à la rédaction dans un outil métier existant.',
            en: 'Writing assistance inside an existing business tool.',
          },
        ],
      },
      { type: 'h2', text: { fr: 'L’usage qui ne vaut pas le coup', en: 'The use that is not worth it' } },
      {
        type: 'p',
        text: {
          fr: 'Le chatbot généraliste posé sur un site sans corpus propriétaire. Il ne connaît rien de votre métier, il hallucine, et il vous coûte plus cher qu’un humain. Dans MediConseil, l’IA ne répond pas : elle propose une recommandation à partir de votre dossier, et un soignant valide.',
          en: 'A general-purpose chatbot bolted onto a site without a proprietary corpus. It knows nothing about your domain, it hallucinates, and it costs more than a human. In MediConseil the AI does not answer: it proposes a recommendation from your record, and a practitioner validates it.',
        },
      },
      {
        type: 'quote',
        text: {
          fr: 'Un modèle de langage est un excellent lecteur, un médiocre décideur. Mettez-le là où il est fort.',
          en: 'A language model is an excellent reader and a poor decider. Put it where it is strong.',
        },
      },
      {
        type: 'p',
        text: {
          fr: 'Mesurez avant et après : temps de traitement par demande, taux de reprise humaine, coût par requête. Si le taux de reprise humaine dépasse 30 %, votre modèle de données est le problème, pas le modèle de langage.',
          en: 'Measure before and after: processing time per request, human override rate, cost per query. If the override rate exceeds 30%, your data model is the problem, not the language model.',
        },
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
