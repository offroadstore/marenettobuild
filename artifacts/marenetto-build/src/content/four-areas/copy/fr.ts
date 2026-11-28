import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Quelles démarches italiennes faut-il vérifier avant les travaux ?', 'La CILA (communication de début de travaux attestée par un technicien), la SCIA (déclaration certifiée de début d’activité) et le permesso di costruire (permis de construire) sont des procédures italiennes. Leur application dépend des travaux, du bien et des éventuelles contraintes. Le professionnel habilité mandaté vérifie le cas concret et les démarches nécessaires avant les travaux.', { guide: 'permits', label: 'Guide des déclarations et permis de construire italiens', italianLabel: 'Guide des déclarations et permis de construire italiens (en italien)' }];

export const fr: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Quatre domaines', about: 'Qui sommes-nous', request: 'Demander une évaluation', home: 'Accueil', menu: 'Menu',
    offerHeading: 'Ce que nous réalisons', processHeading: 'Comment nous procédons', faqHeading: 'Questions fréquentes',
    priceHeading: 'Tarifs', priceText: 'Chaque projet fait l’objet d’un devis dédié, uniquement après évaluation du bien et du projet. Nous ne publions ni grille tarifaire ni prix indicatifs.',
    readMore: 'En savoir plus', ctaHeading: 'Parlez-nous de votre bien', ctaText: 'Indiquez le lieu, l’état actuel et votre objectif : nous vous expliquons la marche à suivre et ce qu’il faut évaluer.',
    breadcrumbLabel: 'Fil d’Ariane', articleArea: 'Domaine', pillarLink: 'Voir le domaine', articlesArchive: 'Articles',
    fourAreasHeading: 'Quatre façons de travailler avec nous', fourAreasIntro: 'Choisissez le domaine le plus proche de votre projet : chaque page explique ce que nous faisons, comment et avec qui.',
    needsHeading: 'Votre point de départ',
    needs: [
      ['Je vis à l’étranger et j’achète en Sicile', 'Visite technique avant l’achat, chantier suivi à distance par étapes, un seul interlocuteur.'],
      ['Je suis architecte ou architecte d’intérieur', 'Pièces en béton, pierre de lave et majolique sur plans, avec l’Atelier Marenetto et des conditions dédiées aux studios sur demande.'],
      ['J’ai une maison à Cefalù et je veux la valoriser', 'Rénovation ciblée et, si vous souhaitez la louer, gestion avec le partenaire Cefalù Apartments, sans revenus promis.'],
    ],
    needsCta: ['Acheter et rénover', 'Atelier pour professionnels', 'Gestion locative courte durée'],
    projects: { title: 'Projets Marenetto Build – page en préparation', description: 'Page en préparation : nous ne publierons des projets qu’avec de vraies photos et l’accord des clients. En attendant, décrivez-nous votre bien.', h1: 'Projets en préparation', text: 'Cette page présentera des réalisations réelles, documentées par des photographies authentiques et publiées uniquement avec l’accord des clients. D’ici là, elle reste volontairement vide.' },
  },
  areas: {
    villas: {
      slug: 'villas-et-mas-en-sicile', nav: 'Villas et mas', tagline: 'Mas, masserie, villas vue mer et maisons historiques',
      title: 'Villas et mas en Sicile : rénovation clés en main',
      description: 'Rénovation de mas et masserie, villas vue mer clés en main et maisons historiques autour de Cefalù et des Madonies. Devis après évaluation.',
      h1: 'Villas et mas', lede: 'Nous restaurons mas et masserie, construisons et rénovons des villas face à la mer, et redonnons vie aux palais et maisons des centres historiques. Une seule entreprise coordonne les corps de métier et les professionnels mandatés. Nous accompagnons les propriétaires qui souhaitent habiter ou rénover à Cefalù, sur la côte et dans les Madonies.',
      scope: 'Nous travaillons principalement dans un rayon d’environ 60 km autour de Cefalù, entre côte et Madonies ; les projets plus éloignés sont étudiés sur demande. Conception et direction des travaux restent confiées aux professionnels habilités.',
      offer: [
        ['Villas vue mer clés en main', 'Construction ou rénovation complète, du gros œuvre aux finitions, avec des rôles définis à chaque étape.'],
        ['Palais et maisons de centre historique', 'Enduits à la chaux, isolation compatible avec la maçonnerie ancienne et logistique adaptée aux ruelles.'],
        ['Restauration de mas et masserie', 'Consolidations, toitures, pierre et finitions sur bâtiments ruraux, après les vérifications techniques nécessaires.'],
      ],
      process: [
        ['Visite et écoute', 'Nous visitons le bien ou partons de photos et documents pour cerner objectifs et contraintes.'],
        ['Projet et métré', 'Avec le concepteur mandaté, nous définissons travaux, phases et devis dédié.'],
        ['Chantier et livraison', 'Un interlocuteur unique, des points d’étape convenus et une livraison avec les finitions choisies.'],
      ],
      faq: [
        permits,
        ['Travaillez-vous hors de Cefalù ?', 'Oui, les projets au-delà de notre zone habituelle d’environ 60 km sont étudiés au cas par cas, déplacements et logistique compris.'],
        ['Assurez-vous aussi la conception ?', 'Nous coordonnons les professionnels habilités mandatés : architecte, ingénieur, géomètre et géologue si besoin.'],
        ['Combien coûte la rénovation d’une villa ?', 'Cela dépend de l’état, des surfaces et des finitions : nous établissons un devis dédié après évaluation.'],
      ],
    },
    outdoors: {
      slug: 'exterieurs-de-prestige', nav: 'Extérieurs de prestige', tagline: 'Piscines, cuisines d’été, jardins, pierre et terrasses',
      title: 'Extérieurs de prestige à Cefalù : piscine, jardin, pierre',
      description: 'Piscines et pool houses, cuisines extérieures de l’Atelier, conception de jardins, ouvrages en pierre, façades et terrasses pour villas à Cefalù.',
      h1: 'Extérieurs de prestige', lede: 'En Sicile, la vie se passe dehors. Nous réalisons piscines, jardins, terrasses et ouvrages en pierre pensés pour le soleil, le vent et l’air marin. Nous aidons les propriétaires de villas à Cefalù et alentour à coordonner espaces extérieurs, matériaux et accès.',
      scope: 'Les travaux extérieurs sont réalisés principalement dans un rayon d’environ 60 km autour de Cefalù. Les cuisines extérieures de l’Atelier Marenetto se réalisent aussi à l’étranger, logistique et déplacement définis par projet.',
      offer: [
        ['Piscines et pool houses', 'Bassins, margelles, plages et locaux techniques, après vérification du terrain, des accès et du drainage.'],
        ['Cuisines extérieures', 'Cuisines maçonnées, fours à bois et plans en pierre de lave ou majolique, avec l’Atelier Marenetto.'],
        ['Conception de jardins', 'Jardins méditerranéens, allées et éclairage, avec les jardiniers de notre réseau.'],
        ['Pierre et façades', 'Murets en pierre sèche, parements, façades et restauration de la pierre existante.'],
        ['Terrasses', 'Revêtements extérieurs, étanchéité, pergolas bioclimatiques et stores.'],
      ],
      process: [
        ['Relevé de l’espace', 'Mesures, exposition, pentes et accès pour engins et matériaux.'],
        ['Proposition et matériaux', 'Pierres et surfaces adaptées au climat côtier, avec devis dédié.'],
        ['Réalisation', 'Exécution par phases et conseils d’entretien dans la durée.'],
      ],
      faq: [
        ['Une piscine nécessite-t-elle une autorisation ?', permits[1], permits[2]],
        ['Où réalisez-vous les travaux extérieurs ?', 'Principalement dans un rayon d’environ 60 km autour de Cefalù, entre côte et Madonies. Au-delà, nous évaluons le projet, les déplacements et la logistique avant le devis.'],
        ['Réalisez-vous des cuisines extérieures en France ou en Belgique ?', 'Oui, via l’Atelier : matériaux préparés en Sicile, expédiés et montés par notre équipe, après étude du lieu.'],
        ['Avez-vous des prix indicatifs ?', 'Non. Chaque projet extérieur reçoit un devis dédié après évaluation.'],
      ],
    },
    surfaces: {
      slug: 'surfaces-et-mobilier-sur-mesure', nav: 'Surfaces et mobilier', tagline: 'Microciment, mobilier en béton, résine et béton imprimé',
      title: 'Microciment, sols en résine et mobilier béton sur mesure',
      description: 'Microciment sans démolition, mobilier en béton et microciment sur mesure, sols design en résine et béton imprimé. Mobilier expédié dans le monde.',
      h1: 'Surfaces et mobilier sur mesure', lede: 'Surfaces continues et pièces façonnées à la main : microciment sur sols et murs, tables, plans et vasques en béton, résine et béton imprimé pour l’intérieur et l’extérieur. Pour les propriétaires et concepteurs, nous distinguons la pose autour de Cefalù du mobilier fabriqué sur plans en Sicile.',
      scope: 'La pose des surfaces s’effectue principalement dans un rayon d’environ 60 km autour de Cefalù. Le mobilier en béton et microciment est fabriqué sur commande et expédié ou installé dans le monde entier, logistique convenue.',
      offer: [
        ['Microciment', 'Revêtements continus pour sols, murs et salles de bains, souvent sans démolir, après vérification du support.'],
        ['Mobilier en béton et microciment', 'Tables, plans, comptoirs et vasques sur plans, fabriqués en Sicile et expédiés en caisse.'],
        ['Sols en résine et béton imprimé', 'Résine décorative en intérieur et béton imprimé en extérieur, avec conseils d’entretien.'],
      ],
      process: [
        ['Échantillons et support', 'Nous évaluons le support existant et préparons, sur demande, des échantillons.'],
        ['Plans et devis', 'Dimensions, détails et délais écrits pour le projet, avec devis dédié.'],
        ['Pose ou expédition', 'Pose sur place, ou fabrication, mise en caisse, expédition et montage optionnel.'],
      ],
      faq: [
        ['Puis-je demander des échantillons de couleur et de finition ?', 'Oui, nous préparons des échantillons sur demande après évaluation du support existant et des besoins du projet.'],
        ['Le microciment se pose-t-il sur un carrelage existant ?', 'Souvent oui, si le support est stable : nous le vérifions avant de confirmer.'],
        ['Expédiez-vous le mobilier à l’étranger ?', 'Oui, en caisse avec montage optionnel ; logistique et destination sont étudiées par projet.'],
        ['Quel est le prix au mètre carré ?', 'Nous ne publions pas de prix au m² : le devis dépend du support, de la surface et de la finition.'],
      ],
    },
    investment: {
      slug: 'acheter-renover-louer-cefalu', nav: 'Acheter, rénover, louer', tagline: 'Visite avant achat, chantier à distance, gestion locative',
      title: 'Acheter, rénover et louer une maison à Cefalù',
      description: 'Visite technique avant achat, chantier suivi à distance par étapes, entreprise générale clés en main et gestion locative avec Cefalù Apartments.',
      h1: 'Acheter, rénover, mettre en location', lede: 'De la visite avant l’acte notarié aux clés de votre maison de vacances : une entreprise de construction qui mène le chantier pendant que vous êtes en France ou en Belgique, puis un partenaire distinct pour la gestion locative. Nous accompagnons acheteurs et propriétaires autour de Cefalù, en distinguant travaux, vérifications professionnelles et gestion.',
      scope: 'Le chantier se déroule principalement dans un rayon d’environ 60 km autour de Cefalù. Nous ne sommes pas agents immobiliers et ne promettons aucun revenu : la gestion locative est assurée par le partenaire Cefalù Apartments sous contrat séparé.',
      offer: [
        ['Visite technique avant l’achat', 'Nous visitons le bien avec vous ou pour vous et signalons ce que les techniciens et le notaire mandatés doivent vérifier.'],
        ['Chantier à distance par étapes (SAL)', 'Métré par phases ; chaque étape atteinte est documentée par photos et rapport du directeur des travaux. Entre deux étapes, mises à jour WhatsApp ; modifications convenues avec vous et le directeur des travaux.'],
        ['Gestion de maison de vacances', 'Avec Cefalù Apartments, partenaire distinct de l’entreprise : CIN, plateformes, ménage et accueil selon un accord dédié.'],
        ['Entreprise générale clés en main', 'Un seul interlocuteur qui coordonne entreprises, artisans et professionnels du réseau.'],
      ],
      process: [
        ['Avant l’achat', 'Visite et premières indications sur les travaux possibles, sans remplacer les vérifications professionnelles.'],
        ['Chantier par étapes', 'Phases du métré, photos et rapport à chaque étape, un seul interlocuteur.'],
        ['Après la livraison', 'Si vous le souhaitez, mise en relation avec Cefalù Apartments pour la gestion.'],
      ],
      faq: [
        permits,
        ['Puis-je suivre les travaux sans venir en Sicile ?', 'Oui : chaque étape est documentée par photos et rapport du directeur des travaux, avec des mises à jour WhatsApp entre-temps.'],
        ['Garantissez-vous un revenu locatif ?', 'Non. Cefalù Apartments gère le bien sous contrat séparé, sans rendement garanti.'],
        ['Dans quelles langues puis-je échanger ?', 'L’équipe et le partenaire parlent italien, anglais, français, néerlandais et espagnol ; pas forcément chaque personne toutes ces langues.'],
      ],
    },
  },
};
