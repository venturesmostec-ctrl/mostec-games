// MOSTEC GAMES — catalogue, filtering and mobile navigation
(function () {
  'use strict';
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const search = document.getElementById('gameSearch');
  const filters = Array.from(document.querySelectorAll('.filter'));
  const grid = document.getElementById('gameGrid');
  const emptyState = document.getElementById('emptyState');
  const games = Array.isArray(window.MOSTEC_GAMES) ? window.MOSTEC_GAMES : [];
  let activeFilter = 'all';

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '✕' : '☰';
    });
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
      });
    });
  }

  function safeText(value, fallback) {
    return typeof value === 'string' && value.trim() ? value.trim() : fallback;
  }
  function safeUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, window.location.href);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch (_) { return ''; }
  }
  function makeCard(game) {
    const article = document.createElement('article');
    article.className = 'game-card';
    article.dataset.status = game.status === 'available' ? 'available' : 'upcoming';
    article.dataset.name = [game.title, game.genre, game.description].join(' ').toLowerCase();

    const art = document.createElement('div');
    art.className = 'game-art';
    if (safeUrl(game.cover)) {
      const img = document.createElement('img');
      img.src = safeUrl(game.cover);
      img.alt = safeText(game.title, 'Game') + ' cover art';
      img.loading = 'lazy';
      img.onload = function () { fallback.hidden = true; };
      img.onerror = function () { img.remove(); };
      art.appendChild(img);
    }
    const fallback = document.createElement('div');
    fallback.className = 'art-fallback';
    fallback.textContent = safeText(game.title, 'MOSTEC GAMES');
    art.appendChild(fallback);
    const artLabel = document.createElement('div');
    artLabel.className = 'art-label';
    artLabel.textContent = 'M+ / ' + safeText(game.genre, 'GAME').toUpperCase();
    art.appendChild(artLabel);

    const info = document.createElement('div');
    info.className = 'game-info';
    const meta = document.createElement('div');
    meta.className = 'game-meta';
    const tag = document.createElement('span');
    tag.className = 'tag ' + (game.status === 'available' ? 'tag-available' : 'tag-upcoming');
    tag.textContent = game.status === 'available' ? 'AVAILABLE NOW' : 'COMING SOON';
    const type = document.createElement('span');
    type.className = 'game-type';
    type.textContent = safeText(game.genre, 'GAME').toUpperCase();
    meta.append(tag, type);
    const title = document.createElement('h3');
    title.textContent = safeText(game.title, 'Untitled game');
    const description = document.createElement('p');
    description.textContent = safeText(game.description, 'More information coming soon.');
    const facts = document.createElement('div');
    facts.className = 'game-facts';
    [ ['PLATFORM', game.platform], ['VERSION', game.version], ['SIZE', game.size] ].forEach(function (pair) {
      const item = document.createElement('span');
      item.textContent = pair[0] + ': ' + safeText(pair[1], 'TBA');
      facts.appendChild(item);
    });
    const actions = document.createElement('div');
    actions.className = 'game-actions';
    const download = document.createElement('a');
    download.className = 'button button-primary';
    const downloadUrl = safeUrl(game.downloadUrl);
    const playUrl = safeUrl(game.playUrl);
    if (game.status === 'available' && downloadUrl) {
      download.href = downloadUrl;
      download.target = '_blank';
      download.rel = 'noopener noreferrer';
      download.textContent = 'DOWNLOAD GAME ↗';
      actions.appendChild(download);
    } else if (game.status !== 'available') {
      download.href = '#';
      download.setAttribute('aria-disabled', 'true');
      download.textContent = 'NOT YET AVAILABLE';
      download.addEventListener('click', function (event) { event.preventDefault(); });
      actions.appendChild(download);
    } else if (!playUrl) {
      download.href = '#';
      download.setAttribute('aria-disabled', 'true');
      download.textContent = 'DOWNLOAD LINK PENDING';
      download.addEventListener('click', function (event) { event.preventDefault(); });
      actions.appendChild(download);
    }
    if (game.status === 'available' && playUrl) {
      const play = document.createElement('a');
      play.className = 'button button-primary';
      play.href = playUrl;
      play.textContent = '▶ PLAY ' + safeText(game.title, 'GAME').toUpperCase();
      actions.appendChild(play);
    }
    if (game.releaseDate) {
      const release = document.createElement('span');
      release.className = 'game-facts';
      release.textContent = 'Release: ' + game.releaseDate;
      actions.appendChild(release);
    }
    const details = document.createElement('details');
    details.className = 'game-details';
    const summary = document.createElement('summary');
    summary.textContent = 'GAME DETAILS';
    const detailText = document.createElement('p');
    detailText.textContent = 'Release: ' + safeText(game.releaseDate, 'Not announced') + ' · Requirements: ' + safeText(game.requirements, 'To be announced') + (game.notes ? ' · ' + game.notes : '');
    details.append(summary, detailText);
    info.append(meta, title, description, facts, details, actions);
    article.append(art, info);
    return article;
  }

  games.forEach(function (game) { grid.appendChild(makeCard(game)); });
  const cards = Array.from(grid.querySelectorAll('.game-card'));

  function updateCatalogue() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(function (card) {
      const matchesFilter = activeFilter === 'all' || card.dataset.status === activeFilter;
      const matchesSearch = card.dataset.name.includes(query);
      const show = matchesFilter && matchesSearch;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
  }
  filters.forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.dataset.filter;
      filters.forEach(function (item) { item.classList.toggle('active', item === button); });
      updateCatalogue();
    });
  });
  search.addEventListener('input', updateCatalogue);
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
