import type { ServiceDictionary } from './types';

const en: ServiceDictionary = {
  ui: {
    breadcrumbHome: 'Home',
    faq: 'Frequently asked questions',
    others: 'Our other services',
    more: 'Learn more →',
    servicesTitle: 'Our services',
    ctaTitle: 'Let’s talk about your companion.',
    ctaText: 'Fill in the pre-booking questionnaire: it then opens in WhatsApp, and Marianna will get back to you.',
  },
  pages: {
    pension: {
      slug: 'dog-boarding-toulouse',
      title: 'Family dog boarding in Saint-Jean, Toulouse | PawZenTopia',
      description:
        'Family dog boarding in Saint-Jean (31240), near Toulouse: a warm alternative to a dog hotel, from €{boardingMin} to €{boardingMax} per night depending on size.',
      h1: 'Family dog boarding in Saint-Jean, near Toulouse',
      name: 'Family dog boarding',
      serviceType: 'Dog boarding',
      photo: 'familyCare',
      intro: [
        'Going away for a few days and looking for dog care you can trust? PawZenTopia offers family dog boarding in Saint-Jean (31240), for dogs from all over the Toulouse metropolitan area.',
        'Rather than a dog hotel, it is warm home boarding where your companion keeps their bearings.',
      ],
      sections: [
        {
          h2: 'Small-scale boarding, just like home',
          p: [
            'Every dog is welcomed as an individual. Marianna takes the time to understand their personality, their rhythm and what reassures them, so the stay goes smoothly.',
            'Boarding is overnight, depending on availability. For daytime care without a night, see our [[creche|dog day care]].',
          ],
        },
        { h2: 'Dog boarding prices', price: 'boarding' },
        { h2: 'Cleaning & grooming', price: 'grooming' },
        {
          h2: 'How to book',
          p: [
            'Fill in the pre-booking questionnaire (dates, your dog’s size and habits): it then opens in WhatsApp so you can send it. Book at least 10 days in advance; a 24-hour trial day is required before the first stay. We speak French, English and Turkish.',
          ],
        },
        {
          h2: 'Area served',
          p: ['PawZenTopia is based in Saint-Jean (31240) and welcomes dogs from Toulouse and the Toulouse metropolitan area.'],
        },
      ],
      faq: [
        {
          q: 'How much is a night of dog boarding?',
          a: 'From €{boardingMin} to €{boardingMax} per day or per night, depending on your dog’s size (see the table above).',
        },
        { q: 'Is there an offer for long stays?', a: '{boardingOffer}' },
        { q: 'Do you board cats?', a: 'No. Cats are not boarded: we look after them at home only, with [[petSitting|cat sitting]].' },
        {
          q: 'Does boarding include training?',
          a: 'No, boarding is care without training. For work on behaviour, see [[education|dog training]].',
        },
        { q: 'Is a trial day required?', a: 'Yes. A paid 24-hour trial day is required before any first stay: your size’s price minus €10 ({trialPrice}).' },
        { q: 'How far in advance should I book?', a: 'At least 10 days in advance. There is no last-minute boarding.' },
        { q: 'How do I book?', a: 'By filling in the pre-booking questionnaire, which then opens in WhatsApp so you can send it.' },
      ],
    },
    creche: {
      slug: 'dog-day-care-toulouse',
      title: 'Dog day care in Saint-Jean, Toulouse | PawZenTopia',
      description:
        'Dog day care in Saint-Jean (31240), near Toulouse: daytime care for your dog, without training, from €{boardingMin} to €{boardingMax} per day depending on size.',
      h1: 'Dog day care in Saint-Jean, near Toulouse',
      name: 'Dog day care',
      serviceType: 'Dog day care',
      photo: 'approach',
      intro: [
        'Your dog doesn’t like staying alone all day? PawZenTopia’s dog day care in Saint-Jean (31240) lets your companion spend the day in company, at their own pace, and you pick them up in the evening.',
      ],
      sections: [
        {
          h2: 'Daytime care, without training',
          p: [
            'Day care is simple daytime care: company, attention and playtime, with no training programme. Every dog is welcomed as an individual, respecting their personality and rhythm.',
            'If your dog needs work on their behaviour, [[education|dog training]] is offered separately, starting with an initial behavioural assessment.',
          ],
        },
        { h2: 'Dog day care prices', price: 'boarding' },
        { h2: 'Cleaning & grooming', price: 'grooming' },
        {
          h2: 'Who is it for?',
          p: [
            'For owners in Saint-Jean, Toulouse and the Toulouse metropolitan area who work or are away for the day, and for dogs who prefer company to being alone.',
          ],
        },
        {
          h2: 'How does it work?',
          p: [
            'Fill in the pre-booking questionnaire (days needed, your dog’s size and habits): it then opens in WhatsApp so you can send it. Book at least 10 days in advance; a 24-hour trial day is required before the first day.',
          ],
        },
      ],
      faq: [
        { q: 'How much is a day of day care?', a: 'From €{boardingMin} to €{boardingMax} per day, depending on your dog’s size.' },
        { q: 'Can my dog also stay overnight?', a: 'Yes, in [[pension|family boarding]] (overnight), depending on availability and at the same price per night.' },
        { q: 'Is there a package?', a: 'Yes: the 12-day day-care pack gives {crechePackPercent}% off the total.' },
        { q: 'Is a trial day required?', a: 'Yes, a paid 24-hour trial day is required before the first visit ({trialPrice}).' },
        { q: 'Does day care include training?', a: 'No. Day care is daytime care without training; [[education|educational day care]] is possible on quote.' },
        { q: 'Do you take cats?', a: 'No, cats are looked after at home only, with [[petSitting|cat sitting]].' },
      ],
    },
    petSitting: {
      slug: 'pet-sitting-toulouse',
      title: 'Pet sitting & cat sitting at home, Toulouse | PawZenTopia',
      description:
        'Pet sitting at home in Saint-Jean and Toulouse: dog sitting with a walk and cat sitting, 40–60 minute visits, {visitPrice} per visit.',
      h1: 'Pet sitting at home in Saint-Jean and Toulouse',
      name: 'Pet sitting at home',
      serviceType: 'Pet sitting at home (dog sitting, dog walking, cat sitting)',
      photo: 'visits',
      intro: [
        'Is your pet calmer at home? With pet sitting, PawZenTopia comes to them. Marianna offers home pet care in Saint-Jean (31240) and the Toulouse metropolitan area: individual 40–60 minute visits, for dogs and cats alike.',
      ],
      sections: [
        {
          h2: 'Dog sitting and walks',
          p: [
            'During the visit, your dog enjoys a 40–60 minute walk (dog walking), care and attentive company.',
          ],
        },
        {
          h2: 'Cat sitting at your home',
          p: [
            'Cats are not boarded: cat sitting takes place at your home only. Each visit includes litter, food, cuddles or play and 40–60 minutes of company.',
          ],
        },
        { h2: 'Pet sitting prices', price: 'visits' },
        {
          h2: 'A last-minute solution',
          p: [
            'Boarding does not accept last-minute requests. If you have no other solution, I can come and look after your dog at your home: meals, walks and needs. Your dog must be able to stay alone at night at home.',
          ],
        },
        {
          h2: 'How to book',
          p: [
            'Fill in the pre-booking questionnaire: it then opens in WhatsApp so you can send it with your dates, your pet and your town. For regular visits, subscriptions and packages are available on request.',
          ],
        },
      ],
      faq: [
        { q: 'Do you look after cats?', a: 'Yes, at home only (cat sitting): cats are not boarded.' },
        { q: 'How long is a visit?', a: '40 to 60 minutes, one-to-one.' },
        { q: 'How much is a visit?', a: '{visitPrice} per visit, for a dog or a cat. {visitSurcharge}' },
        { q: 'Do you offer packages for regular visits?', a: 'Yes, subscriptions and regular packages are available on request, on quote.' },
        { q: 'Where do you work?', a: 'In Saint-Jean (31240) and the Toulouse metropolitan area.' },
      ],
    },
    education: {
      slug: 'dog-training-toulouse',
      title: 'Dog training & behaviour in Toulouse | PawZenTopia',
      description: 'Dog training in Saint-Jean (31240), near Toulouse: free introductory meeting, behavioural assessment, one-to-one sessions from {sessionPrice} and packs.',
      h1: 'Dog training in Saint-Jean, near Toulouse',
      name: 'Dog training',
      serviceType: 'Dog training and behaviour',
      photo: 'training',
      intro: [
        'Does your dog need to learn, get along better with others or regain their balance? PawZenTopia offers dog training in Saint-Jean (31240), for dogs from Toulouse and its metropolitan area.',
      ],
      sections: [
        {
          h2: 'A patient approach built on listening',
          p: [
            'Every dog is welcomed as an individual. The guidance is patient, built on listening and trust: we take the time to understand their personality, their rhythm and what reassures them.',
          ],
        },
        {
          h2: 'A free meeting to start',
          p: [
            'Before any commitment, a free, no-commitment introductory meeting of up to 25 minutes lets us get to know each other and talk about your dog.',
          ],
        },
        {
          h2: 'The behavioural assessment',
          p: [
            'The behavioural assessment lasts 1 h 30. It helps us understand your dog and choose the right support. It can take place at your home when the problem concerns everyday life in the house.',
          ],
        },
        {
          h2: 'One-to-one sessions, mainly outdoors',
          p: [
            'One-to-one training sessions take place mainly outdoors, in safe places. To start a programme after the assessment, plan at least 3 sessions: packs of 3, 5 and 8 sessions are available.',
          ],
        },
        { h2: 'Dog training prices', price: 'training' },
      ],
      faq: [
        { q: 'Is the first meeting paid?', a: 'No. The introductory meeting is free and without commitment; it lasts up to 25 minutes.' },
        { q: 'How much is the behavioural assessment?', a: 'The behavioural assessment costs {assessmentPrice} and lasts 1 h 30.' },
        { q: 'How many sessions are needed?', a: 'At least 3 sessions to start a programme after the assessment. Packs of 3 sessions ({pack3Price}), 5 sessions ({pack5Price}) or 8 sessions ({pack8Price}).' },
        { q: 'Where do the sessions take place?', a: 'Mainly outdoors, in safe places. The assessment can take place at your home when the problem concerns everyday life in the house.' },
        { q: 'What about after the sessions?', a: 'You can contact me at any time with a question by message, free of charge. If your dog needs a new assessment or more sessions, we will do it together.' },
        { q: 'Do you offer educational day care?', a: 'Yes, on quote, depending on the situation. Standard [[creche|dog day care]] is daytime care without training.' },
        { q: 'How do I start?', a: 'Fill in the pre-booking questionnaire and choose “Training”: it then opens in WhatsApp so you can send it.' },
      ],
    },
  },
};

export default en;
