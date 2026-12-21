import type { LegalContent } from "./types";

const fr: LegalContent = {
  terms: {
    title: "Conditions générales",
    description: "Conditions d’utilisation de Mistique Tarot et de l’abonnement Mistique+ : compte, paiements, renouvellement, résiliation et rétractation.",
    intro: [
      "Ces conditions régissent l’utilisation de {site} et de l’app web {app} (ensemble, « Mistique »), proposés par {company}. En utilisant Mistique, vous acceptez ces conditions. Prenez le temps de les lire : nous les avons écrites pour qu’elles se comprennent.",
    ],
    sections: [
      {
        h: "Ce qu’est Mistique",
        blocks: [
          "Mistique est une app de tarot pour le quotidien : carte du jour, questions et tirages, journal, signification des 78 cartes et jeux historiques. Elle fonctionne dans le navigateur, sans rien télécharger.",
          "Les cartes sont mélangées sur notre serveur grâce à un hasard cryptographique. Les significations sont écrites à la main.",
        ],
      },
      {
        h: "Un divertissement, pas un conseil professionnel",
        blocks: [
          "Mistique est **un divertissement et un outil de réflexion personnelle**. Les lectures ne prédisent pas l’avenir et ne remplacent pas l’avis d’un professionnel de santé, d’un psychologue, d’un juriste ou d’un conseiller financier. Ne prenez pas de décision importante sur leur seule base.",
          "Si vous traversez une période difficile, parlez-en à une personne de confiance ou à un professionnel.",
        ],
      },
      {
        h: "Âge minimum",
        blocks: [
          "Vous devez avoir au moins 16 ans pour utiliser Mistique. Pour souscrire à Mistique+, vous devez être majeur ou avoir l’autorisation de votre parent ou tuteur légal.",
        ],
      },
      {
        h: "Votre compte",
        blocks: [
          "Vous pouvez vous connecter avec Google ou avec une adresse e-mail et un mot de passe. Protégez vos identifiants : tout ce qui est fait depuis votre compte est considéré comme fait par vous. Si vous pensez que quelqu’un y a accédé, [écrivez-nous](@contact).",
          "Vous pouvez supprimer votre compte à tout moment depuis l’app. Nous supprimons alors vos données (voir la [politique de confidentialité](@privacy)) et, si vous avez Mistique+, nous résilions aussi votre abonnement.",
        ],
      },
      {
        h: "Formule gratuite et Mistique+",
        blocks: [
          "Mistique est gratuit, avec quelques limites. **Mistique+** est un abonnement payant, mensuel ou annuel, qui supprime ces limites et ajoute des fonctions comme tous les tirages, la lecture détaillée ou les jeux historiques. Le contenu de chaque formule est expliqué dans l’app avant le paiement.",
          {
            list: [
              "**Prix.** Vous verrez le prix final, taxes applicables comprises, avant de confirmer le paiement.",
              "**Paiement.** Les paiements sont traités par Stripe. Nous ne voyons ni ne conservons jamais les données de votre carte.",
              "**Essai gratuit.** La formule annuelle peut inclure quelques jours d’essai gratuit pour les personnes qui n’ont jamais eu d’abonnement. Si vous ne résiliez pas avant la fin de l’essai, l’abonnement démarre et la première période est facturée. Nous vous l’indiquons lors de la souscription.",
              "**Renouvellement automatique.** L’abonnement se renouvelle à la fin de chaque période et le même montant est prélevé jusqu’à ce que vous le résiliiez.",
              "**Résiliation.** Vous pouvez résilier à tout moment dans Moi → Mistique+. Vous gardez Mistique+ jusqu’à la fin de la période déjà payée et vous n’êtes plus prélevé.",
              "**Changement de prix.** Si nous modifions le prix, nous vous prévenons à l’avance et le nouveau prix ne s’applique qu’à partir du renouvellement suivant. Vous pouvez résilier avant s’il ne vous convient pas.",
            ],
          },
        ],
      },
      {
        h: "Droit de rétractation",
        blocks: [
          "Si vous résidez dans l’Union européenne, vous disposez de **14 jours calendaires** à compter de la souscription pour vous rétracter de Mistique+ sans avoir à vous justifier.",
          "En souscrivant, vous nous demandez de commencer le service immédiatement. Si vous vous rétractez dans ce délai, nous vous remboursons donc le montant payé, déduction faite de la part correspondant au temps pendant lequel vous avez déjà profité de Mistique+. Rien n’est prélevé pendant l’essai gratuit.",
          "Pour vous rétracter, écrivez à [{email}](mailto:{email}) depuis l’adresse e-mail de votre compte en indiquant que vous souhaitez vous rétracter. Nous vous rembourserons dans un délai de 14 jours maximum, par le même moyen de paiement.",
        ],
      },
      {
        h: "Utilisation acceptable",
        blocks: [
          "Nous vous demandons d’utiliser Mistique avec bon sens. En particulier, vous ne pouvez pas :",
          {
            list: [
              "l’utiliser à des fins illégales ou pour harceler ou usurper l’identité d’autres personnes ;",
              "tenter d’accéder à des comptes ou à des données qui ne sont pas les vôtres, ou contourner les limites de la formule gratuite ;",
              "copier le contenu de façon massive, automatisée ou pour un autre service ;",
              "surcharger, attaquer ou tenter de démonter le service ou son code.",
            ],
          },
          "En cas de manquement grave à ces règles, nous pouvons suspendre ou fermer le compte concerné. Si c’est votre cas, nous vous expliquerons pourquoi et vous pourrez répondre.",
        ],
      },
      {
        h: "Propriété intellectuelle",
        blocks: [
          "Les textes, le design, le code, les jeux originaux (Céleste et Classique), la marque et le logo de Mistique appartiennent à {company} ou sont utilisés sous licence. Vous pouvez les utiliser dans l’app et partager vos cartes avec les outils qu’elle propose, mais pas les copier ni les diffuser à d’autres fins.",
          "Les jeux historiques sont des reproductions d’œuvres du domaine public issues de la Bibliothèque nationale de France (Gallica) et de Wikimedia Commons, rassemblées par Tarotarium.",
          "Ce que vous écrivez dans votre journal vous appartient. Nous le conservons uniquement pour vous le montrer.",
        ],
      },
      {
        h: "Disponibilité et évolution du service",
        blocks: [
          "Nous faisons en sorte que Mistique fonctionne en permanence, mais des interruptions sont possibles pour maintenance, en cas de panne ou pour des raisons indépendantes de notre volonté. Nous continuerons d’améliorer l’app et modifierons ou retirerons parfois des fonctions. Si un changement réduit de façon importante ce que vous payez avec Mistique+, nous vous préviendrons et vous pourrez résilier sans frais.",
        ],
      },
      {
        h: "Responsabilité",
        blocks: [
          "Nous répondons de Mistique dans les conditions prévues par la loi. Nous ne sommes pas responsables des décisions que vous prenez à partir des lectures ni des dommages indirects. Rien dans ces conditions ne limite les droits que la loi vous accorde en tant que consommateur ni notre responsabilité en cas de faute intentionnelle ou de faute lourde.",
        ],
      },
      {
        h: "Modification de ces conditions",
        blocks: [
          "Si nous modifions ces conditions de façon importante, nous vous prévenons dans l’app ou par e-mail avant leur entrée en vigueur. Si vous n’êtes pas d’accord, vous pouvez résilier Mistique+ et supprimer votre compte.",
        ],
      },
      {
        h: "Droit applicable et réclamations",
        blocks: [
          "Ces conditions sont régies par le droit espagnol. Si vous êtes consommateur, vous conservez la protection des règles impératives de votre pays de résidence et pouvez saisir les tribunaux de votre domicile.",
          "En cas de problème, écrivez-nous d’abord à [{email}](mailto:{email}) : presque tout s’arrange en discutant. Vous pouvez aussi vous adresser aux autorités de protection des consommateurs de votre pays.",
        ],
      },
    ],
  },

  privacy: {
    title: "Politique de confidentialité",
    description: "Quelles données Mistique Tarot traite, pourquoi, avec qui il les partage, combien de temps il les conserve et comment exercer vos droits.",
    intro: [
      {
        note: [
          "Nous ne demandons que ce dont Mistique a besoin pour fonctionner.",
          "Nous ne vendons pas vos données et ne les utilisons pas pour la publicité.",
          "Votre date de naissance est facultative et vous pouvez la supprimer quand vous le souhaitez.",
          "Vous pouvez supprimer votre compte et vos données à tout moment depuis l’app.",
          "La mesure d’audience, sur le site comme dans l’app, n’est activée que si vous l’acceptez.",
        ],
      },
      "Cette politique explique comment nous traitons vos données lorsque vous visitez {site} et lorsque vous utilisez l’app web {app}.",
    ],
    sections: [
      {
        h: "Responsable du traitement",
        blocks: [{ owner: true }, "Pour toute question sur vos données, écrivez-nous à [{email}](mailto:{email})."],
      },
      {
        h: "Les données que nous traitons",
        blocks: [
          {
            list: [
              "**Lorsque vous visitez le site :** des données techniques de connexion (adresse IP, navigateur, pages visitées). Si vous acceptez la mesure d’audience, également les pages que vous consultez et les boutons sur lesquels vous appuyez, que nous mesurons avec Google Analytics via Google Tag Manager.",
              "**Lorsque vous utilisez l’app :** votre e-mail, le nom que vous choisissez (ou celui de votre compte Google) et un identifiant utilisateur ; vos préférences (langue, fuseau horaire, jeu) ; vos tirages et les questions que vous écrivez, les notes de votre journal et votre humeur ; et votre activité (série et statistiques).",
              "**Les questions de bienvenue**, facultatives (vous pouvez les passer) : ce qui vous amène à Mistique, votre connaissance du tarot et comment vous nous avez connus. Nous conservons vos réponses dans votre compte pour classer les thèmes de consultation et proposer le guide à qui débute, ainsi que pour des statistiques agrégées.",
              "**L’historique d’activité de l’app**, uniquement si vous acceptez la mesure d’audience : les écrans que vous consultez et ce que vous y faites (révéler la carte, faire un tirage, ouvrir Mistique+…), la durée de chaque visite, le type d’appareil et de système, la langue, si vous utilisez le site installé comme une app et d’où vous venez (les paramètres utm du lien et le site d’origine). Il est conservé dans votre compte, sur Firebase (Google Cloud), pour établir des statistiques d’utilisation et améliorer Mistique.",
              "**Votre date de naissance**, si vous nous la donnez : nous la conservons dans votre compte pour calculer votre signe et vos cartes de naissance, et vous pouvez la supprimer à tout moment depuis l’app.",
              "**Si vous souscrivez à Mistique+ :** Stripe traite vos données de paiement. Nous ne recevons que l’identifiant client, la formule, son statut et ses dates, ainsi que le montant et la date de chaque paiement ou remboursement, jamais votre carte.",
              "**Si vous vous inscrivez à la newsletter :** votre e-mail, votre langue, la date et la preuve de votre consentement.",
              "**Si vous nous écrivez :** votre e-mail, votre nom et ce que vous nous racontez, y compris les avis envoyés depuis l’app.",
            ],
          },
        ],
      },
      {
        h: "Pourquoi nous les utilisons et sur quelle base légale",
        blocks: [
          {
            table: [
              ["Finalité", "Base légale"],
              ["Vous fournir le service et gérer votre compte", "Exécution du contrat (art. 6.1.b RGPD)"],
              ["Classer les thèmes de consultation et vous proposer le guide selon vos réponses de bienvenue", "Exécution du contrat (art. 6.1.b)"],
              ["Facturer Mistique+ et respecter nos obligations fiscales et comptables", "Contrat et obligation légale (art. 6.1.b et c)"],
              ["Mesurer l’utilisation du site et de l’app (Google Analytics et l’historique d’activité de l’app)", "Votre consentement (art. 6.1.a), que vous pouvez retirer à tout moment"],
              ["Statistiques agrégées d’utilisation de l’app, sécurité et prévention des abus", "Intérêt légitime à améliorer et protéger le service (art. 6.1.f)"],
              ["Vous envoyer la newsletter", "Votre consentement (art. 6.1.a)"],
              ["Répondre à vos messages", "Votre demande et notre intérêt légitime à vous répondre (art. 6.1.f)"],
            ],
          },
          "Nous ne prenons pas de décisions automatisées qui vous affectent de manière significative et ne créons pas de profils publicitaires. Votre carte du jour est tirée au hasard ; elle ne dépend pas de vos données.",
        ],
      },
      {
        h: "Avec qui nous les partageons",
        blocks: [
          "Pour faire fonctionner Mistique, nous faisons appel à ces prestataires, qui traitent les données pour notre compte dans le cadre de contrats qui les protègent :",
          {
            list: [
              "**Google** (Firebase : connexion, base de données, serveurs et l’historique d’activité de l’app ; Google Analytics ; et Google Tag Manager, qui ne se charge que si vous acceptez la mesure d’audience et charge les autres outils de mesure selon ce que vous acceptez).",
              "**Stripe** (paiements de Mistique+).",
              "**Vercel** (hébergement du site et de l’app).",
              "**PostHog** (statistiques d’utilisation de l’app, avec des serveurs dans l’Union européenne).",
            ],
          },
          "**Publicité :** nous n’utilisons actuellement aucune plateforme publicitaire. Si un jour nous faisons des campagnes (par exemple sur Meta, TikTok ou Google Ads), la plateforme ne recevra des données que si vous acceptez les cookies publicitaires : ce que vous faites sur le site et dans l’app (créer un compte, commencer un paiement, payer) et un identifiant de votre compte. Nous la nommerons ici avant de l’activer.",
          "Nous communiquerons aussi des données aux autorités lorsque la loi l’exige. Nous ne vendons jamais vos données.",
        ],
      },
      {
        h: "Transferts internationaux",
        blocks: [
          "Certains de ces prestataires sont établis aux États-Unis ou peuvent accéder aux données depuis ce pays. Dans ce cas, le transfert est encadré par le cadre de protection des données UE–États-Unis ou par les clauses contractuelles types approuvées par la Commission européenne.",
        ],
      },
      {
        h: "Durée de conservation",
        blocks: [
          {
            list: [
              "**Compte et contenu :** tant que vous avez un compte. Lorsque vous le supprimez, nous effaçons vos données ; les sauvegardes sont renouvelées régulièrement.",
              "**Historique d’activité de l’app :** 400 jours, ou moins si vous supprimez votre compte avant. Ensuite, il ne reste que des chiffres agrégés, sans données personnelles.",
              "**Réponses de bienvenue et date de naissance :** tant que vous avez un compte. Vous pouvez supprimer la date avant, depuis l’app.",
              "**Données de facturation :** pendant la durée exigée par la loi (en Espagne, jusqu’à six ans).",
              "**Newsletter :** jusqu’à votre désinscription.",
              "**Messages :** le temps nécessaire pour vous répondre, puis tant qu’une responsabilité peut en découler.",
              "**Cookies :** selon la [politique de cookies](@cookies).",
            ],
          },
        ],
      },
      {
        h: "Vos droits",
        blocks: [
          "Vous pouvez nous demander d’accéder à vos données, de les rectifier, de les effacer, de les transférer vers un autre service (portabilité), d’en limiter l’utilisation ou de vous y opposer, et retirer à tout moment le consentement que vous nous avez donné, sans que cela affecte les traitements antérieurs.",
          "Vous pouvez retirer à tout moment votre consentement à la mesure d’audience : dans l’app, dans « Réglages → Cookies de mesure d’audience », et sur ce site, avec « Gérer les cookies », en bas de chaque page.",
          "Écrivez à [{email}](mailto:{email}) depuis l’adresse e-mail de votre compte ou en indiquant comment vous identifier. Nous vous répondrons dans un délai d’un mois maximum. Vous pouvez faire beaucoup de choses vous-même dans l’app, comme corriger votre nom ou supprimer votre compte.",
          "Si vous estimez que nous n’avons pas bien traité vos données, vous pouvez introduire une réclamation auprès de l’Agence espagnole de protection des données ([aepd.es](https://www.aepd.es)), de la CNIL ([cnil.fr](https://www.cnil.fr)) ou de l’autorité de votre pays.",
        ],
      },
      {
        h: "Mineurs",
        blocks: [
          "Mistique ne s’adresse pas aux moins de 16 ans. Si nous découvrons avoir reçu des données d’une personne de moins de cet âge sans l’autorisation de ses parents, nous les supprimerons.",
        ],
      },
      {
        h: "Sécurité",
        blocks: [
          "Toutes les connexions sont chiffrées (HTTPS). Les règles de notre base de données empêchent d’autres personnes de voir vos tirages ou votre journal, et les paiements sont traités par Stripe, conforme à la norme PCI-DSS.",
        ],
      },
      {
        h: "Modification de cette politique",
        blocks: [
          "Si nous la modifions de façon importante, nous vous préviendrons dans l’app ou par e-mail. La date de la dernière mise à jour figure en haut de cette page.",
        ],
      },
    ],
  },

  cookies: {
    title: "Politique de cookies",
    description: "Les cookies et le stockage local utilisés par le site et l’app Mistique Tarot, à quoi ils servent et comment modifier vos préférences.",
    intro: [
      "Les cookies sont de petits fichiers qu’un site enregistre dans votre navigateur. Des technologies similaires, comme le stockage local, servent à la même chose. Voici ceux que nous utilisons et comment décider à leur sujet.",
    ],
    sections: [
      {
        h: "Ceux que nous utilisons sur ce site",
        blocks: [
          {
            table: [
              ["Nom", "Qui", "Finalité", "Durée", "Type"],
              ["mistique_consent", "Mistique", "Retenir votre choix sur les cookies", "12 mois", "Nécessaire"],
              ["mistique_lang (stockage local)", "Mistique", "Retenir votre langue", "Jusqu’à ce que vous l’effaciez", "Nécessaire"],
              ["mistique_offer (stockage de session)", "Mistique", "Ne pas vous remontrer l’offre de lancement pendant la même visite", "Jusqu’à la fermeture de l’onglet", "Nécessaire"],
              ["mistique_utm (stockage de session)", "Mistique", "Retenir pendant la visite la campagne par laquelle vous êtes arrivé (paramètres utm), pour la transmettre à l’app", "Jusqu’à la fermeture de l’onglet", "Mesure d’audience"],
              ["_ga", "Google Analytics", "Distinguer les visiteurs de façon anonyme", "2 ans", "Mesure d’audience"],
              ["_ga_<ID>", "Google Analytics", "Conserver l’état de la visite", "2 ans", "Mesure d’audience"],
            ],
          },
          "Google Tag Manager ne se charge que si vous acceptez la mesure d’audience. Il ne dépose pas de cookies : il charge Google Analytics et, si vous acceptez aussi la publicité, les outils publicitaires actifs.",
          "Nous n’utilisons actuellement aucun cookie publicitaire. Si un jour nous activons une plateforme publicitaire, ses cookies (par exemple _fbp de Meta, _ttp de TikTok ou _gcl_au de Google Ads) figureront dans ce tableau et ne seront déposés que si vous acceptez la publicité.",
        ],
      },
      {
        h: "Ceux que nous utilisons dans l’app",
        blocks: [
          {
            table: [
              ["Nom", "Qui", "Finalité", "Durée", "Type"],
              ["Session Firebase (stockage local)", "Google Firebase", "Vous garder connecté", "Jusqu’à la déconnexion", "Nécessaire"],
              ["Préférences (stockage local)", "Mistique", "Langue, réglages et une copie de votre date de naissance pour l’avoir tout de suite (supprimée à la déconnexion)", "Jusqu’à ce que vous les effaciez", "Nécessaire"],
              ["mistique_launch (stockage de session)", "Mistique", "Retenir pendant la visite d’où vous venez et la formule choisie sur le site", "Jusqu’à la fermeture de l’onglet", "Nécessaire"],
              ["mistique_checkout (stockage de session)", "Mistique", "Retenir l’achat en cours pendant que vous payez sur Stripe", "Jusqu’à la fermeture de l’onglet", "Nécessaire"],
              ["_ga, _ga_<ID>", "Google Analytics", "Statistiques d’utilisation", "2 ans", "Mesure d’audience"],
              ["ph_*", "PostHog", "Statistiques d’utilisation", "1 an", "Mesure d’audience"],
            ],
          },
          "Lorsque vous payez Mistique+, nous vous redirigeons vers la page sécurisée de Stripe, qui utilise ses propres cookies pour traiter le paiement et prévenir la fraude.",
          "Si vous acceptez la mesure d’audience, l’app charge aussi Google Tag Manager (sans cookies propres) et conserve dans votre compte un historique de ce que vous y faites, comme l’explique la [politique de confidentialité](@privacy). Vous pouvez le retirer dans « Réglages → Cookies de mesure d’audience ».",
        ],
      },
      {
        h: "Cookies tiers",
        blocks: [
          "Google, Stripe et PostHog présentent leurs cookies dans leurs propres politiques : [Google](https://policies.google.com/technologies/cookies), [Stripe](https://stripe.com/cookies-policy/legal) et [PostHog](https://posthog.com/privacy).",
        ],
      },
      {
        h: "Modifier vos préférences",
        blocks: [
          "Vous pouvez accepter, refuser ou personnaliser les cookies à tout moment avec le bouton de cette page ou avec « Gérer les cookies », en bas de chaque page. Retirer votre consentement n’affecte pas les traitements effectués auparavant.",
          { cookieButton: true },
          "Vous pouvez aussi supprimer ou bloquer les cookies dans votre navigateur : [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) et [Edge](https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09). Si vous bloquez les cookies nécessaires, certaines parties risquent de ne pas fonctionner.",
        ],
      },
      {
        h: "Durée de votre choix",
        blocks: [
          "Nous conservons votre choix pendant 12 mois. Passé ce délai, ou si nous changeons les cookies utilisés, nous vous redemanderons votre avis.",
        ],
      },
    ],
  },

  legal: {
    title: "Mentions légales",
    description: "Informations sur l’éditeur de Mistique Tarot et conditions d’utilisation de ce site.",
    intro: [
      "Conformément à la loi espagnole 34/2002 sur les services de la société de l’information et le commerce électronique (LSSI-CE), voici les informations relatives à l’éditeur de {site}.",
    ],
    sections: [
      {
        h: "Éditeur",
        blocks: [{ owner: true }],
      },
      {
        h: "Objet",
        blocks: [
          "Ce site présente {brand} et donne accès à son app web, {app}. L’utilisation de l’app et de l’abonnement Mistique+ est régie par les [conditions générales](@terms).",
        ],
      },
      {
        h: "Utilisation du site",
        blocks: [
          "En naviguant sur ce site, vous vous engagez à l’utiliser de manière licite et respectueuse, sans nuire à son fonctionnement ni aux droits des tiers.",
        ],
      },
      {
        h: "Propriété intellectuelle et industrielle",
        blocks: [
          "Les textes, le design, le code, la marque et le logo de ce site appartiennent à {company} ou sont utilisés sous licence. Toute reproduction ou diffusion sans autorisation est interdite, sauf pour un usage personnel. Les jeux historiques présentés sont des reproductions d’œuvres du domaine public (Bibliothèque nationale de France, Wikimedia Commons, Tarotarium).",
        ],
      },
      {
        h: "Liens",
        blocks: ["Ce site peut contenir des liens vers des sites tiers. Nous ne contrôlons pas leur contenu et n’en sommes pas responsables."],
      },
      {
        h: "Responsabilité",
        blocks: [
          "Le contenu de ce site est informatif et récréatif. Nous veillons à ce qu’il soit exact et disponible, mais nous ne pouvons pas garantir l’absence d’erreurs ou d’interruptions.",
        ],
      },
      {
        h: "Données personnelles et cookies",
        blocks: [
          "Le traitement de vos données est expliqué dans la [politique de confidentialité](@privacy), et les cookies dans la [politique de cookies](@cookies).",
        ],
      },
      {
        h: "Droit applicable",
        blocks: ["Les présentes mentions légales sont régies par le droit espagnol. Pour toute question, écrivez-nous à [{email}](mailto:{email})."],
      },
    ],
  },
};

export default fr;
