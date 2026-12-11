(() => {
  'use strict';
  const app = document.getElementById('app'), $ = window.jQuery;
  let category = 'Tout', slide = 0, timer = null;
  const cats = [
    ['Tout', 'search'],
    ['Films', 'film'],
    ['Séries', 'tv'],
    ['Épisodes', 'collection-play'],
    ['Personnes', 'people'],
    ['Recherche avancée', 'sliders']
  ];
  const esc = s => String(s??'').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const url = (route, value) => '#'+route+'/'+encodeURIComponent(value);
  const get = id => films.find(f => f.id===id);
  const linkP = p => `<a class="tag me-1 mb-1" href="${url('personne',p)}">${esc(p)}</a>`;
  const mediaFor = f => media[f.id]||media[f.parent]||{};
  const imageUrl = (p, size = 'w780') => p?(p.startsWith('https://')?p: 'https://image.tmdb.org/t/p/'+size+'/'+p): '';
  const poster = f => `<div class="poster" style="--tone:${f.tone}"><small>${esc(f.type)}</small><strong>${esc(f.title)}</strong>${mediaFor(f).poster?`<img class="poster-image" src="${esc(imageUrl(mediaFor(f).poster))}" alt="Affiche de ${esc(f.title)}" loading="lazy" onerror="this.remove()">`:''}</div>`;
  const card = f => `<div class="col-6 col-md-4 col-lg-3 col-xl-2 movie-cell"><a class="movie-card" href="${url('film',f.id)}">${poster(f)}<div class="cardbody"><h3>${esc(f.title)}</h3><span class="muted small">${f.year} · ${f.genre}</span>${f.rating!=null?`<span class="hz-rating">★ ${fmt(f.rating)}</span>`:''}</div></a>${f.type!=='Épisode'?favoriteButton(f):''}</div>`;
  const cards = fs => fs.length?`<div class="row g-3 movie-grid">${fs.map(card).join('')}</div>`: '<div class="panel muted">Aucun résultat. Essaie un autre critère.</div>';
  const section = (s, html) => `<h2 class="section-title">${s}</h2>${html}`;
  const heading = (t, d = '') => `<h1>${t}</h1><p class="muted">${d}</p>`;
  const opts = (arr, v) => arr.map(x => `<option value="${esc(x)}" ${x===v?'selected':''}>${esc(x)}</option>`).join('');
  const fopts = (v) => films.map(f => `<option value="${f.id}" ${f.id===v?'selected':''}>${esc(f.title)}</option>`).join('');
  const field = (label, id, content) => `<div class="col-md-6"><label for="${id}">${label}</label>${content}</div>`;
  const select = (id, content) => `<select class="form-select" id="${id}">${content}</select>`;
  const featured = films.filter(f => f.type!=='Épisode'&&(mediaFor(f).video||mediaFor(f).external));
  // Carrousel et lecture des bandes-annonces
  function hero() {
    const f = featured[slide], m = mediaFor(f), back = m.back?imageUrl(m.back, 'original'): m.video?'https://i.ytimg.com/vi/'+m.video+'/maxresdefault.jpg': imageUrl(m.poster, 'original');
    return `<section class="hero trailer-hero" aria-label="Bandes-annonces"><img class="trailer-backdrop ${m.back||m.video?'':'poster-only'}" src="${esc(back)}" alt="" data-poster="${esc(imageUrl(m.poster,'w780'))}" onerror="heroImageFallback(this)" onload="heroImageCheck(this)"><div class="trailer-shade"></div><h2 class="trailer-heading"><i class="bi bi-camera-reels me-2"></i>Bandes-annonces</h2><button class="trailer-arrow prev" data-slide="${(slide+featured.length-1)%featured.length}" aria-label="Précédent"><i class="bi bi-chevron-left"></i></button><button class="trailer-arrow next" data-slide="${(slide+1)%featured.length}" aria-label="Suivant"><i class="bi bi-chevron-right"></i></button><div class="trailer-info"><a class="trailer-poster" href="${url('film',f.id)}">${poster(f)}</a><button class="trailer-play" data-trailer="${f.id}" aria-label="Lire la bande-annonce de ${esc(f.title)}"><i class="bi bi-play-fill"></i></button><div><h1>${esc(f.title)}</h1><p>${f.year} · ${esc(f.type)}<br>Regarder la bande-annonce</p><a class="trailer-details" href="${url('film',f.id)}">Voir la fiche <i class="bi bi-arrow-right"></i></a></div></div></section>`
  }
  function playTrailer(id) {
    const f = get(id), m = mediaFor(f);
    if(!m.video&&!m.external)return;
    const dialog = document.getElementById('trailer-dialog'), frame = document.getElementById('trailer-frame'), link = document.getElementById('trailer-external'), notice = document.getElementById('trailer-notice');
    document.getElementById('trailer-title').textContent = (f.parent?get(f.parent).title: f.title)+' — Bande-annonce';
    link.href = m.video?'https://www.youtube.com/watch?v='+m.video: m.external;
    link.textContent = m.video?'Ouvrir sur YouTube ↗': 'Regarder sur AlloCiné ↗';
    frame.hidden = !m.video;
    notice.textContent = m.video?'Si la lecture est bloquée, utilisez le lien ci-dessous. La qualité HD dépend de la vidéo et de votre connexion.': 'Cette bande-annonce est disponible sur AlloCiné.';
    if(m.video) {
      const params = new URLSearchParams({
        autoplay: '1',
        rel: '0',
        playsinline: '1',
        vq: 'hd1080'
      });
      if(location.protocol==='http:'||location.protocol==='https:')params.set('origin', location.origin);
      else notice.textContent = 'Pour une lecture intégrée plus fiable, ouvrez Horizon via Live Server. Vous pouvez aussi regarder la vidéo sur YouTube.';
      frame.src = 'https://www.youtube-nocookie.com/embed/'+m.video+'?'+params;
    }else frame.src = 'about:blank';
    dialog.showModal();
  }
  function home() {
    app.innerHTML = `<div id="hero">${hero()}</div>${section('Explorez au-delà du cinéma','<p class="muted">Découvrez les œuvres, les personnes et les liens qui façonnent le cinéma.</p><div class="d-flex flex-wrap gap-2"><a class="btn-quiet" href="#recherche"><i class="bi bi-sliders me-2"></i>Recherche avancée</a><a class="btn-quiet" href="#comparateurs"><i class="bi bi-columns-gap me-2"></i>Comparer</a><a class="btn-quiet" href="#relations"><i class="bi bi-diagram-3 me-2"></i>Explorer les relations</a></div>')}${section('Notre sélection',cards(films.filter(f=>f.type!=='Épisode').slice(0,6)))}${localPanel()}`;
    timer = setInterval(() => {
      if(document.hidden||document.getElementById('trailer-dialog').open||document.querySelector('#hero:hover')||document.querySelector('#hero:focus-within'))return;
      slide = (slide+1)%featured.length;
      document.getElementById('hero').innerHTML = hero()
    }, 5500)
  }
  function catalogue() {
    app.innerHTML = heading('Catalogue', 'Explorez les films, séries et épisodes du catalogue.')+`<div class="panel mb-3"><label for="catalog-type">Type d’œuvre</label>${select('catalog-type',opts(['Tout','Film','Série','Épisode']))}</div><div id="catalog-results">${cards(films)}</div>`
  }
  // Recherche par titre ou par personne
  function distance(a, b) {
    let r = Array.from({
      length: b.length+1
    }, (_, i) => i);
    for(let i = 1;i<=a.length;i++) {
      let p = r[0];
      r[0] = i;
      for(let j = 1;j<=b.length;j++) {
        let old = r[j];
        r[j] = Math.min(r[j]+1, r[j-1]+1, p+(a[i-1]!==b[j-1]));
        p = old
      }
    }
    return r[b.length]
  }
  function matches(q, text, approx = true) {
    const a = norm(q).trim(), b = norm(text);
    if(!a||b.includes(a))return true;
    if(!approx||a.length<3)return false;
    const threshold = a.length>=8?2: 1;
    return distance(a, b)<=threshold||a.split(/\s+/).every(word => b.split(/\s+/).some(w => w===word||(word.length>=3&&distance(word, w)<=(word.length>=8?2: 1))))
  }
  const sortChoices = ['Ordre alphabétique A–Z', 'Ordre alphabétique Z–A', 'Date croissante', 'Date décroissante', 'Note décroissante', 'Note croissante'];
  function sorted(fs, ps, sort) {
    const cmp = (x, y, n, d) => sort===sortChoices[0]?n(x).localeCompare(n(y), 'fr'): sort===sortChoices[1]?n(y).localeCompare(n(x), 'fr'): sort===sortChoices[2]?d(x)-d(y): d(y)-d(x);
    return [[...fs].sort((a, b) => sort.startsWith('Note')?((a.rating==null)-(b.rating==null)||((a.rating??0)-(b.rating??0))*(sort==='Note décroissante'?-1: 1)): cmp(a, b, x => x.title, x => x.year)), [...ps].sort((a, b) => sort.startsWith('Note')?a.localeCompare(b, 'fr'): cmp(a, b, x => x, x => birthYears[x]??9999))]
  }
  function personCards(ps) {
    return ps.length?`<div class="row g-3">${ps.map(p=>`<div class="col-6 col-md-4 col-lg-3"><a class="movie-card person-card" href="${url('personne',p)}"><i class="bi bi-person-circle"></i><h3>${esc(p)}</h3><span class="muted">Naissance : ${birthYears[p]??'Non renseignée'} · ${works(p).length} œuvre(s)</span></a></div>`).join('')}</div>`: '<div class="panel muted">Aucune personne trouvée.</div>'
  }
  function renderResults(fs, ps, sort, showFilms = true, showPeople = true) {
    const [f, p] = sorted(fs, ps, sort);
    return `<p class="muted">${f.length+p.length} résultat(s)</p>`+(showFilms?section('Œuvres', cards(f)): '')+(showPeople?section('Personnes', personCards(p)): '')
  }
  let lastSearch = null;
  function results(q, cat) {
    const types = {
      'Films': 'Film',
      'Séries': 'Série',
      'Épisodes': 'Épisode'
    };
    lastSearch = {
      fs: cat==='Personnes'?[]: films.filter(f => (!types[cat]||f.type===types[cat])&&matches(q, f.title)),
      ps: cat==='Tout'||cat==='Personnes'?people.filter(p => matches(q, p)): [],
      showFilms: cat!=='Personnes',
      showPeople: cat==='Tout'||cat==='Personnes'
    };
    app.innerHTML = heading('Résultats de recherche', `Recherche pour « ${esc(q)} »`)+`<div class="panel mb-3"><label for="result-sort">Trier les résultats</label>${select('result-sort',opts(sortChoices))}</div><div id="simple-results"></div>`;
    paintSimple()
  }
  function paintSimple() {
    if(!lastSearch)return;
    const {fs, ps, showFilms, showPeople} = lastSearch;
    document.getElementById('simple-results').innerHTML = renderResults(fs, ps, document.getElementById('result-sort').value, showFilms, showPeople)
  }
  let advTab = 'titres';
  const advTabs = [
    ['titres', 'film', 'Titres'],
    ['personnes', 'people', 'Personnes'],
    ['collaborations', 'collection-play', 'Collaborations']
  ];
  const yearField = (label, id, placeholder) => field(label, id, `<input type="number" class="form-control" id="${id}" min="1800" max="2100" placeholder="${placeholder}">`);
  // Recherche avancée et collaborations
  function advanced(tab = 'titres') {
    advTab = advTabs.some(x => x[0]===tab)?tab: 'titres';
    app.innerHTML = heading('Recherche avancée', 'Affinez votre recherche selon les critères qui vous intéressent.')+`<div class="adv-tabs" role="tablist" aria-label="Type de recherche avancée">${advTabs.map(([id,icon,label])=>`<button type="button" role="tab" id="tab-${id}" aria-controls="adv-panel" aria-selected="${id===advTab}" class="${id===advTab?'active':''}" data-adv-tab="${id}"><i class="bi bi-${icon}"></i> ${label}</button>`).join('')}</div><div id="adv-panel" role="tabpanel" aria-labelledby="tab-${advTab}"></div>`;
    paintAdvanced()
  }
  function paintAdvanced() {
    const titles = advTab==='titres', collab = advTab==='collaborations';
    const panel = document.getElementById('adv-panel');
    if(collab) {
      panel.innerHTML = `<form id="adv-collab" class="collab-studio"><h2>Découvrez les collaborations</h2><p class="muted">Que souhaitez-vous trouver ?</p><div class="collab-modes" role="group" aria-label="Type de collaboration"><button type="button" class="collab-mode active" data-collab-mode="0" aria-pressed="true"><i class="bi bi-people"></i><strong>Deux personnes</strong><small>Leurs œuvres communes</small></button><button type="button" class="collab-mode" data-collab-mode="1" aria-pressed="false"><i class="bi bi-film"></i><strong>Deux œuvres</strong><small>Leurs talents communs</small></button></div><div hidden>${select('collab-type',opts(['Deux personnes dans une même œuvre','Deux œuvres avec des personnes communes']))}</div><div id="collab-fields" class="collab-fields"></div><button type="submit" class="btn-orange mt-4 w-100" id="collab-go"><i class="bi bi-diagram-3"></i> Découvrir les collaborations</button><p class="muted collab-caption">Découvrez ce qui relie les œuvres et les talents du cinéma.</p></form><div id="adv-results" class="mt-4" aria-live="polite"></div>`;
      collabFields();
      return
    }panel.innerHTML = `<div class="adv-layout"><form id="advanced" class="panel row g-3 mx-0"><h2 class="col-12">Filtres de recherche</h2>${field(titles?'Titre':'Nom ou prénom','adv-q',`<input class="form-control" id="adv-q" placeholder="${titles?'Ex. Inception':'Ex. Christopher Nolan'}">`)}${titles?field('Type d’œuvre','adv-type',select('adv-type',opts(['Tout','Film','Série','Épisode']))):''}${titles?field('Genre','adv-genre',select('adv-genre',opts(['Tous',...new Set(films.map(f=>f.genre))]))):''}${titles?field('Acteur ou actrice','adv-actor',select('adv-actor',opts(['Tous',...new Set(films.flatMap(f=>f.cast))].sort((a,b)=>a==='Tous'?-1:b==='Tous'?1:a.localeCompare(b,'fr'))))):''}${titles?field('Réalisateur ou réalisatrice','adv-director',select('adv-director',opts(['Tous',...new Set(films.map(f=>f.director))]))):''}${field('Tri','adv-sort',select('adv-sort',opts(sortChoices)))}${yearField(titles?'Création : année de début':'Naissance : année de début','adv-from',titles?'1900':'1950')}${yearField(titles?'Création : année de fin':'Naissance : année de fin','adv-to',titles?'2026':'2000')}<div class="col-12"><label><input type="checkbox" id="adv-approx" checked> Autoriser les ressemblances approximatives</label></div><div class="col-12"><button class="btn-orange w-100" type="submit">Voir les résultats</button></div></form><aside class="adv-illustration"><i class="bi bi-${titles?'film':'person-circle'}"></i><h2>${titles?'Explorez les œuvres':'Découvrez les talents'}</h2><p>${titles?'Retrouvez des films, séries et épisodes par titre, genre ou période.':'Retrouvez les personnes du cinéma selon leur nom et leur année de naissance.'}</p></aside></div><div id="adv-results" class="mt-4" aria-live="polite"></div>`
  }
  function runAdvanced() {
    const v = id => document.getElementById(id).value;
    const q = v('adv-q'), a = +v('adv-from')||0, b = +v('adv-to')||9999, s = v('adv-sort'), approx = document.getElementById('adv-approx').checked, dest = document.getElementById('adv-results'), titles = advTab==='titres';
    if(a>b) {
      dest.textContent = 'La date de début doit précéder la date de fin.';
      return
    }
    const fs = titles?films.filter(f => (v('adv-type')==='Tout'||f.type===v('adv-type'))&&(v('adv-genre')==='Tous'||f.genre===v('adv-genre'))&&(v('adv-actor')==='Tous'||f.cast.includes(v('adv-actor')))&&(v('adv-director')==='Tous'||f.director===v('adv-director'))&&f.year>=a&&f.year<=b&&matches(q, f.title, approx)): [];
    const ps = titles?[]: people.filter(p => matches(q, p, approx)&&((!a&&b===9999)||(birthYears[p]!=null&&birthYears[p]>=a&&birthYears[p]<=b)));
    dest.innerHTML = renderResults(fs, ps, s, titles, !titles)
  }
  function collabFields() {
    const persons = document.getElementById('collab-type').selectedIndex===0;
    const options = '<option value="">Sélectionnez…</option>'+(persons?opts(people): fopts());
    const icon = persons?'person': 'film';
    const item = (id, label) => `<div class="collab-entry"><span class="collab-entry-icon"><i class="bi bi-${icon}"></i></span><div class="collab-input"><label for="${id}">${label}</label>${select(id,options)}</div></div>`;
    document.getElementById('collab-fields').innerHTML = item('collab-a', persons?'Première personne': 'Première œuvre')+'<div class="collab-connector" aria-hidden="true"><span></span><i class="bi bi-plus"></i><span></span></div>'+item('collab-b', persons?'Deuxième personne': 'Deuxième œuvre');
    document.getElementById('adv-results').innerHTML = '';
    updateCollab()
  }
  function updateCollab() {
    const a = document.getElementById('collab-a').value, b = document.getElementById('collab-b').value;
    document.getElementById('collab-go').disabled = !a||!b||a===b
  }
  function runCollab() {
    const a = document.getElementById('collab-a').value, b = document.getElementById('collab-b').value, dest = document.getElementById('adv-results');
    if(!a||!b||a===b)return;
    const persons = document.getElementById('collab-type').selectedIndex===0;
    if(persons) {
      const ids = new Set(works(b).map(f => f.id)), common = works(a).filter(f => ids.has(f.id));
      dest.innerHTML = section('Œuvres communes', `<p class="muted">${common.length} résultat(s) · ${esc(a)} et ${esc(b)}</p>`+cards(common))
    }else{
      const x = get(a), y = get(b), ys = new Set([y.director, ...y.cast]), common = [...new Set([x.director, ...x.cast])].filter(n => ys.has(n));
      dest.innerHTML = section('Personnes communes', `<p class="muted">${common.length} résultat(s) · ${esc(x.title)} et ${esc(y.title)}</p>`+personCards(common))
    }
  }
  // Fiches des titres et des personnes
  function film(id) {
    let f = get(id);
    if(!f) {
      app.innerHTML = heading('Œuvre introuvable');
      return
    }app.innerHTML = `<a class="muted" href="#catalogue"><i class="bi bi-arrow-left"></i> Catalogue</a><div class="row g-4 mt-2"><div class="col-md-3">${poster(f)}</div><div class="col-md-9">${heading(esc(f.title),`${f.year} · ${f.type} · ${f.genre} · ${f.duration}`)}${mediaFor(f).video||mediaFor(f).external?`<button class="btn-orange mb-3" data-trailer="${f.id}"><i class="bi bi-play-fill"></i> ${f.parent?'Bande-annonce de la série':'Bande-annonce'}</button>`:''}<h2 class="section-title">Synopsis</h2><p>${esc(f.summary)}</p>${f.type!=='Épisode'?favoriteButton(f):''}${filmStats(f)}${section('Informations',`<div class="panel"><dl class="mb-0"><dt>Pays de production</dt><dd>${esc(f.country)}</dd><dt>Langue originale</dt><dd>${esc(f.language)}</dd><dt>Année${f.type==='Série'?'s de diffusion':' de sortie'}</dt><dd>${f.year}${f.endYear!==f.year?' – '+f.endYear:''}</dd>${f.seasons?`<dt>Nombre de saisons</dt><dd>${f.seasons}</dd><dt>Nombre total d’épisodes</dt><dd>${f.episodeCount}</dd><dt>Création</dt><dd>${esc(f.creators)}</dd>`:''}${f.parent?`<dt>Saison / épisode</dt><dd>${f.season} / ${f.episode}</dd>`:''}</dl></div>`)}${section('Réalisation',linkP(f.director))}${section('Distribution',f.cast.map(linkP).join(''))}${f.parent?`<a href="${url('film',f.parent)}">Voir la série</a>`:''}${f.type==='Série'?section('Épisodes disponibles dans le catalogue',cards(films.filter(e=>e.parent===f.id))):''}<div class="mt-4"><a class="btn-quiet" href="#comparateurs">Comparer des œuvres</a></div></div></div>`
  }
  function person(p) {
    if(!people.includes(p)) {
      app.innerHTML = heading('Personne introuvable');
      return
    }
    const ws = works(p), roles = [ws.some(f => f.cast.includes(p))?'Interprétation': '', ws.some(f => f.director===p)?'Réalisation': ''].filter(Boolean);
    app.innerHTML = heading(esc(p), roles.join(' · '))+`<div class="panel"><i class="bi bi-person-circle display-4" style="color:var(--orange)"></i><dl class="mt-3"><dt>Année de naissance</dt><dd>${birthYears[p]??'Non renseignée'}</dd><dt>Activités dans le catalogue</dt><dd>${roles.join(', ')}</dd><dt>Œuvres recensées</dt><dd>${ws.length}</dd><dt>Interprétations recensées</dt><dd>${ws.filter(f=>f.cast.includes(p)).length}</dd><dt>Réalisations recensées</dt><dd>${ws.filter(f=>f.director===p).length}</dd><dt>Moyenne des notes des œuvres recensées</dt><dd>${fmt(mean(ws.filter(f=>f.type!=='Épisode')))}</dd><dt>Période des œuvres recensées</dt><dd>${Math.min(...ws.map(f=>f.year))} – ${Math.max(...ws.map(f=>f.year))}</dd></dl><p class="muted">Filmographie issue du catalogue Horizon.</p></div>`+section('Filmographie', cards([...ws].sort((a, b) => b.year-a.year)))
  }
  // Comparaison des notes et des votes
  function compare() {
    app.innerHTML = heading('Comparateurs', 'Comparez deux films ou deux personnes et découvrez leurs points communs.')+`<div class="panel mb-3"><label for="compare-type">Comparer</label>${select('compare-type',opts(['Œuvres','Personnes']))}<div class="row g-3 mt-2" id="compare-fields"></div><button class="btn-orange mt-3" id="compare-go">Comparer</button></div><div id="compare-result"></div>`;
    compareFields()
  }
  function compareFields() {
    let p = document.getElementById('compare-type').value==='Personnes';
    document.getElementById('compare-fields').innerHTML = field('Premier élément', 'compare-a', select('compare-a', p?opts(people, people[0]): fopts(films[0].id)))+field('Deuxième élément', 'compare-b', select('compare-b', p?opts(people, people[1]): fopts(films[1].id)));
    document.getElementById('compare-result').innerHTML = ''
  }
  function runCompare() {
    let a = document.getElementById('compare-a').value, b = document.getElementById('compare-b').value, p = document.getElementById('compare-type').value==='Personnes', dest = document.getElementById('compare-result');
    if(p) {
      let ids = new Set(works(b).map(f => f.id));
      let common = works(a).filter(f => ids.has(f.id));
      dest.innerHTML = section('Œuvres communes', cards(common));
      return
    }let x = get(a), y = get(b), ys = new Set([y.director, ...y.cast]), common = [...new Set([x.director, ...x.cast])].filter(n => ys.has(n));
    dest.innerHTML = `<div class="panel table-responsive"><table class="table"><thead><tr><th>Critère</th><th>${esc(x.title)}</th><th>${esc(y.title)}</th></tr></thead><tbody>${[['Année','year'],['Type','type'],['Genre','genre'],['Durée','duration'],['Réalisation','director'],['Note du public','rating'],['Votes approximatifs','votes']].map(([l,k])=>`<tr><th>${l}</th><td>${esc(k==='rating'?fmt(x[k]):x[k]??'Non renseigné')}</td><td>${esc(k==='rating'?fmt(y[k]):y[k]??'Non renseigné')}</td></tr>`).join('')}</tbody></table>${section('Personnes communes',common.length?common.map(linkP).join(''):'<p class="muted">Aucune personne commune dans le catalogue.</p>')}</div>`
  }
  // Relations entre les personnes du catalogue
  function graph() {
    const g = new Map();
    const add = (a, b) => {
      if(!g.has(a))g.set(a, new Set());
      g.get(a).add(b)
    };
    for(const f of films)for(const p of new Set([f.director, ...f.cast])) {
      add('f:'+f.id, 'p:'+p);
      add('p:'+p, 'f:'+f.id)
    }
    return g
  }
  function shortest(a, b) {
    const g = graph();
    if(!g.has(a)||!g.has(b))return null;
    const q = [a], prev = new Map([
      [a, null]
    ]);
    for(let i = 0;i<q.length;i++) {
      const n = q[i];
      if(n===b) {
        const path = [];
        for(let k = n;k!==null;k = prev.get(k))path.push(k);
        return path.reverse()
      }
      for(const next of g.get(n))if(!prev.has(next)) {
        prev.set(next, n);
        q.push(next)
      }
    }
    return null
  }
  function relationOptions() {
    return `<optgroup label="Personnes">${people.map(p=>`<option value="p:${esc(p)}">${esc(p)}</option>`).join('')}</optgroup><optgroup label="Œuvres">${films.map(f=>`<option value="f:${f.id}">${esc(f.title)} (${f.year})</option>`).join('')}</optgroup>`
  }
  function relations() {
    app.innerHTML = heading('Explorateur de relations', 'Reliez deux personnes, deux œuvres ou une personne et une œuvre par le chemin le plus court.')+`<div class="panel"><div class="row g-3">${field('Élément de départ','rel-a',select('rel-a',relationOptions()))}${field('Élément d’arrivée','rel-b',select('rel-b',relationOptions()))}</div><button class="btn-orange mt-3" id="rel-go">Explorer les relations</button></div><div id="rel-result" class="mt-4" aria-live="polite"></div>`;
    document.getElementById('rel-a').value = 'p:Tom Hardy';
    document.getElementById('rel-b').value = 'p:Cillian Murphy'
  }
  function runRelations() {
    const a = document.getElementById('rel-a').value, b = document.getElementById('rel-b').value, path = shortest(a, b);
    document.getElementById('rel-result').innerHTML = path?`<div class="panel"><h2 class="section-title">Chemin le plus court</h2><p class="muted">${path.length-1} liaison(s) · Graphe biparti des participations recensées</p><div class="relation-graph">${path.map((n,i)=>{const person=n.startsWith('p:'),name=person?n.slice(2):get(n.slice(2)).title;return `<a class="graph-node ${person?'graph-person':'graph-film'}" href="${url(person?'personne':'film',n.slice(2))}"><i class="bi bi-${person?'person-circle':'film'}"></i><small>${person?'Personne':'Œuvre'}</small><strong>${esc(name)}</strong></a>`+(i<path.length-1?'<span class="graph-edge"><i class="bi bi-arrow-left-right"></i><small>participation</small></span>':'')}).join('')}</div><p class="muted mt-3">Résultat limité aux participations présentes dans ce catalogue.</p></div>`: '<div class="panel">Aucun chemin trouvé dans les données de démonstration.</div>'
  }
  const rated = fs => fs.filter(f => Number.isFinite(f.rating));
  const mean = fs => {
    const a = rated(fs);
    return a.length?a.reduce((n, f) => n+f.rating, 0)/a.length: null
  };
  const fmt = n => n==null?'Non renseigné': n.toLocaleString('fr-FR', {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1
  })+'/10';
  const count = n => n.toLocaleString('fr-FR');
  const stat = (label, value) => `<div><small>${label}</small><strong>${value}</strong></div>`;
  function filmStats(f) {
    return section('Statistiques', `<div class="hz-stats">${stat('Note du public',fmt(f.rating))}${f.type!=='Épisode'?stat('Rotten Tomatoes',criticValue(f,'rt'))+stat('Metacritic',criticValue(f,'mc')):''}${stat('Votes approximatifs',f.votes?count(f.votes):'Non renseigné')}${stat('Participants recensés',new Set([f.director,...f.cast]).size)}${stat('Durée / saisons',esc(f.duration))}</div><p class="muted small mt-2">Données locales indicatives, non actualisées automatiquement. Casting non exhaustif.</p>`)
  }
  function localPanel() {
    const fs = films.filter(f => f.type!=='Épisode'), ranked = rated(fs).sort((a, b) => (b.votes||0)-(a.votes||0)||b.rating-a.rating), minutes = fs.filter(f => f.type==='Film'&&/^\d+ min$/.test(f.duration)).map(f => parseInt(f.duration)), genres = [...new Set(fs.map(f => f.genre))].map(g => [g, fs.filter(f => f.genre===g).length]);
    return section('Les plus populaires du catalogue', '<p class="muted">Classement local par nombre de votes enregistré, puis par note. Il ne représente pas les tendances en direct.</p>'+cards(ranked.slice(0, 6)))+section('Le cinéma en chiffres', `<div class="panel"><div class="hz-stats">${stat('Films',fs.filter(f=>f.type==='Film').length)}${stat('Séries',fs.filter(f=>f.type==='Série').length)}${stat('Personnes au catalogue',people.length)}${stat('Moyenne des notes',fmt(mean(fs)))}${stat('Durée moyenne des films',Math.round(minutes.reduce((a,b)=>a+b,0)/minutes.length)+' min')}</div><h3 class="mt-4">Répartition des genres</h3>${genres.map(([g,n])=>`<div class="hz-genre"><span>${esc(g)} · ${n}</span><div class="hz-track"><div style="width:${100*n/fs.length}%"></div></div></div>`).join('')}</div>`)
  }
  // Affichage de la page demandée dans l’URL
  function route() {
    clearInterval(timer);
    let [r, ...parts] = location.hash.slice(1).split('/'), v = '';
    try{
      v = decodeURIComponent(parts.join('/'))
    }catch{};
    r = r||'accueil';
    document.querySelectorAll('.navlinks a').forEach(a => {
      let active = a.hash==='#'+r;
      a.classList.toggle('active', active);
      if(active)a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current')
    });
    switch(r){case'accueil': home();
    break;
    case'catalogue': catalogue();
    break;
    case'recherche': advanced(v||'titres');
    break;
    case'resultats': {
      let [cat, ...q] = v.split('|');
      results(q.join('|'), cats.some(c => c[0]===cat)?cat: 'Tout');
      break
    }case'film': film(v);
    break;
    case'personne': person(v);
    break;
    case'comparateurs': compare();
    break;
    case'relations': relations();
    break;
    case'ma-liste': savedPage();
    break;
    case'mentions': case'conditions': case'sources': case'confidentialite': case'securite': legalPage(r);
    break;
    default: app.innerHTML = heading('Page introuvable')+'<a href="#accueil">Retour à l’accueil</a>'}updateSaved();
    window.scrollTo(0, 0)
  }

  const saveKey = 'horizon-favorites-v1';
  let saved = new Set();
  let storageOK = true;
  try{
    const arr = JSON.parse(localStorage.getItem(saveKey)||'[]');
    if(Array.isArray(arr))saved = new Set(arr.filter(id => get(id)&&get(id).type!=='Épisode'));
  }catch{
    storageOK = false;
  }
  // Enregistrement et affichage des favoris
  function persistSaved() {
    try{
      localStorage.setItem(saveKey, JSON.stringify([...saved]));
      storageOK = true;
    }catch{
      storageOK = false;
    }
  }
  function favoriteButton(f) {
    return `<button type="button" class="btn-quiet favorite-btn" data-save="${esc(f.id)}" aria-pressed="${saved.has(f.id)}"><i class="bi bi-bookmark${saved.has(f.id)?'-fill':''}"></i> ${saved.has(f.id)?'Retirer de ma liste':'Ajouter à ma liste'}</button>`
  }
  function updateSaved() {
    const count = document.getElementById('saved-count');
    if(count)count.textContent = saved.size?'('+saved.size+')': '';
    document.querySelectorAll('[data-save]').forEach(b => {
      const active = saved.has(b.dataset.save);
      b.setAttribute('aria-pressed', String(active));
      b.innerHTML = `<i class="bi bi-bookmark${active?'-fill':''}"></i> ${active?'Retirer de ma liste':'Ajouter à ma liste'}`;
    });
    const notice = document.getElementById('save-notice');
    if(notice)notice.textContent = storageOK?'Votre sélection est enregistrée dans ce navigateur.': 'Stockage indisponible : la sélection sera perdue à la fermeture de cette page.';
  }
  function savedPage() {
    const selected = films.filter(f => saved.has(f.id));
    app.innerHTML = heading('Ma liste', 'Retrouvez les films et séries que vous souhaitez voir.')+'<p class="muted" id="save-notice"></p>'+ (selected.length?cards(selected): '<div class="panel"><h2>Votre liste est vide</h2><p class="muted">Ajoutez une œuvre depuis le catalogue ou sa fiche.</p><a class="btn-orange" href="#catalogue">Découvrir le catalogue</a></div>');
    updateSaved();
  }
  // Affichage des pages d’information
  function legalPage(r) {
    const d = HORIZON_LEGAL[r], icons = {
      mentions: 'file-earmark-text',
      conditions: 'journal-check',
      sources: 'database',
      confidentialite: 'lock',
      securite: 'shield-check'
    }, sectionIcons = {
      mentions: ['person-badge', 'cloud', 'c-circle'],
      conditions: ['compass', 'calendar-check', 'book', 'bookmark'],
      sources: ['film', 'image', 'star', 'play-btn', 'info-circle'],
      confidentialite: ['person', 'device-ssd', 'globe', 'clipboard-check'],
      securite: ['shield-check', 'window', 'lock', 'server']
    };
    app.innerHTML = `<div class="info-page"><div class="info-breadcrumb"><a href="#accueil">Accueil</a><i class="bi bi-chevron-right" aria-hidden="true"></i><span>Informations</span><i class="bi bi-chevron-right" aria-hidden="true"></i><span>${esc(d.title)}</span></div><div class="info-hero"><div class="info-hero-copy"><span class="info-kicker"><i class="bi bi-circle-fill"></i> Informations</span><h1>${esc(d.title)}</h1><p>${esc(d.subtitle)}</p></div><div class="info-hero-art" aria-hidden="true"><div class="info-orbit orbit-outer"></div><div class="info-orbit orbit-inner"></div><i class="bi bi-${icons[r]}"></i></div></div><div class="info-layout"><article class="info-article">${d.sections.map(([t,h],i)=>`<section class="info-section" id="info-section-${i}"><div class="info-section-heading"><span class="info-section-icon"><i class="bi bi-${sectionIcons[r][i]||icons[r]}" aria-hidden="true"></i></span><div><span class="info-number">${String(i+1).padStart(2,'0')}</span><h2>${esc(t)}</h2></div></div><div class="info-text">${h}</div></section>`).join('')}<div class="info-end"><i class="bi bi-arrow-left" aria-hidden="true"></i><a href="#accueil">Retour à l’accueil</a></div></article></div></div>`;
    app.querySelectorAll('[data-info-target]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.infoTarget)?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'auto': 'smooth',
      block: 'start'
    })));
  }
  function criticValue(f, k) {
    const v = HORIZON_CRITICS[f.id]?.[k];
    return v?`${v.score}${k==='rt'?' %':'/100'} <a class="critic-source" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" aria-label="Consulter la source">↗</a>`: 'Non renseigné';
  }

  const options = document.getElementById('options'), filter = document.getElementById('filter');
  function paintOptions() {
    options.innerHTML = cats.map(([c, i]) => `<button type="button" data-category="${c}" class="${c===category?'chosen':''}"><i class="bi bi-${i}"></i>${c}</button>`).join('')
  }
  function toggle(open) {
    options.hidden = !open;
    filter.setAttribute('aria-expanded', String(open));
    filter.innerHTML = `${category} <i class="bi bi-chevron-${open?'up':'down'}"></i>`
  }
  paintOptions();
  // Gestion des actions sur les éléments de la page
  function on(type, selector, fn) {
    if($)$(document).on(type, selector, function(e) {
      fn(e, this)
    });
    else document.addEventListener(type, e => {
      let t = e.target.closest(selector);
      if(t)fn(e, t)
    })
  }
  on('click', '#filter', () => toggle(options.hidden));
  on('click', '[data-category]', (e, t) => {
    let c = t.dataset.category;
    if(c==='Recherche avancée')location.hash = '#recherche';
    else category = c;
    paintOptions();
    toggle(false)
  });
  document.addEventListener('click', e => {
    if(!e.target.closest('.filter-wrap'))toggle(false)
  });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape')toggle(false)
  });
  on('submit', '#search', e => {
    e.preventDefault();
    let h = url('resultats', category+'|'+document.getElementById('query').value.trim());
    if(location.hash===h)route();
    else location.hash = h;
    toggle(false)
  });
  on('click', '[data-slide]', (e, t) => {
    slide = +t.dataset.slide;
    document.getElementById('hero').innerHTML = hero()
  });
  on('click', '[data-save]', (e, t) => {
    const id = t.dataset.save;
    const f = get(id);
    if(!f||f.type==='Épisode')return;
    if(saved.has(id))saved.delete(id);
    else saved.add(id);
    persistSaved();
    if(location.hash==='#ma-liste')savedPage();
    updateSaved()
  });
  on('click', '[data-trailer]', (e, t) => playTrailer(t.dataset.trailer));
  const td = document.getElementById('trailer-dialog');
  td.addEventListener('close', () => document.getElementById('trailer-frame').src = 'about:blank');
  td.addEventListener('click', e => {
    if(e.target===td)td.close()
  });
  document.getElementById('trailer-close').addEventListener('click', () => td.close());
  on('change', '#catalog-type', (e, t) => document.getElementById('catalog-results').innerHTML = cards(films.filter(f => t.value==='Tout'||f.type===t.value)));
  on('change', '#result-sort', paintSimple);
  on('submit', '#advanced', e => {
    e.preventDefault();
    runAdvanced()
  });
  on('click', '[data-adv-tab]', (e, t) => {
    const h = '#recherche/'+t.dataset.advTab;
    if(location.hash!==h)location.hash = h;
  });
  on('change', '#collab-type', collabFields);
  on('click', '[data-collab-mode]', (e, t) => {
    const mode = Number(t.dataset.collabMode), selectEl = document.getElementById('collab-type');
    if(selectEl.selectedIndex===mode)return;
    selectEl.selectedIndex = mode;
    document.querySelectorAll('[data-collab-mode]').forEach(b => {
      const active = b===t;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active))
    });
    collabFields()
  });
  on('change', '#collab-a,#collab-b', updateCollab);
  on('submit', '#adv-collab', e => {
    e.preventDefault();
    runCollab()
  });
  on('change', '#compare-type', compareFields);
  on('click', '#compare-go', runCompare);
  on('click', '#rel-go', runRelations);
  window.addEventListener('hashchange', route);
  const intro = document.getElementById('intro');
  if(intro) {
    intro.addEventListener('animationend', e => {
      if(e.target===intro&&e.animationName==='horizon-exit')intro.remove()
    });
    setTimeout(() => intro.remove(), 3600);
  }route();
})();
