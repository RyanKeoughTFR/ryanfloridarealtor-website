// Single source of truth for names, contact details and compliance text.
// Florida rule 61J2-10.025: the brokerage's LICENSED name must appear on every ad,
// and on websites it must sit next to every point of contact. Change it here only.

export const brokerage = {
  // TODO(Ryan): confirm the exact licensed name on DBPR (e.g. with or without "LLC").
  licensedName: 'True Floridian Realty',
  tagline: 'True experience that moves you.',
  mission:
    'To create true connections that inspire, support, and serve our clients, colleagues, and community through real estate.',
  office: {
    street: '100 NE 5th Ave',
    city: 'Delray Beach',
    region: 'FL',
    postalCode: '33483',
  },
  phone: '561-266-3119',
  website: 'https://truefloridianrealty.com',
};

export const agent = {
  // TODO(Ryan): confirm the name exactly as registered with the Florida Real Estate Commission.
  name: 'Ryan Keough',
  title: 'Broker Associate',
  phone: '352-359-0868',
  email: 'RyanKeoughTFR@gmail.com',
  since: 2012,
  brokerSince: 2018,
};

export const site = {
  url: 'https://www.ryanfloridarealtor.com',
  name: 'Ryan Keough, Broker Associate | True Floridian Realty',
  serviceArea: 'Broward and Palm Beach counties and parts of Miami-Dade, Florida',
  // TODO(Ryan): add profile links.
  social: [] as { label: string; href: string }[],
};

export const disclaimers = [
  'Information deemed reliable but not guaranteed.',
  'General information, not appraisal, legal or financial advice.',
];

export const fairHousingStatement =
  'We are pledged to the letter and spirit of U.S. policy for the achievement of equal housing opportunity throughout the Nation. We encourage and support an affirmative advertising and marketing program in which there are no barriers to obtaining housing because of race, color, religion, sex, handicap, familial status, or national origin.';
