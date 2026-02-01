/**
 * SwiftySave – executable logic only.
 * Configuration and content live in config.js (window.SwiftySaveConfig).
 */
(function () {
  'use strict';

  var CONFIG = window.SwiftySaveConfig || {};
  var TOPICS = CONFIG.topics || [];

  function getTopic(id) {
    return TOPICS.find(function (t) { return t.id === id; });
  }

  function levenshtein(a, b) {
    var m = a.length, n = b.length, i, j, d = [];
    for (i = 0; i <= m; i++) { d[i] = [i]; }
    for (j = 0; j <= n; j++) { d[0][j] = j; }
    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        d[i][j] = a[i - 1] === b[j - 1]
          ? d[i - 1][j - 1]
          : Math.min(d[i - 1][j - 1] + 1, d[i][j - 1] + 1, d[i - 1][j] + 1);
      }
    }
    return d[m][n];
  }

  function findClosestMatch(word, list, threshold) {
    var best = null, bestD = Infinity;
    var maxD = threshold != null ? threshold : (CONFIG.autocorrectThreshold ?? 2);
    list.forEach(function (target) {
      var d = levenshtein(word.toLowerCase(), target.toLowerCase());
      if (d < bestD && d <= maxD) { bestD = d; best = target; }
    });
    return best;
  }

  function autocorrectQuery(query, keywords) {
    var words = query.toLowerCase().split(/\s+/);
    var minLen = CONFIG.autocorrectMinWordLength ?? 3;
    var allKw = keywords || TOPICS.reduce(function (acc, t) {
      (t.keywords || []).forEach(function (k) { acc.push(k); });
      return acc;
    }, []);
    return words.map(function (word) {
      if (word.length < minLen) return word;
      var match = findClosestMatch(word, allKw, CONFIG.autocorrectThreshold);
      return match || word;
    }).join(' ');
  }

  /** Get all searchable words for a topic (title, subtitle, keywords flattened) */
  function getTopicSearchWords(t) {
    var words = [];
    (t.title || '').toLowerCase().split(/\s+/).forEach(function (w) { if (w.length >= 2) words.push(w); });
    if (t.subtitle) t.subtitle.toLowerCase().split(/\s+/).forEach(function (w) { if (w.length >= 2) words.push(w); });
    if (t.keywords) t.keywords.forEach(function (k) {
      (k || '').toLowerCase().split(/\s+/).forEach(function (w) { if (w.length >= 2) words.push(w); });
    });
    return words;
  }

  /** True if topic is a similar (fuzzy) match for query string q */
  function isSimilarMatch(t, q) {
    var maxDist = (CONFIG.fuzzyMatchThreshold != null ? CONFIG.fuzzyMatchThreshold : 2);
    var qWords = q.split(/\s+/).filter(function (w) { return w.length >= 2; });
    var topicWords = getTopicSearchWords(t);
    if (qWords.length === 0) return false;
    var allWordsMatch = qWords.every(function (qw) {
      return topicWords.some(function (tw) {
        return levenshtein(qw, tw) <= maxDist;
      });
    });
    if (allWordsMatch) return true;
    var qLower = q.toLowerCase();
    var searchable = [t.title].concat(t.subtitle ? [t.subtitle] : []).concat(t.keywords || []);
    return searchable.some(function (s) {
      var sLower = (s || '').toLowerCase();
      return sLower.length >= 2 && levenshtein(qLower, sLower) <= Math.min(maxDist + 1, Math.max(2, Math.floor(sLower.length / 3)));
    });
  }

  function searchTopics(query) {
    var minLen = CONFIG.searchMinLength ?? 2;
    if (!query || query.length < minLen) return [];
    var q = (query || '').toLowerCase().trim();

    var exactMatches = TOPICS.filter(function (t) {
      return t.title.toLowerCase().includes(q) ||
        (t.subtitle && t.subtitle.toLowerCase().includes(q)) ||
        (t.keywords && t.keywords.some(function (k) { return k.toLowerCase().includes(q); }));
    });

    var similarMatches = TOPICS.filter(function (t) {
      if (exactMatches.indexOf(t) >= 0) return false;
      return isSimilarMatch(t, q);
    });

    var results = exactMatches.concat(similarMatches);
    if (similarMatches.length > 0 && exactMatches.length === 0) results._similar = true;
    return results;
  }

  var viewHome = document.getElementById('view-home');
  var viewTopic = document.getElementById('view-topic');
  var viewRating = document.getElementById('view-rating');
  var topicArticle = document.getElementById('topicArticle');
  var topicGrid = document.getElementById('topicGrid');
  var searchInput = document.getElementById('searchInput');
  var searchResults = document.getElementById('searchResults');
  var searchBtn = document.getElementById('searchBtn');
  var menuBtn = document.getElementById('menuBtn');
  var navDrawer = document.getElementById('navDrawer');
  var navList = document.getElementById('navList');
  var navOverlay = document.getElementById('navOverlay');
  var navClose = document.getElementById('navClose');
  var shareLocationBtn = document.getElementById('shareLocationBtn');
  var feedbackForm = document.getElementById('feedbackForm');
  var feedbackText = document.getElementById('feedbackText');
  var feedbackThankYou = document.getElementById('feedbackThankYou');

  function showHome() {
    viewHome.hidden = false;
    viewTopic.hidden = true;
    if (viewRating) viewRating.hidden = true;
    if (viewRating) viewRating.hidden = true;
  }

  function showRating() {
    viewHome.hidden = true;
    viewTopic.hidden = true;
    if (viewRating) viewRating.hidden = false;
    if (feedbackForm) feedbackForm.hidden = false;
    if (feedbackThankYou) feedbackThankYou.hidden = true;
    if (feedbackText) feedbackText.value = '';
  }

  function escapeHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function slugify(text) {
    return (text || '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function isImportantNotes(sec) {
    return (sec.type === 'warning' && sec.title && sec.title.toLowerCase().indexOf('important notes') !== -1) ||
      (sec.title && sec.title.toLowerCase() === 'important notes');
  }

  /** True if section is a callout that should appear at top (warning or emergency) */
  function isImportantSection(sec) {
    return sec.type === 'warning' || sec.type === 'emergency';
  }

  function renderSectionCard(sec, topicId, i, slug, sectionId, extraClass) {
    var type = sec.type || '';
    var cls = (extraClass || '') + (type ? ' detail-section--' + type : '');
    var out = '<section id="' + escapeHtml(sectionId) + '" class="detail-section ' + cls.trim() + '">';
    out += '<div class="detail-section__header">';
    out += '<span class="detail-section__number" aria-hidden="true">' + (i + 1) + '</span>';
    out += '<h2 class="detail-section__title">' + escapeHtml(sec.title) + '</h2>';
    out += '</div>';
    out += '<div class="detail-section__content"><ul>';
    (sec.items || []).forEach(function (item) {
      out += '<li>' + escapeHtml(item) + '</li>';
    });
    out += '</ul></div></section>';
    return out;
  }

  function showTopic(id) {
    var topic = getTopic(id);
    if (!topic) {
      showHome();
      return;
    }
    viewHome.hidden = true;
    viewTopic.hidden = false;
    if (viewRating) viewRating.hidden = true;
    var topicId = topic.id;
    var sections = topic.sections || [];
    var importantSections = sections.filter(isImportantSection);
    var otherSectionsInOrder = sections.filter(function (s) { return !isImportantSection(s); });
    var orderedSections = importantSections.concat(otherSectionsInOrder);

    var useFlashcardLayout = topicId === 'first-aid-supplies';
    var importantNotes = useFlashcardLayout ? sections.filter(isImportantNotes) : [];
    var otherSections = useFlashcardLayout ? sections.filter(function (s) { return !isImportantNotes(s); }) : [];

    var html = '<div class="topic-header">';
    html += '<h1>' + escapeHtml(topic.title) + '</h1>';
    html += '<p class="topic-subtitle">' + escapeHtml(topic.subtitle) + '</p></div>';
    html += '<div class="topic-body' + (useFlashcardLayout ? ' topic-body--flashcards' : '') + '">';
    if (orderedSections.length > 0) {
      html += '<nav class="topic-nav" aria-label="On this page">';
      html += '<span class="topic-nav-label">Sections</span>';
      html += '<div class="topic-nav-inner">';
      orderedSections.forEach(function (sec, i) {
        var slug = slugify(sec.title);
        var fragment = slug ? topicId + '/' + slug : topicId + '/section-' + i;
        html += '<a href="#' + fragment + '" class="topic-nav-link">' + (i + 1) + '. ' + escapeHtml(sec.title) + '</a>';
      });
      html += '</div></nav>';
    }

    if (useFlashcardLayout && importantNotes.length > 0) {
      html += '<div class="flashcard-notes sticky-notes">';
      importantNotes.forEach(function (sec, idx) {
        var slug = slugify(sec.title);
        var sectionId = slug ? topicId + '-' + slug : topicId + '-section-' + idx;
        var i = orderedSections.indexOf(sec);
        html += renderSectionCard(sec, topicId, i >= 0 ? i : idx, slug, sectionId, 'flashcard-notes__card ');
      });
      html += '</div>';
      html += '<div class="flashcard-grid">';
      otherSections.forEach(function (sec, i) {
        var slug = slugify(sec.title);
        var sectionId = slug ? topicId + '-' + slug : topicId + '-section-' + (importantNotes.length + i);
        var origIndex = orderedSections.indexOf(sec);
        html += renderSectionCard(sec, topicId, origIndex >= 0 ? origIndex : (importantNotes.length + i), slug, sectionId, 'flashcard-card ');
      });
      html += '</div>';
    } else {
      var stickyApplied = false;
      orderedSections.forEach(function (sec, i) {
        var slug = slugify(sec.title);
        var sectionId = slug ? topicId + '-' + slug : topicId + '-section-' + i;
        var stickyClass = (!stickyApplied && isImportantSection(sec)) ? 'detail-section--sticky ' : '';
        if (stickyClass) stickyApplied = true;
        html += renderSectionCard(sec, topicId, i, slug, sectionId, stickyClass);
      });
    }
    html += '</div>';
    topicArticle.innerHTML = html;
    topicArticle.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var hash = (window.location.hash || '').slice(1);
    var slash = hash.indexOf('/');
    if (slash > 0) {
      var sectionSlug = hash.slice(slash + 1);
      var targetId = topicId + '-' + sectionSlug;
      var el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function route() {
    var hash = (window.location.hash || '#home').slice(1).toLowerCase();
    var topicId = hash.split('/')[0];
    if (!topicId || topicId === 'home') {
      showHome();
      return;
    }
    if (topicId === 'rating') {
      showRating();
      return;
    }
    var topic = getTopic(topicId);
    if (topic) showTopic(topicId);
    else showHome();
  }

  function buildTopicGrid() {
    var defaultIcon = CONFIG.defaultIcon ?? '🩹';
    topicGrid.innerHTML = TOPICS.map(function (t) {
      return '<a href="#' + t.id + '" class="topic-card" data-topic="' + t.id + '">' +
        '<span class="topic-card-icon">' + (t.icon || defaultIcon) + '</span>' +
        '<span class="topic-card-title">' + escapeHtml(t.title) + '</span></a>';
    }).join('');
  }

  function getNavItem(id) {
    var specials = CONFIG.navSpecials || {};
    if (specials[id]) return { title: specials[id].title, icon: specials[id].icon };
    var topic = getTopic(id);
    var defaultIcon = CONFIG.defaultIcon ?? '🩹';
    return topic ? { title: topic.title, icon: topic.icon || defaultIcon } : null;
  }

  function buildNav() {
    if (!navList) return;
    var groups = CONFIG.navGroups || [];
    var html = '';
    groups.forEach(function (group) {
      var label = group.label;
      var topicIds = group.topicIds || [];
      html += '<div class="nav-group">';
      if (label) html += '<h3 class="nav-group-title">' + escapeHtml(label) + '</h3>';
      html += '<ul class="nav-group-list">';
      topicIds.forEach(function (id) {
        var item = getNavItem(id);
        if (!item) return;
        html += '<li><a href="#' + escapeHtml(id) + '" class="nav-link">' +
          '<span class="nav-link-icon" aria-hidden="true">' + escapeHtml(item.icon) + '</span>' +
          '<span class="nav-link-text">' + escapeHtml(item.title) + '</span></a></li>';
      });
      html += '</ul></div>';
    });
    navList.innerHTML = html;
  }

  function openMenu() {
    navDrawer.classList.add('open');
    navOverlay.classList.add('visible');
    navOverlay.setAttribute('aria-hidden', 'false');
  }

  function closeMenu() {
    navDrawer.classList.remove('open');
    navOverlay.classList.remove('visible');
    navOverlay.setAttribute('aria-hidden', 'true');
  }

  function performSearch() {
    var query = (searchInput.value || '').trim();
    var minLen = CONFIG.searchMinLength ?? 2;
    var results = searchTopics(query);
    var similarOnly = results._similar;
    var list = Array.isArray(results) ? results : [];
    var noResultsMsg = CONFIG.noResultsMessage || 'No results found.';

    searchResults.hidden = true;
    searchResults.innerHTML = '';

    if (query.length < minLen) return;

    if (list.length === 0) {
      searchResults.innerHTML = '<div class="no-results">' + escapeHtml(noResultsMsg) + '</div>';
      searchResults.hidden = false;
      return;
    }

    var fragment = document.createDocumentFragment();
    if (similarOnly) {
      var notice = document.createElement('div');
      notice.className = 'autocorrect-notice';
      notice.textContent = 'Similar results (no exact match)';
      fragment.appendChild(notice);
    }
    list.forEach(function (r) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-result-item';
      btn.setAttribute('role', 'option');
      btn.innerHTML = '<span class="result-title">' + escapeHtml(r.title) + '</span><span class="result-desc">' + escapeHtml(r.subtitle || '') + '</span>';
      btn.addEventListener('click', function () {
        closeMenu();
        window.location.hash = r.id;
        searchResults.hidden = true;
        searchInput.value = '';
      });
      fragment.appendChild(btn);
    });
    searchResults.appendChild(fragment);
    searchResults.hidden = false;
  }

  function shareLocation() {
    if (!navigator.geolocation) {
      alert('Location is not supported by this browser. Please say your address when you call 911.');
      return;
    }
    var prefix = CONFIG.locationMessagePrefix || 'Emergency! My location: ';
    var urlTpl = CONFIG.mapsUrlTemplate || 'https://www.google.com/maps?q={lat},{lng}';
    navigator.geolocation.getCurrentPosition(
      function (position) {
        var lat = position.coords.latitude;
        var lng = position.coords.longitude;
        var url = urlTpl.replace('{lat}', lat).replace('{lng}', lng);
        var msg = prefix + url;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).then(function () {
            window.location.href = 'sms:?body=' + encodeURIComponent(msg);
            alert('Location copied. A text message window will open – choose your emergency contact and send.');
          });
        } else {
          window.location.href = 'sms:?body=' + encodeURIComponent(msg);
          alert('A text message window will open. Paste this if needed: ' + msg);
        }
      },
      function () {
        alert('Could not get location. Please share your address when you call 911.');
      }
    );
  }

  window.addEventListener('hashchange', function () {
    route();
    var hash = (window.location.hash || '').slice(1);
    var slash = hash.indexOf('/');
    if (slash > 0 && viewTopic && !viewTopic.hidden) {
      var topicId = hash.slice(0, slash);
      var sectionSlug = hash.slice(slash + 1);
      var el = document.getElementById(topicId + '-' + sectionSlug);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  window.addEventListener('load', function () {
    route();
    buildTopicGrid();
    buildNav();
  });

  if (menuBtn) menuBtn.addEventListener('click', openMenu);
  if (navOverlay) navOverlay.addEventListener('click', closeMenu);
  if (navClose) navClose.addEventListener('click', closeMenu);
  if (shareLocationBtn) shareLocationBtn.addEventListener('click', shareLocation);

  if (searchInput) {
    searchInput.addEventListener('input', performSearch);
    searchInput.addEventListener('focus', function () {
      var minLen = CONFIG.searchMinLength ?? 2;
      if ((searchInput.value || '').trim().length >= minLen) performSearch();
    });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') searchResults.hidden = true;
    });
  }
  if (searchBtn) searchBtn.addEventListener('click', function () {
    var q = (searchInput.value || '').trim();
    var minLen = CONFIG.searchMinLength ?? 2;
    if (q.length < minLen) return;
    var results = searchTopics(q);
    var list = Array.isArray(results) ? results : [];
    if (list.length > 0) window.location.hash = list[0].id;
  });

  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (feedbackThankYou) feedbackThankYou.hidden = false;
      if (feedbackForm) feedbackForm.hidden = true;
      if (feedbackText) feedbackText.value = '';
    });
  }

  document.addEventListener('click', function (e) {
    if (!searchInput || !e.target.closest('.search-wrap')) {
      if (searchResults) searchResults.hidden = true;
    }
  });
})();
