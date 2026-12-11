// Prestations détaillées des pages Entreprises — reprise du contenu de l'ancien site (WordPress), réécrit et
// rattaché au pôle de service correspondant. Chaque prestation a sa page /entreprises/<service>/<offre>/ (FR/EN)
// et reprend une ancienne URL (`legacy`, redirigée en 301 — cf. master-url-migration-file.csv).

export interface OfferContent {
  service: string; // slug du pôle parent (SERVICES)
  slug: string;
  legacy: string[]; // anciennes URL couvertes
  legacyEn?: string[]; // anciennes URL EN (/language/en/…) → miroir /en de la prestation
  title: string;
  intro: string;
  body: string; // paragraphes séparés par une ligne vide
  bullets: string[];
  titleEn: string;
  introEn: string;
  bodyEn: string;
  bulletsEn: string[];
}

export const OFFERS: OfferContent[] = [
  // ───────────── Externalisation RH & Paie ─────────────
  {
    service: "externalisation-rh-paie",
    slug: "gestion-paie-declarations",
    legacy: ["/gestion-paie-et-des-declarations/"],
    title: "Gestion de la paie et des déclarations",
    intro: "Externalisez votre paie : bulletins, déclarations fiscales et sociales, écritures comptables — dans les délais et en conformité.",
    body: "**De nos jours, nombreuses sont les sociétés qui externalisent leur paie pour désengorger le fonctionnement de leur service des ressources humaines.**\n\n**Nous nous chargerons de l'élaboration de vos paies et vous conseillerons également en matière sociale.**\n\nNotre prestation consistera à établir :\n• Les bulletins de salaire\n• Les déclarations fiscales\n• Les déclarations aux organismes sociaux\n• Fournir les écritures comptables relatives à la paye sous forme de fichier à intégrer dans votre système comptable\n\nL'externalisation de la paie avec MAXIMERIT vous permet d'assurer pour votre structure :\n• Le respect du calendrier de paie\n• L'établissement des déclarations dans les délais requis\n• Le respect de la législation (y compris en cas de modification)\n• De la fiabilité, la sécurité et la confidentialité de la paie",
    bullets: [
      "Bulletins de salaire",
      "Déclarations fiscales",
      "Déclarations aux organismes sociaux",
      "Écritures comptables de paie, prêtes à intégrer dans votre système",
      "Conseil en droit social",
    ],
    titleEn: "Payroll and statutory filings",
    introEn: "Outsource your payroll: payslips, tax and social-security filings, accounting entries — on time and compliant.",
    bodyEn: "**Nowadays, many companies outsource their payroll in order to relieve the burden on their human resources department.**\n\n**We will take care of the preparation of your payroll and will also advise you on social matters.**\n\nOur service will consist of drawing up:\n• Pay slips\n• Tax returns\n• Declarations to social organisations\n• Providing the accounting entries relating to the payroll in the form of a file to be integrated into your accounting system\n\nOutsourcing your payroll with MAXIMERIT allows you to ensure for your structure:\n• Respect of the payroll calendar\n• Filing of declarations within the required deadlines\n• Compliance with legislation (including in the event of changes)\n• Reliability, security and confidentiality of the payroll",
    bulletsEn: [
      "Payslips",
      "Tax filings",
      "Social-security filings",
      "Payroll accounting entries, ready to import into your system",
      "Employment-law advice",
    ],
  },
  {
    service: "externalisation-rh-paie",
    slug: "suivi-rh",
    legacy: ["/suivi-rh/"],
    title: "Suivi RH et développement des compétences",
    intro: "Un package RH piloté par des praticiens expérimentés pour développer les compétences, maintenir la motivation et soutenir votre croissance.",
    body: "Notre objectif est :\n• de développer le niveau de compétences de vos collaborateurs\n• de maintenir la motivation au sein de votre entreprise\n• de soutenir le développement et la croissance de votre entreprise\n\nMaximerit vous accompagnera pour faire comprendre à vos employés et management les objectifs des bilans de compétences et tableaux de bord sociaux :\n• Comment choisir les indicateurs pertinents ? Les indicateurs du climat social, les indicateurs de la formation et du développement des compétences\n• Comment mettre en place un bilan de compétences utile et utilisable : concept, architecture, outils d'appui des tableaux de bord\n\nMaximerit vous propose, sous la direction de praticiens chevronnés ayant plus de 15 années d'expérience avérée dans le métier, un package RH. Des actions concrètes qui vont être le support de l'excellence :\n• Définir tous vos postes de travail et établir un profil de poste pour chacun d'eux\n• Répertorier les emplois et établir un référentiel métier & compétences\n• Développer le niveau de compétences des collaborateurs par la formation\n• Soutenir la motivation des salariés\n• Recruter de nouvelles compétences pour nos clients\n• Développer la croissance de l'entreprise grâce à la gestion des carrières et au conseil",
    bullets: [
      "Définition des postes et profils de poste",
      "Référentiel métiers & compétences",
      "Bilans de compétences et tableaux de bord sociaux",
      "Plans de formation pour faire progresser les équipes",
      "Gestion des carrières et actions de motivation",
    ],
    titleEn: "HR follow-up and skills development",
    introEn: "An HR package run by seasoned practitioners to grow skills, sustain motivation and support your growth.",
    bodyEn: "Our objective is to:\n• develop the skills of your employees\n• maintain motivation within your company\n• support the development and growth of your company\n\nMaximerit will help you make your employees and management understand the objectives of competency assessments and social scorecards:\n• How to choose the right indicators? Social climate indicators, training and skills-development indicators\n• How to set up a useful and usable skills assessment: concept, architecture, tools to support the dashboards\n\nMaximerit offers you an HR package, under the guidance of seasoned practitioners with more than 15 years of proven experience in the field. Concrete actions that will support excellence:\n• Define all your jobs and establish a job profile for each of them\n• List the jobs and establish a job and skills reference system\n• Develop employees' skills through training\n• Support employee motivation\n• Recruit new skills for our clients\n• Develop the company's growth through career management and consulting",
    bulletsEn: [
      "Job definitions and role profiles",
      "Job & skills framework",
      "Skills assessments and HR dashboards",
      "Training plans to develop your teams",
      "Career management and motivation initiatives",
    ],
  },
  {
    service: "externalisation-rh-paie",
    slug: "conseil-rh",
    legacy: ["/conseils/conseils-en-rh/"],
    title: "Conseil en ressources humaines",
    intro: "Audit RH, classification des emplois, GPEC, climat social : des missions de conseil conçues selon vos besoins réels.",
    body: "Rassemblant un large panel de compétences spécialisées, MAXIMERIT a fait le choix de l'excellence et du résultat en tant qu'acteur de vos évolutions.\n\nNous mobilisons pour vous l'ensemble de nos ressources pour vous permettre de rencontrer le plus grand succès et faire de votre structure « the best place to be » en développant une culture d'entreprise qui tient compte des réalités socio-culturelles.\n\nMAXIMERIT propose son savoir-faire dans les domaines du conseil en ressources humaines :\n• Audit des ressources humaines\n• Fiches de postes et classifications des emplois\n• Analyse et suivi de la gestion des carrières\n• Outils de motivation du personnel\n• Définition d'une politique de recrutement\n• Enquêtes sur le climat social / plan d'actions\n• Gestion prévisionnelle des emplois et des compétences\n\nDes missions de conseil qui procurent une valeur ajoutée et sont conçues selon les besoins réels du client.",
    bullets: [
      "Audit des ressources humaines",
      "Fiches de poste et classification des emplois",
      "Analyse et suivi de la gestion des carrières",
      "Outils de motivation du personnel",
      "Définition d'une politique de recrutement",
      "Enquêtes de climat social et plans d'action",
      "Gestion prévisionnelle des emplois et des compétences (GPEC)",
    ],
    titleEn: "HR consulting",
    introEn: "HR audit, job classification, workforce planning, workplace climate: consulting assignments designed around your real needs.",
    bodyEn: "Bringing together a broad range of specialist skills, MAXIMERIT has chosen excellence and results as a partner in your development.\n\nWe mobilise all our resources to help you succeed and make your organisation « the best place to be », by building a company culture that takes socio-cultural realities into account.\n\nMAXIMERIT offers its know-how in human-resources consulting:\n• Human-resources audit\n• Job descriptions and job classifications\n• Career-management analysis and follow-up\n• Staff motivation tools\n• Definition of a recruitment policy\n• Social-climate surveys / action plans\n• Forward-looking management of jobs and skills\n\nConsulting assignments that add value and are designed around the client's real needs.",
    bulletsEn: [
      "HR audit",
      "Job descriptions and job classification",
      "Career management analysis and follow-up",
      "Staff motivation tools",
      "Recruitment policy design",
      "Workplace climate surveys and action plans",
      "Strategic workforce and skills planning",
    ],
  },
  {
    service: "externalisation-rh-paie",
    slug: "accueil-integration",
    legacy: ["/accueil-et-integration/"],
    title: "Accueil, intégration et relocation",
    intro: "Une intégration réussie pour vos collaborateurs expatriés : logistique de relocation, formalités administratives, services partenaires.",
    body: "**Relocation**\n\nMaximerit offre la parfaite solution d'intégration pour les expatriés : elle vous assiste dans tous les aspects logistiques de la relocation, incluant les formalités administratives, et contacte pour vous les services partenaires.\n• Service personnalisé selon vos propres besoins\n• Service de qualité à votre portée\n\nNotre objectif est de rendre nos clients satisfaits et protégés en tenant compte des attentes et obligations légales.",
    bullets: [
      "Logistique de relocation",
      "Formalités administratives",
      "Mise en relation avec des services partenaires",
      "Accompagnement personnalisé à l'arrivée",
    ],
    titleEn: "Onboarding and relocation",
    introEn: "Successful onboarding for your expatriate staff: relocation logistics, administrative formalities, partner services.",
    bodyEn: "**Relocation**\n\nMaximerit offers the perfect integration solution for expatriates: it assists you with every logistical aspect of relocation, including administrative formalities, and contacts partner services on your behalf.\n• Personalised service according to your own needs\n• Quality service within your reach\n\nOur goal is to leave our clients satisfied and protected, taking into account expectations and legal obligations.",
    bulletsEn: [
      "Relocation logistics",
      "Administrative formalities",
      "Introductions to partner services",
      "Personalised arrival support",
    ],
  },

  // ───────────── QHSE & ESG ─────────────
  {
    service: "qhse-esg",
    slug: "conseil-audit-qhse",
    legacy: ["/conseil-en-qhse/", "/audit-qhse/"],
    title: "Conseil, audit et certification QHSE",
    intro: "Audit QHSE, mise en conformité et accompagnement à la certification ISO 9001, 14001, 22000 et 45001.",
    body: "Dans un souci de préserver la santé et la sécurité au travail, et face à l'obligation de respecter les exigences QHSE, nous nous engageons, avec nos experts, à vous accompagner dans le management de ces thématiques dans leur globalité.\n\nNotre mission a pour vocation d'aider toute organisation à appréhender les exigences réglementaires et normatives, à suivre les évolutions du monde du travail, à satisfaire les contraintes des marchés, notamment le respect des critères ESG (Environnement, Société et Gouvernance), à réduire les risques administratifs et juridiques, et plus largement à développer une gestion pérenne de l'entreprise.\n\nCette démarche vous aidera à réussir les différents contrôles organisés de manière inopinée par les organisations étatiques.\n\nConfiez-nous vos missions d'accompagnement à la certification :\n• ISO 9001 / 14001 / 22000\n• OHSAS 18001\n\nVotre partenaire Maximerit vous fera profiter de ses compétences en conseil pour vous orienter dans la mise en place de votre système de management QHSE. Expertise et professionnalisme seront au rendez-vous pour le succès de ces missions.",
    bullets: [
      "Audit QHSE et diagnostic de conformité",
      "Accompagnement à la certification ISO 9001, ISO 14001, ISO 22000",
      "ISO 45001 (anciennement OHSAS 18001)",
      "Mise en place du système de management QHSE",
      "Préparation aux contrôles réglementaires",
    ],
    titleEn: "QHSE consulting, audit and certification",
    introEn: "QHSE audits, compliance and support towards ISO 9001, 14001, 22000 and 45001 certification.",
    bodyEn: "To protect health and safety at work, and given the obligation to meet QHSE requirements, we commit, together with our experts, to supporting you in managing these topics as a whole.\n\nOur mission is to help any organisation understand regulatory and standards-based requirements, keep up with changes in the world of work, meet market expectations — notably compliance with ESG criteria (Environment, Social and Governance) — reduce administrative and legal risks and, more broadly, build sustainable management of the company.\n\nThis approach will help you pass the various inspections carried out unannounced by state bodies.\n\nEntrust us with your certification support assignments:\n• ISO 9001 / 14001 / 22000\n• OHSAS 18001\n\nYour partner Maximerit will put its consulting skills to work to guide you in setting up your QHSE management system. Expertise and professionalism will be at the heart of these assignments.",
    bulletsEn: [
      "QHSE audit and compliance review",
      "Support towards ISO 9001, ISO 14001, ISO 22000 certification",
      "ISO 45001 (formerly OHSAS 18001)",
      "Setting up the QHSE management system",
      "Readiness for regulatory inspections",
    ],
  },
  {
    service: "qhse-esg",
    slug: "politique-qhse",
    legacy: ["/mise-en-place-dune-politique-qhse/"],
    title: "Mise en place d'une politique QHSE",
    intro: "Sensibilisation aux normes, définition de votre politique Qualité, Hygiène, Sécurité, Environnement et comité d'hygiène-sécurité.",
    body: "Notre accompagnement pour la mise en place d'une politique QHSE :\n• Connaître ou se familiariser avec les normes à travers des campagnes d'information et de sensibilisation\n• Un accompagnement dans la mise en place d'une politique Qualité, Hygiène, Sécurité et Environnement\n• La mise en place d'un comité d'hygiène-sécurité : renforcement des capacités\n• Audit QHSE",
    bullets: [
      "Campagnes d'information et de sensibilisation aux normes",
      "Définition et déploiement de la politique QHSE",
      "Mise en place du comité d'hygiène-sécurité",
      "Renforcement des capacités",
      "Audits QHSE de suivi",
    ],
    titleEn: "Setting up a QHSE policy",
    introEn: "Standards awareness, defining your Quality, Health, Safety and Environment policy, and a health & safety committee.",
    bodyEn: "Our support in setting up a QHSE policy:\n• Knowing or becoming familiar with the standards through information and awareness campaigns\n• Support in setting up a Quality, Health, Safety and Environment policy\n• Setting up a health and safety committee: capacity building\n• QHSE audit",
    bulletsEn: [
      "Standards information and awareness campaigns",
      "Defining and rolling out the QHSE policy",
      "Setting up the health & safety committee",
      "Capacity building",
      "Follow-up QHSE audits",
    ],
  },
  {
    service: "qhse-esg",
    slug: "equipe-qhse",
    legacy: ["/mise-a-disposition-equipe-qhse/"],
    title: "Mise à disposition d'une équipe QHSE",
    intro: "Du Responsable QHSE au médecin du travail : du personnel qualifié et expérimenté, mobilisé sur vos sites.",
    body: "Pour une meilleure maîtrise de nos actions, MAXIMERIT vous propose une mise à disposition de personnel qualifié ayant des compétences avérées dans l'activité QHSE :\n• Responsable QHSE\n• Superviseur\n• Agent\n• Médecin du travail\n• Infirmier d'État",
    bullets: [
      "Responsable QHSE",
      "Superviseur HSE",
      "Agent HSE",
      "Médecin du travail",
      "Infirmier d'État",
    ],
    titleEn: "QHSE team secondment",
    introEn: "From QHSE Manager to occupational physician: qualified, experienced staff deployed on your sites.",
    bodyEn: "For better control of our actions, MAXIMERIT offers the provision of qualified personnel with proven skills in QHSE activity:\n• QHSE Manager\n• Supervisor\n• Agent\n• Occupational physician\n• State nurse",
    bulletsEn: [
      "QHSE Manager",
      "HSE Supervisor",
      "HSE Officer",
      "Occupational physician",
      "State-registered nurse",
    ],
  },
  {
    service: "qhse-esg",
    slug: "etude-impact-environnemental-social",
    legacy: ["/etude-dimpact-environnemental-et-social/"],
    title: "Étude d'impact environnemental et social",
    intro: "Une obligation légale pour vos projets de construction et d'installation : rapport complet et plan de gestion environnementale et sociale.",
    body: "L'étude d'impact environnemental et social est une obligation légale, intégrée dans vos différents projets de travaux de construction, d'installation…\n\nNos experts se chargeront de cette mission : vous recevrez un rapport contenant, entre autres, le plan de gestion environnemental qui permet de mettre en œuvre les mesures d'atténuation et d'accompagnement des impacts relevés.",
    bullets: [
      "Analyse de l'état initial et des impacts",
      "Consultation des parties prenantes",
      "Rapport d'étude d'impact",
      "Plan de gestion environnementale et sociale (PGES)",
      "Mesures d'atténuation et d'accompagnement",
    ],
    titleEn: "Environmental and social impact assessment",
    introEn: "A legal requirement for construction and installation projects: a full report and an environmental and social management plan.",
    bodyEn: "The environmental and social impact assessment is a legal requirement, built into your construction and installation projects.\n\nOur experts will carry out this assignment: you will receive a report containing, among other things, the environmental management plan used to implement the mitigation and support measures for the impacts identified.",
    bulletsEn: [
      "Baseline and impact analysis",
      "Stakeholder consultation",
      "Impact assessment report",
      "Environmental and social management plan (ESMP)",
      "Mitigation and support measures",
    ],
  },
  {
    service: "qhse-esg",
    slug: "strategie-esg",
    legacy: ["/esg/"],
    title: "Stratégie et reporting ESG",
    intro: "Définir et déployer votre stratégie Environnement, Social et Gouvernance, avec un reporting fiable et une communication maîtrisée.",
    body: "Une stratégie ESG (Environnement, Social et Gouvernance) est un engagement clé pour assurer la pérennité et la responsabilité des actions d'une entreprise. Sa mise en œuvre adéquate, combinée à un reporting fiable et à une bonne communication des résultats, permet une réduction considérable des risques et un développement inclusif et durable.\n\nPour définir votre stratégie ESG et/ou sa mise en œuvre, Maximerit peut vous assister à :\n• identifier les parties prenantes\n• choisir les outils pour collecter les informations\n• produire les rapports pertinents\n• analyser les données pour s'assurer de l'atteinte des objectifs\n\nNous définirons avec vous les canaux de communication adéquats pour que les parties prenantes internes comme externes aient la bonne information.\n\nLa collaboration de nos experts sera aussi effective sur le terrain, avec l'accompagnement des parties prenantes externes en leur donnant les outils et capacités leur permettant d'assumer pleinement et de manière autonome leur responsabilité sociétale et citoyenne, pour contribuer activement au développement de leurs localités.",
    bullets: [
      "Identification des parties prenantes",
      "Choix des outils de collecte des données",
      "Production des rapports ESG",
      "Analyse des données et suivi des objectifs",
      "Communication et accompagnement des communautés",
    ],
    titleEn: "ESG strategy and reporting",
    introEn: "Define and roll out your Environmental, Social and Governance strategy, with reliable reporting and well-managed communication.",
    bodyEn: "An ESG (Environmental, Social and Governance) strategy is a key commitment to ensure the sustainability and accountability of a company's actions. Properly implemented, combined with reliable reporting and good communication of results, it considerably reduces risk and supports inclusive, sustainable development.\n\nTo define your ESG strategy and/or its implementation, Maximerit can help you to:\n• identify stakeholders\n• choose the tools for collecting information\n• produce relevant reports\n• analyse the data to make sure objectives are met\n\nWe will define with you the right communication channels so that internal and external stakeholders have the right information.\n\nOur experts will also work in the field, supporting external stakeholders by giving them the tools and capacity to fully and independently assume their social and civic responsibility, and to contribute actively to the development of their communities.",
    bulletsEn: [
      "Stakeholder identification",
      "Choosing data-collection tools",
      "Producing ESG reports",
      "Data analysis and target tracking",
      "Communication and community support",
    ],
  },
  // ───────────── Informatique & sécurité des sites (pôle annexe) ─────────────
  {
    service: "informatique-securite",
    slug: "maintenance-informatique-reseaux",
    legacy: ["/maintenance-des-systemes-informatiques-et-reseaux/"],
    legacyEn: ["/language/en/maintenance-of-computer-systems-and-networks/", "/language/en/it-support/"],
    title: "Maintenance des systèmes informatiques et réseaux",
    intro: "Serveurs, postes de travail, réseau : nous maintenons votre parc informatique pour anticiper les risques et garantir la disponibilité de vos équipes.",
    body: "Nous accompagnons les entreprises dans la maintenance et la gestion de leur parc informatique. Notre implication et notre expertise nous donnent une compréhension fine des enjeux métiers de nos clients : une panne de serveur ou de réseau, c'est une activité à l'arrêt.\n\nPour vous garantir une qualité de service et une disponibilité optimales, notre offre de maintenance vous décharge entièrement des contraintes liées à la gestion de votre parc. Vous vous concentrez sur votre activité, en toute sérénité.",
    bullets: [
      "Maintenance des serveurs informatiques",
      "Maintenance des postes de travail",
      "Gestion du parc informatique",
      "Maintenance des réseaux",
    ],
    titleEn: "IT systems and network maintenance",
    introEn: "Servers, workstations, network: we maintain your IT equipment to anticipate risks and keep your teams up and running.",
    bodyEn: "We support companies in maintaining and managing their IT equipment. Our commitment and expertise give us a clear understanding of our clients' business stakes: a server or network outage means operations grind to a halt.\n\nTo guarantee optimal service quality and availability, our maintenance offer takes the burden of managing your IT estate entirely off your hands. You focus on your business, with peace of mind.",
    bulletsEn: [
      "Server maintenance",
      "Workstation maintenance",
      "IT asset management",
      "Network maintenance",
    ],
  },
  {
    service: "informatique-securite",
    slug: "installation-videosurveillance",
    legacy: ["/installation-video-surveillance/"],
    legacyEn: ["/language/en/video-surveillance-installation/"],
    title: "Installation de vidéosurveillance",
    intro: "Sécurisez vos biens et vos équipes, dissuadez les intrusions et gardez un œil sur vos locaux, points de vente et entrepôts.",
    body: "La vidéosurveillance est un outil particulièrement efficace pour protéger les biens et les personnes. Qu'il s'agisse de dissuader, de sécuriser un site ou simplement de visualiser vos locaux à distance, nous concevons et installons le dispositif adapté.\n\nCaméras intérieures ou extérieures, dôme, IP ou sans fil : chaque point de votre site est étudié pour une protection optimale, avec des équipements de dernière génération.",
    bullets: [
      "Caméras intérieures et extérieures",
      "Caméras dôme, IP et sans fil",
      "Visualisation de vos sites, y compris à distance",
      "Bureaux, points de vente, entrepôts et domiciles",
    ],
    titleEn: "Video surveillance installation",
    introEn: "Protect your assets and your people, deter intrusions and keep an eye on your offices, retail outlets and warehouses.",
    bodyEn: "Video surveillance is a highly effective way to protect property and people. Whether the goal is deterrence, securing a site or simply viewing your premises remotely, we design and install the right setup.\n\nIndoor or outdoor, dome, IP or wireless cameras: every point of your site is assessed for optimal protection, using latest-generation equipment.",
    bulletsEn: [
      "Indoor and outdoor cameras",
      "Dome, IP and wireless cameras",
      "Viewing of your sites, including remotely",
      "Offices, retail outlets, warehouses and homes",
    ],
  },
];

