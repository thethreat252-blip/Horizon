// Catalogue des films, séries et épisodes
const films = [
  {
    id: 'interstellar',
    title: 'Interstellar',
    year: 2014,
    type: 'Film',
    genre: 'Science-fiction',
    duration: '169 min',
    director: 'Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    summary: 'Une équipe d’explorateurs traverse un trou de ver à la recherche d’un avenir pour l’humanité.',
    tone: '#a87945'
  },
  {
    id: 'inception',
    title: 'Inception',
    year: 2010,
    type: 'Film',
    genre: 'Science-fiction',
    duration: '148 min',
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Tom Hardy'],
    summary: 'Un spécialiste de l’infiltration des rêves accepte une mission qui consiste à implanter une idée.',
    tone: '#3e718e'
  },
  {
    id: 'pulp-fiction',
    title: 'Pulp Fiction',
    year: 1994,
    type: 'Film',
    genre: 'Crime',
    duration: '154 min',
    director: 'Quentin Tarantino',
    cast: ['John Travolta', 'Samuel L. Jackson', 'Uma Thurman'],
    summary: 'Des destins criminels s’entrecroisent à Los Angeles dans un récit non linéaire.',
    tone: '#a03829'
  },
  {
    id: 'les-bronzes',
    title: 'Les Bronzés',
    year: 1978,
    type: 'Film',
    genre: 'Comédie',
    duration: '98 min',
    director: 'Patrice Leconte',
    cast: ['Christian Clavier', 'Gérard Jugnot', 'Thierry Lhermitte', 'Michel Blanc'],
    summary: 'Des vacanciers se retrouvent dans un club de vacances en Côte d’Ivoire.',
    tone: '#c08c32'
  },
  {
    id: 'dark',
    title: 'Dark',
    year: 2017,
    type: 'Série',
    genre: 'Science-fiction',
    duration: '3 saisons',
    director: 'Baran bo Odar',
    cast: ['Louis Hofmann', 'Lisa Vicari', 'Andreas Pietschmann'],
    summary: 'La disparition d’un enfant révèle les secrets de quatre familles dans une petite ville allemande.',
    tone: '#52664a'
  },
  {
    id: 'the-dark-knight',
    title: 'The Dark Knight',
    year: 2008,
    type: 'Film',
    genre: 'Action',
    duration: '152 min',
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Michael Caine'],
    summary: 'Batman affronte le Joker, qui plonge Gotham dans le chaos.',
    tone: '#43536b'
  },
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    year: 2023,
    type: 'Film',
    genre: 'Biographie',
    duration: '180 min',
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
    summary: 'Le parcours du physicien J. Robert Oppenheimer et les conséquences de son travail.',
    tone: '#d35f24'
  },
  {
    id: 'dunkirk',
    title: 'Dunkerque',
    year: 2017,
    type: 'Film',
    genre: 'Guerre',
    duration: '106 min',
    director: 'Christopher Nolan',
    cast: ['Tom Hardy', 'Cillian Murphy', 'Mark Rylance'],
    summary: 'L’évacuation de soldats alliés depuis les plages de Dunkerque en 1940.',
    tone: '#507780'
  },
  {
    id: 'dark-01',
    title: 'Secrets',
    year: 2017,
    type: 'Épisode',
    genre: 'Science-fiction',
    duration: '52 min',
    director: 'Baran bo Odar',
    cast: ['Louis Hofmann', 'Lisa Vicari'],
    summary: 'Premier épisode de Dark : une disparition trouble la ville de Winden.',
    tone: '#38534c',
    parent: 'dark'
  }
];
films.push(
{
  id: 'bronzes-ski',
  title: 'Les Bronzés font du ski',
  year: 1979,
  type: 'Film',
  genre: 'Comédie',
  duration: '87 min',
  director: 'Patrice Leconte',
  cast: ['Christian Clavier', 'Gérard Jugnot', 'Thierry Lhermitte', 'Michel Blanc'],
  summary: 'Les amis du club de vacances se retrouvent aux sports d’hiver.',
  tone: '#607d8b'
},
{
  id: 'batman-begins',
  title: 'Batman Begins',
  year: 2005,
  type: 'Film',
  genre: 'Action',
  duration: '140 min',
  director: 'Christopher Nolan',
  cast: ['Christian Bale', 'Michael Caine', 'Cillian Murphy'],
  summary: 'Bruce Wayne devient Batman pour défendre Gotham.',
  tone: '#635143'
},
{
  id: 'jackie-brown',
  title: 'Jackie Brown',
  year: 1997,
  type: 'Film',
  genre: 'Crime',
  duration: '154 min',
  director: 'Quentin Tarantino',
  cast: ['Pam Grier', 'Samuel L. Jackson', 'Robert De Niro'],
  summary: 'Une hôtesse de l’air tente de déjouer les plans de trafiquants et de policiers.',
  tone: '#975e36'
},
{
  id: 'dark-02',
  title: 'Mensonges',
  year: 2017,
  type: 'Épisode',
  genre: 'Science-fiction',
  duration: '44 min',
  director: 'Baran bo Odar',
  cast: ['Louis Hofmann', 'Lisa Vicari'],
  summary: 'L’enquête sur les disparitions se poursuit à Winden.',
  tone: '#485e55',
  parent: 'dark'
});
// Années de naissance connues
const birthYears = {
  'Christopher Nolan': 1970,
  'Matthew McConaughey': 1969,
  'Anne Hathaway': 1982,
  'Jessica Chastain': 1977,
  'Leonardo DiCaprio': 1974,
  'Joseph Gordon-Levitt': 1981,
  'Tom Hardy': 1977,
  'Quentin Tarantino': 1963,
  'John Travolta': 1954,
  'Samuel L. Jackson': 1948,
  'Uma Thurman': 1970,
  'Patrice Leconte': 1947,
  'Christian Clavier': 1952,
  'Gérard Jugnot': 1951,
  'Thierry Lhermitte': 1952,
  'Michel Blanc': 1952,
  'Baran bo Odar': 1978,
  'Louis Hofmann': 1997,
  'Lisa Vicari': 1997,
  'Andreas Pietschmann': 1969,
  'Christian Bale': 1974,
  'Heath Ledger': 1979,
  'Michael Caine': 1933,
  'Cillian Murphy': 1976,
  'Emily Blunt': 1983,
  'Matt Damon': 1970,
  'Mark Rylance': 1960,
  'Pam Grier': 1949,
  'Robert De Niro': 1943
};
// Personnes et filmographies du catalogue
const people = [...new Set(films.flatMap(f => [f.director, ...f.cast]))].sort((a, b) => a.localeCompare(b, 'fr'));
const works = p => films.filter(f => f.director===p||f.cast.includes(p));
// Relevés publics indicatifs conservés localement ; les votes sont arrondis.
// Aucun appel API. Les valeurs absentes restent inconnues.
// Notes et nombres de votes relevés
const localRatings = {
  'interstellar': [8.7, 2600000, 'tt0816692'],
  'inception': [8.8, 2900000, 'tt1375666'],
  'the-dark-knight': [9.1, 3300000, 'tt0468569'],
  'dark': [8.7, 571000, 'tt5753856'],
  'oppenheimer': [8.2, 1100000, 'tt15398776'],
  'batman-begins': [8.2, 1800000, 'tt0372784'],
  'dunkirk': [7.8, 835000, 'tt5013056'],
  'les-bronzes': [6.7, 8700, 'tt0077276'],
  'pulp-fiction': [8.8, 2500000, 'tt0110912'],
  'jackie-brown': [7.5, 410000, 'tt0119396'],
  'bronzes-ski': [7.4, 10400, 'tt0078907'],
  'dark-01': [8.2, 21800, ''],
  'dark-02': [8.1, 21200, '']
};
for(const f of films) {
  const r = localRatings[f.id];
  if(r) {
    [f.rating, f.votes, f.reference] = r;
  }
}

