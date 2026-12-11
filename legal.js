// Scores des critiques et liens vers leurs sources
const HORIZON_CRITICS = {
  interstellar: {
    rt: {
      score: 73,
      url: 'https://www.rottentomatoes.com/m/interstellar_2014'
    },
    mc: {
      score: 74,
      url: 'https://www.metacritic.com/movie/interstellar/'
    }
  },
  inception: {
    rt: {
      score: 86,
      url: 'https://www.rottentomatoes.com/m/inception'
    }
  },
  oppenheimer: {
    rt: {
      score: 93,
      url: 'https://www.rottentomatoes.com/m/oppenheimer_2023'
    }
  }
};
// Textes des pages d’information du site
const HORIZON_LEGAL = {
  mentions: {
    title: 'Mentions légales',
    subtitle: 'Informations sur Horizon',
    sections: [
      ['Édition', '<p>Horizon est un prototype pédagogique de découverte cinématographique réalisé par Hugo Ribeiro, Adam Benelcadi, Ali Ouahabi et Achour Hamou Yahia à l’IUT de Villetaneuse, Université Sorbonne Paris Nord.</p><p>Les coordonnées de l’éditeur responsable et de l’hébergeur devront être complétées avant une publication officielle. Ce prototype ne constitue pas un service commercial.</p>'],
      ['Hébergement', '<p>Le site est actuellement constitué de fichiers statiques. La solution d’hébergement sera déterminée lors de la mise en place de la version finale du site. Les informations relatives à l’hébergeur seront alors précisées.</p>'],
      ['Propriété intellectuelle', '<p>Les affiches, vidéos, données et marques de tiers demeurent soumis aux droits de leurs titulaires. La présence d’un contenu ne signifie pas que Horizon détient une licence de republication. Consultez les <a href="#sources">sources et crédits</a>.</p>']
    ]
  },
  conditions: {
    title: 'Conditions d’utilisation',
    subtitle: 'Utiliser Horizon',
    sections: [
      ['Objet', '<p>Horizon permet de consulter des fiches, rechercher et comparer des œuvres et explorer leurs relations. Il ne propose pas le visionnage des films complets.</p>'],
      ['Données et disponibilité', '<p>Le catalogue de démonstration est limité et ses données sont enregistrées localement. Les notes peuvent évoluer sur les sites sources ; certaines informations sont absentes. Les vidéos et images externes peuvent être indisponibles.</p>'],
      ['Utilisation des contenus', '<p>Respectez les droits des titulaires et les conditions des plateformes externes. La consultation du prototype ne confère aucun droit de reproduction ou de redistribution des contenus tiers.</p>'],
      ['Ma liste', '<p>La sélection est personnelle et conservée dans le navigateur, sans compte ni synchronisation entre appareils.</p>']
    ]
  },
  sources: {
    title: 'Sources et crédits',
    subtitle: 'Origine des informations et droits associés',
    sections: [
      ['IMDb — données principales', '<p>Les fiches et évaluations du public s’appuient notamment sur des relevés locaux de données cinématographiques. Le projet final prévoit l’utilisation des fichiers officiels IMDb. Les conditions standard limitent leur réutilisation et leur republication ; des droits supplémentaires sont à obtenir pour une exploitation publique dépassant ces conditions.</p><p><a href="https://www.imdb.com/interfaces/">Jeux de données IMDb</a> · <a href="https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX">Conditions de réutilisation</a></p><p>Formule d’attribution prévue par IMDb : « Information courtesy of IMDb (https://www.imdb.com). Used with permission. » Cette formule ne constitue pas une attestation d’autorisation obtenue par Horizon.</p>'],
      ['TMDb — enrichissement visuel', '<p>Certains visuels sont chargés depuis TMDb. L’API TMDb est prévue pour les affiches, synopsis et références vidéo, mais n’est pas utilisée dans ce prototype. L’attribution et les droits des contenus doivent être respectés ; l’usage commercial et la conservation des données devront être encadrés conformément aux conditions applicables.</p><p><a href="https://www.themoviedb.org/">The Movie Database</a> · <a href="https://www.themoviedb.org/api-terms-of-use">Conditions API</a></p><p>Horizon n’est ni approuvé ni certifié par TMDb. L’attribution officielle et le logo devront être intégrés selon les conditions de la licence effectivement utilisée.</p>'],
      ['OMDb — évaluations critiques', '<p>OMDb est une source complémentaire envisagée pour les scores Rotten Tomatoes et Metacritic. Aucun appel OMDb n’est réalisé actuellement. Les scores disponibles dans ce prototype ont été relevés directement sur les sources critiques et sont liés à celles-ci. Les licences et les conditions des fournisseurs devront être vérifiées avant agrégation.</p><p><a href="https://www.omdbapi.com/">OMDb</a> · <a href="https://www.rottentomatoes.com/">Rotten Tomatoes</a> · <a href="https://www.metacritic.com/">Metacritic</a></p>'],
      ['Cadre pédagogique', '<p>La conception anticipe des autorisations plus étendues qui n’ont pas été obtenues. Une diffusion publique ou commerciale nécessite de vérifier les droits et, le cas échéant, de remplacer les contenus ou d’obtenir les licences requises.</p>']
    ]
  },
  confidentialite: {
    title: 'Confidentialité',
    subtitle: 'Vos données et vos choix',
    sections: [
      ['Sans compte utilisateur', '<p>Le prototype ne demande ni inscription, ni adresse électronique, ni mot de passe, et ne comporte pas de formulaire de contact.</p>'],
      ['Stockage local', '<p>La rubrique « Ma liste » vous permet de conserver vos films et séries préférés directement dans votre navigateur, sans créer de compte. Votre sélection reste accessible sur le même navigateur et n’est pas synchronisée avec d’autres appareils. Vous pouvez retirer vos favoris à tout moment.</p>'],
      ['Services externes', '<p>Les images, bibliothèques et lecteurs vidéo sont chargés auprès de services tiers. Ces requêtes peuvent communiquer des informations techniques, notamment votre adresse IP, à leurs fournisseurs. Le lecteur vidéo n’est chargé qu’à la demande. L’hébergeur peut également conserver des journaux techniques selon ses propres conditions.</p>'],
      ['Version finale', '<p>Notre politique de confidentialité pourra évoluer avec le développement de Horizon afin de garantir une utilisation transparente et responsable des données, dans le respect de la réglementation applicable.</p>']
    ]
  },
  securite: {
    title: 'Sécurité',
    subtitle: 'Nos engagements pour une navigation sécurisée',
    sections: [
      ['Nos principes de sécurité', '<p>Horizon repose sur quatre principes essentiels : la confidentialité, l’intégrité, la disponibilité et la traçabilité des données.</p>'],
      ['Protection des utilisateurs', '<p>Horizon privilégie une navigation respectueuse de la vie privée et limite la collecte des informations personnelles.</p>'],
      ['Sécurité de la plateforme', '<p>La sécurité fait partie intégrante de la conception de Horizon. Des mesures de protection adaptées seront mises en place pour garantir une navigation fiable et protéger les données.</p>'],
      ['Évolution et engagements', '<p>Les dispositifs de sécurité seront renforcés et détaillés lors du développement de la version finale de Horizon, afin de garantir un environnement fiable et sécurisé.</p>']
    ]
  }
};
