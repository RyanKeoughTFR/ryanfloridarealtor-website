// Area pages describe PLACES, never people (Fair Housing). Every fact here links to a source.
// Do not add words like "family-friendly", "safe", "exclusive", school ratings, or anything
// about who lives in an area. Run `npm run check:compliance` after edits.

export type Area = {
  slug: string;
  name: string;
  county: string;
  intro: string;
  housing: string;
  amenities: { name: string; detail: string }[];
  links: { label: string; href: string }[];
  sources: { label: string; href: string }[];
  // TODO(Ryan): add your own first-hand notes about selling and buying here.
  ryanNote?: string;
};

export const areas: Area[] = [
  {
    slug: 'coconut-creek',
    name: 'Coconut Creek',
    county: 'Broward County',
    intro:
      'Coconut Creek is in north Broward County, between Pompano Beach and Parkland. It is the city where Ryan has handled many of his recent sales.',
    housing:
      'Housing includes single-family homes, townhomes and condominiums, many within planned communities with homeowners associations.',
    amenities: [
      {
        name: 'Butterfly World',
        detail: 'A butterfly park and aviary inside Tradewinds Park, listed by the city as a local attraction.',
      },
      {
        name: 'Windmill Park and Dog Park',
        detail: 'Dog park, tennis and pickleball courts, beach volleyball and outdoor fitness equipment.',
      },
      {
        name: 'Sabal Pines Park',
        detail: 'Ball fields, a hockey rink, tennis courts, a dog walk area and a nature preserve.',
      },
      {
        name: 'Winston Park and Nature Trail',
        detail: 'Jog and walk path, nature preserve, bird watching and lake views.',
      },
    ],
    links: [
      { label: 'City of Coconut Creek', href: 'https://www.coconutcreek.gov/' },
      { label: 'Broward County Public Schools', href: 'https://www.browardschools.com/' },
      { label: 'Broward County Property Appraiser', href: 'https://web.bcpa.net/' },
    ],
    sources: [
      {
        label: 'City of Coconut Creek: park locations and features',
        href: 'https://www.coconutcreek.gov/government/city-directory/parks-and-recreation/park-locations-hours-and-features',
      },
      { label: 'City of Coconut Creek: attractions', href: 'https://coconutcreek.gov/visiting/things-to-do' },
    ],
  },
  {
    slug: 'north-lauderdale',
    name: 'North Lauderdale',
    county: 'Broward County',
    intro: 'North Lauderdale is a Broward County city just west of Fort Lauderdale.',
    housing: 'Housing includes single-family homes, townhomes and condominiums.',
    amenities: [
      {
        name: 'Hampton Pines Park',
        detail:
          'A large lake for fishing and boating, kayak and paddleboat rentals, playgrounds, sand volleyball courts, a fitness and jogging trail, and rentable lakeside pavilions.',
      },
      { name: 'Galaxy Skateway', detail: 'A roller skating rink.' },
    ],
    links: [
      { label: 'City of North Lauderdale', href: 'https://www.nlauderdale.org/' },
      { label: 'Broward County Public Schools', href: 'https://www.browardschools.com/' },
      { label: 'Broward County Property Appraiser', href: 'https://web.bcpa.net/' },
    ],
    sources: [
      {
        label: 'Visit Lauderdale: North Lauderdale',
        href: 'https://www.visitlauderdale.com/beaches-and-beyond/cities-towns/north-lauderdale/',
      },
    ],
  },
  {
    slug: 'greenacres',
    name: 'Greenacres',
    county: 'Palm Beach County',
    intro:
      'Greenacres is a city in central Palm Beach County, west of Lake Worth Beach. Ryan has represented clients in communities here including River Bridge.',
    housing:
      'Housing includes single-family homes, townhomes, villas and condominiums, including homes in planned communities with homeowners associations.',
    amenities: [
      {
        name: 'Samuel J. Ferreri Community Park',
        detail:
          'Lighted tennis courts with pickleball lines, a racquetball court, a jogging path, a multi-use field, a StoryWalk and picnic pavilions.',
      },
      {
        name: 'Greenacres Freedom Park',
        detail: 'A lighted soccer field, pickleball court, jogging path, playground and picnic shelter.',
      },
      {
        name: 'Ira Van Bullock Park',
        detail: 'A lighted ballfield and basketball court, a multi-use field and picnic areas with grills.',
      },
    ],
    links: [
      { label: 'City of Greenacres', href: 'https://greenacresfl.gov/' },
      { label: 'School District of Palm Beach County', href: 'https://www.palmbeachschools.org/' },
      { label: 'Palm Beach County Property Appraiser', href: 'https://www.pbcgov.org/papa/' },
    ],
    sources: [{ label: 'City of Greenacres: park sites', href: 'https://greenacresfl.gov/leisure/parksites' }],
  },
];