export const offersOf = (service: string) => OFFERS.filter((o) => o.service === service);
export const getOffer = (service: string, slug: string) => OFFERS.find((o) => o.service === service && o.slug === slug) ?? null;
export const offerPath = (o: OfferContent) => `/entreprises/${o.service}/${o.slug}/`;

/** Contenu approfondi des pages de pôle (repris de l'ancien site), affiché sous l'en-tête du service. */
export interface ServiceDetail {
  title: string;
  body: string;
  items?: string[];
}
export const SERVICE_DETAILS: Record<string, { fr: ServiceDetail[]; en: ServiceDetail[] }> = {
  recrutement: {
    fr: [
      {
        title: "Notre méthode",
        body: "**Le recrutement est une démarche décisive dans la gestion des ressources humaines. Recruter, c'est avant tout évaluer : il faut utiliser les bons outils, dans le bon timing, et choisir les bons indicateurs.**\n\nMaximerit propose une corrélation de plusieurs visions, mais aussi la collecte de différentes informations qui nous permettra de recruter le bon talent, celui qui grandira et contribuera à la performance de votre organisation.\n\nLa méthodologie de recrutement adoptée par Maximerit repose sur une approche pragmatique, partagée avec le client tout au long du processus. Notre objectif peut se résumer comme étant le processus visant à mettre « l'individu qu'il faut à la place qu'il faut » dans une organisation.\n\nNous disposons d'une base de données CV bien fournie et régulièrement mise à jour, pouvant nous permettre de répondre aux besoins exprimés. Au besoin, une annonce pourra être publiée dans les journaux.\n\nUn bon recrutement est un investissement, car c'est une source d'enrichissement et de dynamisme.",
      },
    ],
    en: [
      {
        title: "Our method",
        body: "**Recruitment is a decisive step in human-resources management. Recruiting is first and foremost about evaluation: using the right tools, at the right time, and choosing the right indicators.**\n\nMaximerit brings together several perspectives and gathers different pieces of information that allow us to recruit the right talent — the one who will grow and contribute to the performance of your organisation.\n\nMaximerit's recruitment methodology is based on a pragmatic approach, shared with the client throughout the process. Our objective can be summarised as getting « the right person in the right place » in an organisation.\n\nWe have a well-stocked, regularly updated CV database that lets us meet the needs expressed. If necessary, an advertisement can be placed in the press.\n\nGood recruitment is an investment: it is a source of enrichment and dynamism.",
      },
    ],
  },
  interim: {
    fr: [
      {
        title: "Notre offre de mise à disposition",
        body: "La gestion du personnel intérimaire chez MAXIMERIT est née de la volonté d'apporter à nos clients des solutions aux problématiques de ressources humaines dans leurs structures :\n• Vous devez faire remplacer un employé en toute urgence !\n• Trouver une personne compétente pour un remplacement pendant les arrêts maladie, congés, etc.\n• Vous avez besoin de plus de personnel pendant une certaine période ou pendant une durée indéterminée !\n\nMAXIMERIT vous propose la prestation de mise à disposition pour renforcer vos équipes et répondre à la variabilité des cycles économiques, tout en vous concentrant davantage sur votre mission première.\n\nNotre prestation et engagement consisteront à :\n• Considérer les informations reçues de nos clients comme strictement confidentielles\n• Prendre entièrement en charge la gestion des salaires, dans le respect de la réglementation du travail temporaire en matière de déclarations, cotisations et impôts (salaire, couverture médicale, cotisation caisse de sécurité sociale, cotisation retraite)\n• Assurer les formations requises et définir et valider les coûts d'un commun accord avec le client\n\nEn phase avec votre structure, nous nous investirons à apporter et utiliser les outils nécessaires pour accroître vos performances, en participant au développement de vos ressources humaines grâce au support de nos consultants.\n\nÀ cet effet, nous proposons dans notre partenariat d'intérim des formations pour assurer le professionnalisme des collaborateurs dans leurs comportements et attitudes au travail :\n• Favoriser la mise en place d'un système d'évaluation et de motivation pour les agents\n\nMAXIMERIT va œuvrer dans le sens de la bonne maîtrise des performances de vos ressources humaines et de leur développement, et accordera une attention particulière aux notes attribuées à nos agents dans le cadre de vos évaluations.\n\nDe plus, MAXIMERIT se propose de faciliter l'intégration d'agents méritants dans votre structure, au cas où vous manifesteriez ce besoin.",
      },
      {
        title: "Nos secteurs d'intervention",
        body: "MAXIMERIT structure ses interventions en tenant compte des spécificités de chaque secteur.",
        items: ["Industrie", "Tertiaire", "Administration", "Organismes"],
      },
    ],
    en: [
      {
        title: "Our secondment offer",
        body: "The management of temporary staff at MAXIMERIT was born from the desire to give our clients solutions to the human-resources challenges in their organisations:\n• You need to replace an employee urgently!\n• Find a competent person to cover sick leave, holidays, etc.\n• You need more staff for a certain period or for an indefinite period!\n\nMAXIMERIT offers a secondment service to reinforce your teams and respond to the variability of economic cycles, while you concentrate more on your core mission.\n\nOur service and commitment will consist of:\n• Treating the information received from our clients as strictly confidential\n• Taking full responsibility for salary management, in accordance with temporary-work regulations on declarations, contributions and taxes (salary, medical cover, social-security contributions, pension contributions)\n• Providing the required training and defining and validating the costs by mutual agreement with the client\n\nIn line with your organisation, we will invest in providing and using the tools needed to increase your performance, by contributing to the development of your human resources through the support of our consultants.\n\nTo this end, our temporary-staffing partnership includes training to ensure employees' professionalism in their behaviour and attitudes at work:\n• Promoting the implementation of an evaluation and motivation system for agents\n\nMAXIMERIT will work to ensure that the performance of your human resources and their development are well controlled, and will pay particular attention to the marks given to our agents in your evaluations.\n\nIn addition, MAXIMERIT offers to facilitate the integration of deserving agents into your organisation, should you express this need.",
      },
      {
        title: "Our areas of intervention",
        body: "MAXIMERIT structures its interventions by taking into account the specificities of each sector.",
        items: ["Industry", "Services", "Administration", "Organisations"],
      },
    ],
  },
  "externalisation-rh-paie": {
    fr: [
      {
        title: "Gestion des ressources humaines",
        body: "Nos prestations en gestion des ressources humaines :\n• Recrutement : accompagnement dans la formalisation du profil recherché, optimisation du processus de recherche de candidats, réalisation d'une sélection pertinente (vérification d'expérience et diplômes, connaissances techniques et synthèse)\n• Mise à disposition / intérim\n• Service d'externalisation de la paie pouvant vous garantir sérénité et confidentialité\n• Développement du personnel : fixation d'objectifs et système d'évaluation annuelle, diagnostic des postes et identification des compétences liées au poste, évaluation des employés pour identifier les talents et les formations nécessaires\n• Rédaction d'un code de conduite adapté aux besoins de l'entreprise\n• Formation\n• Système de rémunération\n• Faciliter l'installation des expatriés en tenant compte des attentes et des obligations légales (service immigration, assistance fiscale…)",
      },
    ],
    en: [
      {
        title: "Human resources management",
        body: "Our human-resources management services:\n• Recruitment: support in formalising the profile sought, optimisation of the candidate search process, a relevant selection (verification of experience and diplomas, technical knowledge and summary)\n• Secondment / temporary staffing\n• Payroll outsourcing service that can guarantee you peace of mind and confidentiality\n• Staff development: target setting and annual evaluation system, diagnosis of positions and identification of the skills linked to each role, employee evaluation to identify talent and the training needed\n• Drafting a code of conduct adapted to the company's needs\n• Training\n• Remuneration system\n• Facilitating the settling-in of expatriates, taking into account expectations and legal obligations (immigration service, tax assistance…)",
      },
    ],
  },
  "finance-performance": {
    fr: [
      {
        title: "Conseil en finance",
        body: "Notre volonté est d'accompagner les entreprises dans leur développement et d'apporter à leurs décideurs les solutions les plus adaptées à leurs besoins.\n\nMaximerit dispose d'un réseau d'experts en finance au service des entreprises, afin de les aider à créer de la valeur grâce à une expertise de haut niveau.\n\nGrâce à des ressources humaines qualifiées, dotées d'expériences probantes à des fonctions de direction en Europe, aux États-Unis et en Afrique, nous avons pu développer des pôles de compétences et d'expertise en finance, fiscalité, audit, cost management et contrôle de gestion. Cette pluridisciplinarité nous permet de fédérer un réseau d'experts autour d'une démarche proactive afin de valoriser vos actions.\n\nMaximerit propose à votre structure, d'une part, un ensemble de prestations de qualité en vous accompagnant dans vos obligations déclaratives et, d'autre part, des conseils et solutions optimales aux problématiques d'ordre financier et fiscal.\n\nLes consultants finance de Maximerit ont une expérience métier riche à travers les différents domaines de la finance, dans différents secteurs et dans des contextes socio-économiques, fiscaux et juridiques différents.",
      },
      {
        title: "Finance – Gestion",
        body: "",
        items: ["Mise en place de modèle financier pour l'industrie (restructuration / expansion)", "Mise en place et assistance à la gestion des services administratifs et financiers", "Rédaction ou mise à jour de manuel de procédures", "Contrôle et audit des procédures", "Gestion et inventaire des immobilisations", "Formation en finance (finance pour non-financiers / finance niveau avancé)"],
      },
      {
        title: "Gestion et inventaire des immobilisations",
        body: "La connaissance et la maîtrise des immobilisations constituent un enjeu majeur pour les entreprises soucieuses de leur sécurité financière.\n\nMaximerit vous aide dans ce contexte à :\n• Vous conformer aux procédures groupes dans le cadre d'audits internes et aux réglementations nationales et internationales (IAS/IFRS, SOX, LSF…)\n• Fiabiliser les données comptables de l'entreprise\n• Pérenniser et optimiser la gestion physique des biens immobilisés\n\nMaximerit vous propose les actions suivantes :\n• L'inventaire physique en aveugle\n• Étiquetage code-barres des immobilisations\n• Relevé d'informations complet (libellé, marque, modèle, n° de série, localisation, etc.)\n• Création de la base inventaire\n• Rédaction de procédures d'inventaire permettant de suivre les acquisitions et les retraits d'immobilisations et d'obtenir constamment la concordance entre le bilan et les existants réels\n\nMaximerit vous garantit une visibilité permanente de vos actifs et l'assurance de bénéficier des dernières règles comptables et fiscales, avec une implémentation de logiciel de gestion des immobilisations.",
      },
    ],
    en: [
      {
        title: "Finance advisory",
        body: "Our aim is to support companies as they grow and to give their decision-makers the solutions best suited to their needs.\n\nMaximerit has a network of finance experts serving companies, helping them create value through high-level expertise.\n\nThanks to qualified people with proven experience in leadership roles in Europe, the United States and Africa, we have built centres of competence and expertise in finance, taxation, audit, cost management and management control. This multidisciplinary approach lets us bring together a network of experts around a proactive approach to add value to your actions.\n\nMaximerit offers your organisation, on the one hand, a set of quality services supporting you with your statutory filing obligations and, on the other, advice and optimal solutions to financial and tax issues.\n\nMaximerit's finance consultants have rich professional experience across the different fields of finance, in different sectors and in different socio-economic, tax and legal contexts.",
      },
      {
        title: "Finance – Management",
        body: "",
        items: ["Building financial models for industry (restructuring / expansion)", "Setting up and supporting the management of administrative and financial departments", "Drafting or updating procedures manuals", "Procedure control and audit", "Fixed-asset management and inventory", "Finance training (finance for non-financial managers / advanced level)"],
      },
      {
        title: "Asset management and inventory",
        body: "Knowing and controlling fixed assets is a major issue for companies concerned about their financial security.\n\nMaximerit helps you in this context to:\n• Comply with group procedures in internal audits and with national and international regulations (IAS/IFRS, SOX, LSF…)\n• Make the company's accounting data reliable\n• Sustain and optimise the physical management of fixed assets\n\nMaximerit offers the following actions:\n• Blind physical inventory\n• Bar-code labelling of fixed assets\n• Complete data collection (name, brand, model, serial number, location, etc.)\n• Creation of the inventory database\n• Drafting inventory procedures to track acquisitions and disposals of fixed assets and to keep the balance sheet permanently in line with the real assets\n\nMaximerit guarantees you permanent visibility of your assets and the assurance of benefiting from the latest accounting and tax rules, with the implementation of fixed-asset management software.",
      },
    ],
  },
  "qhse-esg": {
    fr: [
      {
        title: "Management hygiène, qualité et sécurité",
        body: "",
        items: ["Mise en place d'une politique Qualité, Hygiène, Sécurité et Environnement", "Gestion de la sécurité pour définir un système de sécurité cohérent et efficace", "Mise en place et audit des mesures de sécurité sur site", "Formation (management de la qualité, normes ISO, etc.)"],
      },
    ],
    en: [
      {
        title: "Hygiene, quality and safety management",
        body: "",
        items: ["Setting up a Quality, Health, Safety and Environment policy", "Safety management to define a coherent, effective safety system", "Setting up and auditing on-site safety measures", "Training (quality management, ISO standards, etc.)"],
      },
    ],
  },
  formation: {
    fr: [
      {
        title: "Un plan de formation construit avec vous",
        body: "En concertation avec vous, nous organisons des séances de travail avec vos collaborateurs pour recueillir et définir les besoins de formation de l'entreprise. À l'issue de ces séances, un plan de formation est établi.\n\nGrâce à notre réseau de consultants, nous proposons des formations d'initiation ou de perfectionnement dans trois grands domaines : la gestion des ressources humaines, le QHSE, et le management & la finance.",
      },
      {
        title: "Management et finance",
        body: "Des modules concrets pour les managers et les fonctions support.",
        items: ["Intégrité dans les affaires", "Élaboration et suivi de budget", "Mise en place d'une comptabilité analytique", "Finance pour non-financiers", "Gestion de la trésorerie"],
      },
    ],
    en: [
      {
        title: "A training plan built with you",
        body: "Together with you, we run working sessions with your staff to gather and define the company's training needs. A training plan is then drawn up.\n\nThrough our network of consultants, we offer introductory and advanced training in three main areas: human-resources management, QHSE, and management & finance.",
      },
      {
        title: "Management and finance",
        body: "Practical modules for managers and support functions.",
        items: ["Business integrity", "Budget preparation and monitoring", "Setting up cost accounting", "Finance for non-financial managers", "Cash management"],
      },
    ],
  },
};