// Informations complémentaires enregistrées localement.
// Informations complémentaires sur les titres
const details = {
  'interstellar': ['États-Unis / Royaume-Uni', 'Anglais', 2014],
  'inception': ['États-Unis / Royaume-Uni', 'Anglais', 2010],
  'pulp-fiction': ['États-Unis', 'Anglais', 1994],
  'les-bronzes': ['France', 'Français', 1978],
  'dark': ['Allemagne', 'Allemand', 2020],
  'the-dark-knight': ['États-Unis / Royaume-Uni', 'Anglais', 2008],
  'oppenheimer': ['États-Unis / Royaume-Uni', 'Anglais', 2023],
  'dunkirk': ['Royaume-Uni / États-Unis / France / Pays-Bas', 'Anglais', 2017],
  'bronzes-ski': ['France', 'Français', 1979],
  'batman-begins': ['États-Unis / Royaume-Uni', 'Anglais', 2005],
  'jackie-brown': ['États-Unis', 'Anglais', 1997],
  'dark-01': ['Allemagne', 'Allemand', 2017],
  'dark-02': ['Allemagne', 'Allemand', 2017]
};
for(const f of films) {
  [f.country, f.language, f.endYear] = details[f.id];
}
Object.assign(films.find(f => f.id==='dark'), {
  seasons: 3,
  episodeCount: 26,
  creators: 'Baran bo Odar et Jantje Friese'
});
Object.assign(films.find(f => f.id==='dark-01'), {
  season: 1,
  episode: 1
});
Object.assign(films.find(f => f.id==='dark-02'), {
  season: 1,
  episode: 2
});
