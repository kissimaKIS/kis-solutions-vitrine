window.KIS_PRODUCTS = [
  {
    id: "kis-pro",
    name: "KIS Pro",
    category: "commerce",
    categoryLabel: "Commerce",
    short: "Gestion commerciale en réseau local : ventes, caisse, facturation et stock.",
    summary: "Un logiciel de gestion commerciale pour les ventes, la facturation, la caisse et le suivi du stock sur un réseau local.",
    devices: ["PC", "Réseau local"],
    audience: "Commerces de gros et de détail, quincailleries et activités de vente.",
    features: [
      "Gestion des clients et des fournisseurs.",
      "Facturation, suivi des crédits, caisse et vente rapide selon l’édition.",
      "Suivi des paiements et rapports de gestion, mentionnés dans la fiche.",
      "Gestion du stock, alertes de seuil et historique des mouvements selon l’édition.",
      "Documents d’impression, bordereaux de livraison et sauvegardes automatiques ou manuelles."
    ],
    cardImage: "assets/images/kis-pro/cover.webp",
    cardAlt: "Capture du tableau de bord de KIS Pro",
    cover: { src: "assets/images/kis-pro/cover.webp", caption: "Tableau de bord de KIS Pro", alt: "Vue réelle du tableau de bord de KIS Pro" },
    gallery: [
      { src: "assets/images/kis-pro/detail-1.webp", caption: "Facturation", alt: "Capture réelle de l’écran de facturation de KIS Pro" },
      { src: "assets/images/kis-pro/detail-2.webp", caption: "Gestion de stock", alt: "Capture réelle de l’écran de gestion de stock de KIS Pro" }
    ],
    matrix: {
      title: "Fonctions indiquées par édition",
      columns: ["KIS Facturation", "KIS Stock", "KIS Business", "KIS Business Pro"],
      rows: [
        ["Clients", [1, 0, 1, 1]],
        ["Facturation clients", [1, 0, 1, 1]],
        ["Fournisseurs", [1, 0, 1, 1]],
        ["Facturation fournisseurs", [1, 0, 1, 1]],
        ["Documents et impressions liés à la facturation", [1, 0, 1, 1]],
        ["Produits et articles", [0, 1, 1, 1]],
        ["Entrées et sorties de stock", [0, 1, 1, 1]],
        ["Inventaire, valorisation et alertes de stock", [0, 1, 1, 1]],
        ["Historique des mouvements", [0, 1, 1, 1]],
        ["Import de produits depuis Excel", [0, 1, 1, 1]],
        ["Vente rapide", [0, 1, 1, 1]],
        ["Historique et statistiques des ventes", [0, 0, 1, 1]],
        ["Bordereaux", [0, 0, 1, 1]],
        ["Tableau de bord", [0, 0, 1, 1]],
        ["Caisse", [0, 0, 0, 1]],
        ["Utilisateurs et rôles", [0, 0, 1, 1]],
        ["Multipostes", [0, 0, 0, 1]],
        ["Fonctions avancées", [0, 0, 0, 1]]
      ]
    }
  },
  {
    id: "kis-kalanso",
    name: "KIS Kalanso",
    category: "education",
    categoryLabel: "Éducation",
    short: "Gestion scolaire sur PC, avec notes et pointage aussi accessibles sur Android.",
    summary: "Une solution de gestion scolaire couvrant l’administration, la pédagogie, la vie scolaire et les finances.",
    devices: ["PC", "Android", "Navigateur sur réseau local"],
    audience: "Établissements du préscolaire, de la Fondamentale 1 et 2, lycées et centres.",
    features: [
      "Inscriptions, bulletins, cartes scolaires et présence des élèves et du personnel.",
      "Administration, pédagogie, vie scolaire, finances, budgets et saisie des bulletins.",
      "Accès sur le réseau local depuis d’autres PC et tablettes via un navigateur; le document ne décrit pas un fonctionnement multiposte natif.",
      "Documents cités : fiches scolaires, certificats de transfert et de fréquentation, rapport de rentrée."
    ],
    cardImage: "assets/images/kis-kalanso/cover.webp",
    cardAlt: "Capture du tableau de bord de KIS Kalanso",
    cover: { src: "assets/images/kis-kalanso/cover.webp", caption: "Tableau de bord de KIS Kalanso", alt: "Capture réelle du tableau de bord scolaire de KIS Kalanso" },
    gallery: [
      { src: "assets/images/kis-kalanso/detail-1.webp", caption: "Fiche élève", alt: "Capture réelle d’une fiche élève dans KIS Kalanso" },
      { src: "assets/images/kis-kalanso/detail-3.webp", caption: "Saisie mobile des notes", alt: "Capture réelle de la saisie mobile des notes dans KIS Kalanso" }
    ]
  },
  {
    id: "kis-cours",
    name: "KIS Cours",
    category: "education",
    categoryLabel: "Éducation",
    short: "Leçons et exercices interactifs sur Android, utilisables hors connexion.",
    summary: "Des leçons et exercices interactifs sur Android, de la première année à la terminale.",
    devices: ["Android 6 ou ultérieur"],
    audience: "Élèves de la première année à la terminale et enseignants qui créent leurs leçons.",
    features: [
      "Leçons et exercices interactifs utilisables sans connexion Internet.",
      "Ajout possible de matières et de leçons.",
      "Le document décrit un studio permettant aux enseignants de créer leurs propres leçons.",
      "La fiche annonce trois exemples gratuits de leçons et exercices en anglais et en informatique par classe, ainsi qu’une leçon de français pour la 9e année."
    ],
    cardImage: "assets/images/kis-cours/cover.webp",
    cardAlt: "Capture d’une leçon interactive de KIS Cours",
    cover: { src: "assets/images/kis-cours/cover.webp", caption: "Leçon interactive", alt: "Capture réelle d’une leçon interactive dans KIS Cours" },
    gallery: [
      { src: "assets/images/kis-cours/detail-1.webp", caption: "Accueil des cours", alt: "Capture réelle de l’accueil de KIS Cours" },
      { src: "assets/images/kis-cours/detail-2.webp", caption: "Espace professeur", alt: "Capture réelle de l’espace professeur de KIS Cours" },
      { src: "assets/images/kis-cours/detail-3.webp", caption: "Leçons par classe", alt: "Capture réelle des leçons classées par niveau dans KIS Cours" }
    ]
  },
  {
    id: "kis-cartes-scolaires",
    name: "KIS Cartes scolaires",
    category: "education",
    categoryLabel: "Éducation",
    short: "Création et impression de cartes scolaires depuis un PC.",
    summary: "Préparez des cartes scolaires en série à partir des informations et des photos des élèves.",
    devices: ["PC"],
    audience: "Établissements scolaires qui souhaitent créer et imprimer des cartes pour leurs élèves.",
    features: [
      "Formats indiqués : carte de type bancaire et carte pliable.",
      "Ajout de photos et création de cartes en série.",
      "Import des élèves depuis un fichier Excel.",
      "QR code intégré aux cartes."
    ],
    cardImage: "assets/images/kis-cartes-scolaires/cover.webp",
    cardAlt: "Capture des cartes scolaires préparées pour l’impression",
    cover: { src: "assets/images/kis-cartes-scolaires/cover.webp", caption: "Cartes préparées pour l’impression", alt: "Capture réelle d’une planche de cartes scolaires dans KIS Cartes scolaires" },
    gallery: [
      { src: "assets/images/kis-cartes-scolaires/detail-1.webp", caption: "Tableau de bord", alt: "Capture réelle du tableau de bord de KIS Cartes scolaires" },
      { src: "assets/images/kis-cartes-scolaires/detail-2.webp", caption: "Liste des élèves", alt: "Capture réelle de la liste des élèves dans KIS Cartes scolaires" },
      { src: "assets/images/kis-cartes-scolaires/detail-3.webp", caption: "Établissements", alt: "Capture réelle de la gestion des établissements" }
    ]
  },
  {
    id: "kis-pointage",
    name: "KIS Pointage",
    category: "pointage",
    categoryLabel: "Présences",
    short: "Pointage du personnel par cartes QR physiques, lues sur Android ou par lecteur USB.",
    summary: "Suivez les présences à partir de cartes physiques imprimées, lues par un téléphone Android ou un lecteur QR USB connecté au PC.",
    devices: ["PC", "Android", "Lecteur QR USB"],
    audience: "Administrations, écoles, usines, entreprises et chantiers.",
    features: [
      "Import de la liste du personnel depuis Excel.",
      "Rapports journaliers et mensuels.",
      "Export des données vers Excel et PDF.",
      "Utilisation hors connexion après activation de la licence."
    ],
    cardImage: "assets/images/kis-pointage/cover.webp",
    cardAlt: "Capture de l’écran de suivi des présences dans KIS Pointage",
    cover: { src: "assets/images/kis-pointage/cover.webp", caption: "Suivi des présences", alt: "Capture réelle du tableau de suivi quotidien de KIS Pointage" },
    gallery: [
      { src: "assets/images/kis-pointage/detail-1.webp", caption: "Paramètres des jours fériés", alt: "Capture réelle des paramètres des jours fériés dans KIS Pointage" }
    ],
    process: [
      ["Imprimer les cartes", "Chaque personne dispose d’une carte physique portant son QR code."],
      ["Lire la carte", "Un téléphone Android ou un lecteur QR USB lit le code imprimé sur la carte."],
      ["Suivre les présences", "Les passages sont consultés sur PC, avec des rapports journaliers ou mensuels." ]
    ]
  },
  {
    id: "kis-sport",
    name: "KIS Sport",
    category: "sport",
    categoryLabel: "Sport",
    short: "Gestion d’un centre sportif sur PC et Android, avec synchronisation.",
    summary: "Un outil de gestion de centre sportif disponible sur PC et Android, avec synchronisation entre les deux.",
    devices: ["PC", "Android"],
    audience: "Centres sportifs, notamment multisports.",
    features: [
      "Planification des séances.",
      "Gestion de la location de terrains.",
      "Gestion des finances.",
      "Les versions PC et Android peuvent fonctionner indépendamment et se synchroniser."
    ],
    cardImage: "assets/images/kis-sport/cover.webp",
    cardAlt: "Capture de l’accueil de KIS Sport sur Android",
    cover: { src: "assets/images/kis-sport/cover.webp", caption: "Accueil de KIS Sport", alt: "Capture réelle de l’accueil de KIS Sport sur Android" },
    gallery: [
      { src: "assets/images/kis-sport/detail-1.webp", caption: "Factures et paiements", alt: "Capture réelle des factures et paiements dans KIS Sport" },
      { src: "assets/images/kis-sport/detail-2.webp", caption: "Location de terrains", alt: "Capture réelle de l’écran de location de terrains dans KIS Sport" },
      { src: "assets/images/kis-sport/detail-3.webp", caption: "Abonnements", alt: "Capture réelle des abonnements dans KIS Sport" }
    ]
  },
  {
    id: "kis-elevage",
    name: "KIS Élevage",
    category: "elevage",
    categoryLabel: "Élevage",
    short: "Application Android pour l’élevage de volailles, de l’incubation aux ventes.",
    summary: "Une application Android consacrée à l’élevage de volailles, avec un suivi de la production et des finances.",
    devices: ["Android"],
    audience: "Éleveurs de volailles.",
    features: [
      "Suivi de l’incubation et des activités de couveuse.",
      "La fiche mentionne les productions de ponte et de chair.",
      "Gestion des clients de la couveuse, citée dans la fiche.",
      "Suivi des ventes, des finances et des statistiques.",
      "Fonctionnement hors connexion et documents PDF cités dans la fiche."
    ],
    cardImage: "assets/images/kis-elevage/cover.webp",
    cardAlt: "Capture de l’accueil de KIS Élevage sur Android",
    cover: { src: "assets/images/kis-elevage/cover.webp", caption: "Vue d’ensemble", alt: "Capture réelle de l’accueil de KIS Élevage sur Android" },
    gallery: [
      { src: "assets/images/kis-elevage/detail-1.webp", caption: "Espèces et incubation", alt: "Capture réelle des espèces dans KIS Élevage" },
      { src: "assets/images/kis-elevage/detail-2.webp", caption: "Suivi de production", alt: "Capture réelle du suivi de production dans KIS Élevage" },
      { src: "assets/images/kis-elevage/detail-3.webp", caption: "Suivi financier", alt: "Capture réelle de l’écran financier dans KIS Élevage" }
    ]
  },
  {
    id: "kis-bakanso",
    name: "KIS Bakanso",
    category: "elevage",
    categoryLabel: "Élevage",
    short: "Suivi d’un élevage de bétail sur Android.",
    summary: "Une application Android de suivi d’élevage pour ovins, bovins, caprins et lapins.",
    devices: ["Android"],
    audience: "Éleveurs de bétail et personnel de santé animale.",
    features: [
      "Espèces citées : ovins, bovins, caprins et lapins.",
      "La fiche mentionne le suivi du troupeau, de la santé et de la reproduction.",
      "Suivi des ventes et des dépenses.",
      "Fonctionnement hors connexion après activation de la licence."
    ],
    cardImage: "assets/images/kis-bakanso/cover.webp",
    cardAlt: "Capture de la sélection des espèces dans KIS Bakanso",
    cover: { src: "assets/images/kis-bakanso/cover.webp", caption: "Espèces et troupeaux", alt: "Capture réelle des espèces dans KIS Bakanso sur Android" },
    gallery: [
      { src: "assets/images/kis-bakanso/detail-1.webp", caption: "Liste des animaux", alt: "Capture réelle de la liste des animaux dans KIS Bakanso" },
      { src: "assets/images/kis-bakanso/detail-2.webp", caption: "Activation de la licence", alt: "Capture réelle de l’écran d’activation de licence de KIS Bakanso" }
    ]
  },
  {
    id: "kis-planner",
    name: "KIS Planner",
    category: "services",
    categoryLabel: "Services",
    short: "Planification et suivi d’interventions pour les prestataires de services.",
    summary: "Une application Android pour organiser les interventions et suivre leur avancement.",
    devices: ["Android"],
    audience: "Prestataires de services.",
    features: [
      "Gestion des clients, rendez-vous et affectations.",
      "Suivi des étapes d’intervention.",
      "La fiche mentionne aussi les devis, la facturation, les notifications et les rapports.",
      "WhatsApp est cité dans le document; la modalité d’utilisation reste à préciser."
    ],
    cardImage: "assets/images/kis-planner/cover.webp",
    cardAlt: "Capture de l’accueil de KIS Planner sur Android",
    cover: { src: "assets/images/kis-planner/cover.webp", caption: "Vue d’ensemble", alt: "Capture réelle de l’accueil de KIS Planner sur Android" },
    gallery: [
      { src: "assets/images/kis-planner/detail-1.webp", caption: "Rendez-vous", alt: "Capture réelle des rendez-vous dans KIS Planner" },
      { src: "assets/images/kis-planner/detail-2.webp", caption: "Devis et factures", alt: "Capture réelle des devis et factures dans KIS Planner" },
      { src: "assets/images/kis-planner/detail-3.webp", caption: "Livraisons et interventions", alt: "Capture réelle des livraisons et interventions dans KIS Planner" }
    ]
  }
];
