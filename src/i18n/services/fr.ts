import type { ServiceDictionary } from './types';

const fr: ServiceDictionary = {
  ui: {
    breadcrumbHome: 'Accueil',
    faq: 'Questions fréquentes',
    others: 'Nos autres services',
    more: 'En savoir plus →',
    servicesTitle: 'Nos services',
    ctaTitle: 'Parlons de votre compagnon.',
    ctaText: 'Remplissez le questionnaire de pré-réservation : il s’ouvre ensuite dans WhatsApp, et Marianna vous répond.',
  },
  pages: {
    pension: {
      slug: 'pension-canine-toulouse',
      title: 'Pension canine familiale à Saint-Jean | PawZenTopia',
      description:
        'Pension canine familiale à Saint-Jean (31240), près de Toulouse : une alternative chaleureuse à l’hôtel pour chiens, de {boardingMin} à {boardingMax} € la nuit selon le gabarit.',
      h1: 'Pension canine familiale à Saint-Jean, près de Toulouse',
      name: 'Pension canine familiale',
      serviceType: 'Pension canine',
      photo: 'familyCare',
      intro: [
        'Vous partez quelques jours et vous cherchez une garde de chien de confiance ? PawZenTopia propose une pension canine familiale à Saint-Jean (31240), pour les chiens de toute la métropole toulousaine.',
        'Plutôt qu’un hôtel pour chiens, c’est un hébergement chaleureux, à la maison, où votre compagnon garde ses repères.',
      ],
      sections: [
        {
          h2: 'Une pension à taille humaine, comme à la maison',
          p: [
            'Chaque chien est accueilli comme un individu. Marianna prend le temps de comprendre son caractère, son rythme et ce qui le rassure, pour que le séjour se passe en douceur.',
            'La pension se fait à la nuitée, selon les disponibilités. Pour une garde de jour, sans nuit, découvrez aussi notre [[creche|crèche canine]].',
          ],
        },
        { h2: 'Tarifs de la pension canine', price: 'boarding' },
        { h2: 'Nettoyage & toilettage', price: 'grooming' },
        {
          h2: 'Comment réserver ?',
          p: [
            'Remplissez le questionnaire de pré-réservation (dates, gabarit, habitudes de votre chien) : il s’ouvre ensuite dans WhatsApp pour l’envoyer. Réservez au minimum 10 jours à l’avance ; une journée d’essai de 24 h est obligatoire avant le premier séjour. Nous parlons français, anglais et turc.',
          ],
        },
        {
          h2: 'Zone desservie',
          p: ['PawZenTopia est installée à Saint-Jean (31240) et accueille les chiens de Toulouse et de la métropole toulousaine.'],
        },
      ],
      faq: [
        {
          q: 'Combien coûte une nuit en pension canine ?',
          a: 'De {boardingMin} à {boardingMax} € par jour ou par nuit, selon le gabarit de votre chien (voir le tableau ci-dessus).',
        },
        { q: 'Y a-t-il une offre pour les longs séjours ?', a: '{boardingOffer}' },
        {
          q: 'Prenez-vous les chats en pension ?',
          a: 'Non. Les chats ne sont pas pris en pension : nous les gardons uniquement à domicile, en [[petSitting|cat sitting]].',
        },
        {
          q: 'La pension inclut-elle de l’éducation ?',
          a: 'Non, la pension est une garde sans éducation. Pour un travail sur le comportement, voir l’[[education|éducation canine]].',
        },
        {
          q: 'Faut-il faire une journée d’essai ?',
          a: 'Oui. Une journée d’essai de 24 h, payante, est obligatoire avant tout premier séjour : tarif de votre gabarit moins 10 € ({trialPrice}).',
        },
        { q: 'Combien de temps à l’avance faut-il réserver ?', a: 'Au minimum 10 jours à l’avance. Il n’y a pas de garde de dernière minute en pension.' },
        { q: 'Comment réserver ?', a: 'En remplissant le questionnaire de pré-réservation, qui s’ouvre ensuite dans WhatsApp pour l’envoyer.' },
      ],
    },
    creche: {
      slug: 'creche-canine-toulouse',
      title: 'Crèche canine & garderie pour chiens, Toulouse | PawZenTopia',
      description:
        'Crèche canine à Saint-Jean (31240), près de Toulouse : une garderie de jour pour votre chien, sans éducation, de {boardingMin} à {boardingMax} € la journée selon le gabarit.',
      h1: 'Crèche canine à Saint-Jean, près de Toulouse',
      name: 'Crèche canine',
      serviceType: 'Crèche canine (garderie de jour pour chiens)',
      photo: 'approach',
      intro: [
        'Votre chien n’aime pas rester seul toute la journée ? La crèche canine PawZenTopia est une garderie de jour pour chiens à Saint-Jean (31240) : votre compagnon passe la journée en compagnie, à son rythme, puis vous le retrouvez le soir.',
      ],
      sections: [
        {
          h2: 'Une garderie pour chiens, sans éducation',
          p: [
            'La crèche est une garde de jour simple : présence, attention et moments de jeu, sans programme éducatif. Chaque chien est accueilli comme un individu, dans le respect de son caractère et de son rythme.',
            'Si votre chien a besoin d’un travail sur son comportement, l’[[education|éducation canine]] est proposée séparément, avec un bilan comportemental initial.',
          ],
        },
        { h2: 'Tarifs de la crèche canine', price: 'boarding' },
        { h2: 'Nettoyage & toilettage', price: 'grooming' },
        {
          h2: 'Pour qui ?',
          p: [
            'Pour les propriétaires de Saint-Jean, de Toulouse et de la métropole toulousaine qui travaillent ou s’absentent pour la journée, et pour les chiens qui préfèrent la compagnie à la solitude.',
          ],
        },
        {
          h2: 'Comment ça se passe ?',
          p: [
            'Remplissez le questionnaire de pré-réservation (jours souhaités, gabarit, habitudes de votre chien) : il s’ouvre ensuite dans WhatsApp pour l’envoyer. Réservez au minimum 10 jours à l’avance ; une journée d’essai de 24 h est obligatoire avant la première journée.',
          ],
        },
      ],
      faq: [
        { q: 'Quel est le tarif d’une journée de crèche ?', a: 'De {boardingMin} à {boardingMax} € par jour, selon le gabarit de votre chien.' },
        {
          q: 'Mon chien peut-il aussi rester la nuit ?',
          a: 'Oui, en [[pension|pension familiale]] (nuitée), selon les disponibilités et au même tarif par nuit.',
        },
        { q: 'Existe-t-il un forfait ?', a: 'Oui : le pack crèche de 12 journées donne −{crechePackPercent} % sur le total.' },
        { q: 'Faut-il une journée d’essai ?', a: 'Oui, une journée d’essai de 24 h, payante, est obligatoire avant la première venue ({trialPrice}).' },
        { q: 'La crèche inclut-elle de l’éducation ?', a: 'Non. La crèche est une garde de jour sans éducation ; une [[education|crèche éducative]] est possible sur devis.' },
        { q: 'Accueillez-vous les chats ?', a: 'Non, les chats sont gardés uniquement à domicile, en [[petSitting|cat sitting]].' },
      ],
    },
    petSitting: {
      slug: 'pet-sitting-toulouse',
      title: 'Pet sitting & garde de chat à Toulouse | PawZenTopia',
      description:
        'Pet sitting à domicile à Saint-Jean et Toulouse : dog sitting avec promenade et cat sitting (garde de chat), visites de 40 à 60 min, {visitPrice} le passage.',
      h1: 'Pet sitting à domicile à Saint-Jean et Toulouse',
      name: 'Pet sitting à domicile',
      serviceType: 'Pet sitting à domicile (dog sitting, promenade, cat sitting)',
      photo: 'visits',
      intro: [
        'Votre animal est plus serein chez lui ? Avec le pet sitting, c’est PawZenTopia qui vient à lui. Marianna propose une garde animalière à domicile à Saint-Jean (31240) et dans la métropole toulousaine : des visites individuelles de 40 à 60 minutes, pour les chiens comme pour les chats.',
      ],
      sections: [
        {
          h2: 'Dog sitting et promenade',
          p: [
            'Pendant la visite, votre chien profite d’une promenade de 40 à 60 minutes (dog walking), de soins et d’une présence attentive.',
          ],
        },
        {
          h2: 'Cat sitting : la garde de chat à domicile',
          p: [
            'Les chats ne sont pas pris en pension : la garde de chat se fait uniquement chez vous. À chaque passage : litière, nourriture, câlins ou jeux, et une présence de 40 à 60 minutes.',
          ],
        },
        { h2: 'Tarifs du pet sitting', price: 'visits' },
        {
          h2: 'Une solution de dernière minute',
          p: [
            'La pension n’accepte pas de garde de dernière minute. Si vous n’avez pas d’autre solution, je peux venir m’occuper de votre chien chez vous : repas, promenade et besoins. Votre chien doit pouvoir rester seul la nuit à la maison.',
          ],
        },
        {
          h2: 'Comment réserver ?',
          p: [
            'Remplissez le questionnaire de pré-réservation : il s’ouvre ensuite dans WhatsApp pour l’envoyer, avec vos dates, votre animal et votre commune. Pour des passages réguliers, les abonnements et forfaits sont proposés sur demande.',
          ],
        },
      ],
      faq: [
        { q: 'Gardez-vous les chats ?', a: 'Oui, uniquement à domicile (cat sitting) : les chats ne sont pas pris en pension.' },
        { q: 'Combien de temps dure une visite ?', a: 'De 40 à 60 minutes, de façon individuelle.' },
        {
          q: 'Combien coûte une visite ?',
          a: '{visitPrice} par passage, pour un chien comme pour un chat. {visitSurcharge}',
        },
        { q: 'Proposez-vous des forfaits pour des visites régulières ?', a: 'Oui, les abonnements et forfaits réguliers sont proposés sur demande, sur devis.' },
        { q: 'Où intervenez-vous ?', a: 'À Saint-Jean (31240) et dans la métropole toulousaine.' },
      ],
    },
    education: {
      slug: 'education-canine-toulouse',
      title: 'Éducation canine & comportement, Toulouse | PawZenTopia',
      description: 'Éducation canine à Saint-Jean (31240), près de Toulouse : rencontre gratuite, bilan comportemental, séances individuelles dès {sessionPrice} et packs.',
      h1: 'Éducation canine à Saint-Jean, près de Toulouse',
      name: 'Éducation canine',
      serviceType: 'Éducation canine et comportement',
      photo: 'training',
      intro: [
        'Votre chien a besoin d’apprendre, de mieux vivre avec les autres ou de retrouver son équilibre ? PawZenTopia propose un accompagnement d’éducation canine à Saint-Jean (31240), pour les chiens de Toulouse et de sa métropole.',
      ],
      sections: [
        {
          h2: 'Une approche patiente, fondée sur l’écoute',
          p: [
            'Chaque chien est accueilli comme un individu. L’accompagnement est patient, fondé sur l’écoute et la confiance : on prend le temps de comprendre son caractère, son rythme et ce qui le rassure.',
          ],
        },
        {
          h2: 'Une rencontre gratuite pour commencer',
          p: [
            'Avant tout engagement, une rencontre préalable gratuite et sans engagement, de 25 minutes maximum, permet de faire connaissance et de parler de votre chien.',
          ],
        },
        {
          h2: 'Le bilan comportemental',
          p: [
            'Le bilan comportemental dure 1 h 30. Il permet de comprendre votre chien et de choisir l’accompagnement adapté. Il peut se faire à votre domicile quand le problème concerne le quotidien à la maison.',
          ],
        },
        {
          h2: 'Des séances individuelles, en priorité à l’extérieur',
          p: [
            'Les séances d’éducation individuelles ont lieu en priorité à l’extérieur, dans des lieux sécurisés. Pour démarrer un accompagnement après le bilan, comptez au minimum 3 séances : des packs de 3, 5 et 8 séances sont proposés.',
          ],
        },
        { h2: 'Tarifs de l’éducation canine', price: 'training' },
      ],
      faq: [
        { q: 'La première rencontre est-elle payante ?', a: 'Non. La rencontre préalable est gratuite et sans engagement ; elle dure 25 minutes maximum.' },
        { q: 'Combien coûte le bilan comportemental ?', a: 'Le bilan comportemental coûte {assessmentPrice} et dure 1 h 30.' },
        { q: 'Combien de séances faut-il ?', a: 'Au minimum 3 séances pour démarrer un accompagnement après le bilan. Packs de 3 séances ({pack3Price}), 5 séances ({pack5Price}) ou 8 séances ({pack8Price}).' },
        { q: 'Où ont lieu les séances ?', a: 'En priorité à l’extérieur, dans des lieux sécurisés. L’évaluation peut se faire à votre domicile quand le problème concerne le quotidien à la maison.' },
        { q: 'Et après la fin des séances ?', a: 'Vous pouvez me recontacter à tout moment pour poser une question par message, gratuitement. Si votre chien a besoin d’une nouvelle analyse ou de reprendre des séances, nous le ferons ensemble.' },
        { q: 'Proposez-vous une crèche éducative ?', a: 'Oui, sur devis, selon la situation. La [[creche|crèche canine]] classique, elle, est une garde de jour sans éducation.' },
        { q: 'Comment commencer ?', a: 'Remplissez le questionnaire de pré-réservation en choisissant « Éducation » : il s’ouvre ensuite dans WhatsApp pour l’envoyer.' },
      ],
    },
  },
};

export default fr;
