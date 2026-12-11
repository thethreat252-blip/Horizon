// Visuels promotionnels distants : TMDB et sources indiquées. Aucune clé API nécessaire.
// Affiches, images et bandes-annonces associées aux titres
const media = {
  'interstellar': {
    poster: 'gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    back: 'xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    video: '2LqzF5WauAw'
  },
  'inception': {
    poster: 'oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    back: 's3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    external: 'https://www.allocine.fr/video/player_gen_cmedia%3D18944758%26cfilm%3D143692.html'
  },
  'pulp-fiction': {
    poster: 'd5iIlFn5s0ImszYzBPb8JPIfbXD.jpg'
  },
  'les-bronzes': {
    poster: 'https://www.affiche-cine.com/images/thumb-1200x1600/2/37641609712511007566.jpg'
  },
  'dark': {
    poster: 'https://cloudfront-eu-central-1.images.arcpublishing.com/madsack/ZCJ2CKQCVAJF32DGCW4DQPLRDI.jpg',
    video: 'M4GIS5WoIIw'
  },
  'the-dark-knight': {
    poster: 'qJ2tW6WMUDux911r6m7haRef0WH.jpg'
  },
  'oppenheimer': {
    poster: 'ptpr0kGAckfQkJeJIt8st5dglvd.jpg',
    back: 'fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    video: 'bK6ldnjE3Y0'
  },
  'dunkirk': {
    poster: 'b4Oe15CGLL61Ped0RAS9JpqdmCt.jpg'
  },
  'bronzes-ski': {
    poster: 'https://fr.web.img2.acsta.net/pictures/17/01/17/16/24/593647.jpg'
  },
  'batman-begins': {
    poster: '8RW2runSEc34IwKN2D1aPcJd2UL.jpg',
    video: 'bkU7Cl2SSvI'
  },
  'jackie-brown': {
    poster: 'https://filmartgallery.com/cdn/shop/products/Jackie-Brown-Vintage-Movie-Poster-Original_1024x1024.jpg?v=1771937789'
  }
};

Object.assign(media['pulp-fiction'], {
  video: 'tGpTpVyI_OQ'
});
Object.assign(media['the-dark-knight'], {
  video: '_PZpmTj1Q8Q'
});
Object.assign(media['dunkirk'], {
  video: 'F-eMt3SrfFU'
});
Object.assign(media['jackie-brown'], {
  video: 'G7HkBDNZV7s'
});
Object.assign(media['les-bronzes'], {
  external: 'https://www.allocine.fr/video/player_gen_cmedia%3D19380136%26cfilm%3D9798.html'
});
Object.assign(media['bronzes-ski'], {
  external: 'https://www.allocine.fr/video/player_gen_cmedia%3D19380117%26cfilm%3D3198.html'
});

// Un visuel trop petit ne doit jamais être agrandi sur toute la bannière.
function heroImageFallback(img) {
  if(img.dataset.fallback) {
    img.remove();
    return;
  }img.dataset.fallback = '1';
  img.classList.add('poster-only');
  img.src = img.dataset.poster;
}
function heroImageCheck(img) {
  if(!img.classList.contains('poster-only')&&img.naturalWidth<1000)heroImageFallback(img);
}
