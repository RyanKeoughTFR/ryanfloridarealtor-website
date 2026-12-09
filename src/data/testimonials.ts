// Approved for public use by Ryan (AI Brain, Dec 4, 2026). Quote word for word.
// Shorten only with an ellipsis. First names only.
export type Testimonial = { name: string; role?: string; quote: string; short?: string };

export const testimonials: Testimonial[] = [
  {
    name: 'Roy',
    role: 'Seller',
    quote:
      'I signed with Ryan after dealing with two completely unprofessional real estate agents who wasted eight months of my time with no results. Once Ryan took over I was under contract in less than a week and the sale was finalized in 31 days. I was amazed at his level of professionalism, knowledge, and over all courtesy towards myself.',
    short:
      'Once Ryan took over I was under contract in less than a week and the sale was finalized in 31 days.',
  },
  {
    // TODO(Ryan): the full quote names Noelle. Until confirmed, only the Ryan-specific part is used.
    name: 'Ama & Errol',
    role: 'Sellers',
    quote:
      '… He was responsible for taking pictures of the home for listing on the MLS. The end product was like no other – absolutely amazing! …',
    short:
      'He was responsible for taking pictures of the home for listing on the MLS. The end product was like no other – absolutely amazing!',
  },
  {
    name: 'Dominick',
    role: 'First-time buyer',
    quote:
      'Ryan was absolutely amazing from start to finish in my “first home buying” process!! Right away there was a sense of compassion and commitment that i had never received from a realtor before. He really wanted to make my wife and I feel good and comfortable all the way through. When we finally found a home, he fought for us and was able to negotiate a great deal, as well as fight on receiving credits for items the inspector found. He was there with us to the very last minute and it was an experience i will never forget. I would recommend Ryan a million times over and i have already been telling all my friends and family if they need anybody, to go through him!',
    short:
      'When we finally found a home, he fought for us and was able to negotiate a great deal, as well as fight on receiving credits for items the inspector found.',
  },
  {
    name: 'Vilma & Emilio',
    quote:
      "Ryan was our second realtor and he was wonderful! We would recommend him highly to family, friends and anyone interested in a professional, knowledgeable, and courteous realtor. We trusted him because he was working for our benefit and kept us abreast of any changes. He was always available to talk to us and address any concerns we had in a calm and positive manner. The personal service was outstanding! If Ryan was present, we didn't have to worry.",
  },
  {
    name: 'Christine & Jeremy',
    quote:
      "Ryan is a 5 star agent. You can tell that it's not just a job for him. He enjoys helping people achieve their dreams. He tells is like it is, he is trustworthy, and honest. When Ryan worked with us, we were never rushed when we felt we needed more time. He created more time if we needed it. I don't know how he does it, but he does. He provides the facts and won't budge on anything until he gets what is right. He has many skills that help make any experience run smoothly. I knew that whole time that no matter what, Ryan had it handled. I never had to stress about him or what he was doing next. He communicates effectively and is assertive. He molds to whatever type of realtor YOU need. If you want someone who will work for you, with you, and get it done all while being a pleasure to be around and talk to, then Ryan is the one to choose. He's an experience you must have. He's unlike anyone else! Thank you, Ryan!",
  },
  {
    name: 'Bob & Antoinette',
    role: 'Buyers',
    quote:
      "I want to take the time to appreciate Ryan for all his hard work and endless efforts in helping us find the home we thought was impossible to find. We are aware the task in which we hired Ryan to complete was a complicated task, however Ryan's expertise, patience, and attention to detail made our journey seamless. With his intelligence and effective role he has set an example of leadership and professionalism in our service industry. Its really commendable to see how Ryan organized his time and inspired his counterparts to move forward on processes to achieve our goals and deadlines. I would highly recommend Ryan without any hesitation.",
  },
  {
    name: 'Dorian',
    role: 'First-time buyer',
    quote:
      "Ryan is extremely professional and works hard to help you find your dream home! I love my new place and wouldn't have found it without him. He was there every step of the way and was very prompt at responding to my inquiries. This was my first home purchase and I couldn't have done it without him!",
  },
  {
    name: 'Chris',
    quote:
      "Ryan was a true pleasure to work with, he is fantastic at what he does and is with you every step of the way! I'll never use another realtor as long as he's in business!",
  },
];
