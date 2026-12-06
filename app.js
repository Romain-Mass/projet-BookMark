document.addEventListener('DOMContentLoaded', () => {
  const test = document.getElementById('bookMarks');

  const titre = document.querySelector('#titre');
  const desc = document.querySelector('#description');
  const urlInput = document.querySelector('#url');
  const tag = document.querySelector('#tags');

  const btnAdd = document.querySelector('.add');
  const dialogAdd = document.querySelector('dialog');
  const btnClose = document.querySelector('.btn-close');
  const cancel1 = document.querySelector('.btn-cancel');
  const formAdd = document.querySelector('form');
  const btnSave = document.querySelector('.btn-add');

  const visit = document.querySelector('.visits');
  const visi = document.querySelector('.visit');
  const edit = document.querySelector('.edi');
  const arch1 = document.querySelector('.arch');
  const arch2 = document.querySelector('.arch2');

  const btnSort = document.querySelector('.sort');
  const selections = document.querySelector('.select');

  const notifContainer = document.getElementById('notifications');
  const notifTemplate = notifContainer.querySelector('.notification');

  notifTemplate.remove();

  function afficherNotification(message) {
    const notif = notifTemplate.cloneNode(true);
    notif.querySelector('.textNotif').textContent = message;

    notif.querySelector('.notif-close').addEventListener('click', () => {
      cacherNotif(notif);
    });

    notifContainer.append(notif);
    requestAnimationFrame(() => notif.classList.add('visible'));

    setTimeout(() => cacherNotif(notif), 4000);
  }

  function cacherNotif(notif) {
    notif.classList.remove('visible');
    notif.addEventListener('transitionend', () => notif.remove(), {
      once: true,
    });
  }

  let currentURL = '';
  let editIndex = null;

  const DEFAUTS = [
    {
      title: 'Frontend Mentor',
      url: 'frontendmentor.io',
      description:
        'Improve your front-end coding skills by building real projects. Solve real-world HTML, CSS and JavaScript challenges whilst working to professional designs.',
      tags: ['Practice', 'Learning', 'Community'],
      views: 47,
      lastVisited: '23 Sep',
      created: '15 Jan',
      pinned: true,
    },
    {
      title: 'MDN Web Docs',
      url: 'developer.mozilla.org',
      description:
        'The MDN Web Docs site provides information about Open Web technologies including HTML, CSS, and APIs for both Web sites and progressive web apps.',
      tags: ['Reference', 'HTML', 'CSS', 'JavaScript'],
      views: 152,
      lastVisited: '24 Sep',
      created: '10 Jan',
      pinned: true,
    },
    {
      title: 'React Docs',
      url: 'react.dev',
      description:
        'The library for web and native user interfaces. Build user interfaces out of individual pieces called components.',
      tags: ['JavaScript', 'Framework', 'Reference'],
      views: 0,
      lastVisited: 'Never',
      created: '20 Feb',
      pinned: false,
    },
    {
      title: 'Claude',
      url: 'claude.ai',
      description:
        'An AI assistant created by Anthropic that can help with analysis, writing, coding, math, and creative tasks through natural conversation.',
      tags: ['Tools', 'AI', 'Learning'],
      views: 73,
      lastVisited: '23 Sep',
      created: '18 Feb',
      pinned: false,
    },
    {
      title: 'Web.dev',
      url: 'web.dev',
      description:
        'Guidance to build modern web experiences that work on any browser. Learn about web vitals, PWAs, and more.',
      tags: ['Performance', 'Learning', 'Tips'],
      views: 15,
      lastVisited: '16 Aug',
      created: '15 Feb',
      pinned: false,
    },
    {
      title: 'Taiwind CSS',
      url: 'tailwindcss.com',
      description:
        'A utility-first CSS framework for rapidly building modern websites without ever leaving your HTML.',
      tags: ['CSS', 'Framework', 'Tools'],
      views: 52,
      lastVisited: '19 Sep',
      created: '12 Feb',
      pinned: false,
    },
    {
      title: 'Dev.to',
      url: 'dev.to',
      description:
        'A constructive and inclusive social network for software developers. Share knowledge and grow your career.',
      tags: ['Community', 'Learning', 'Tips'],
      views: 19,
      lastVisited: '21 Sep',
      created: '10 Feb',
      pinned: false,
    },
    {
      title: 'Javascript info',
      url: 'javascript.info',
      description:
        'The Modern JavaScript Tutorial. How it’s done now. From the basics to advanced topics with simple, but detailed explanations.',
      tags: ['Javascript', 'Tutorial', 'Learning'],
      views: 41,
      lastVisited: '15 Sep',
      created: '08 Feb',
      pinned: false,
    },
    {
      title: 'freeCodeCamp',
      url: 'freecodecamp.org',
      description:
        'Learn to code for free. Build projects. Earn certifications. An open source community that helps you learn to code with free online courses and certifications.',
      tags: ['Learning', 'Practice', 'Community'],
      views: 28,
      lastVisited: '30 Aug',
      created: '05 Feb',
      pinned: false,
    },
    {
      title: 'Flexbox Froggy',
      url: 'flexboxfroggy.com',
      description:
        'A game where you help Froggy and friends by writing CSS flexbox code.',
      tags: ['CSS', 'Practice', 'Community'],
      views: 12,
      lastVisited: '12 Jun',
      created: '01 Feb',
      pinned: false,
    },
  ];

  let enregistres = [];
  let aSauvegarder = false;
  try {
    const brut = localStorage.getItem('bookmarks');
    if (!brut) {
      aSauvegarder = true;
    } else {
      enregistres = JSON.parse(brut);
      if (!Array.isArray(enregistres)) {
        enregistres = [];
        aSauvegarder = true;
      }
    }
  } catch (err) {
    console.warn('bookmarks illisible, réinitialisé :', err);
    enregistres = [];
    aSauvegarder = true;
  }

  const bookMarks = enregistres.length > 0 ? enregistres : DEFAUTS;

  if (aSauvegarder) {
    localStorage.setItem('bookmarks', JSON.stringify(bookMarks));
  }

  function fermerSelect() {
    selections.classList.remove('open');
  }

  function positionnerMenu(menu, declencheur) {
    const marge = 8;

    menu.style.cssText = [
      'display:flex!important',
      'flex-direction:column!important',
      'position:fixed!important',
      'inset:auto!important',
      'margin:0!important',
      'z-index:1000!important',
      'visibility:hidden!important',
    ].join(';');

    const rect = declencheur.getBoundingClientRect();
    const largeur = menu.offsetWidth;
    const hauteur = menu.offsetHeight;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;

    let left = rect.right - largeur;
    left = Math.min(Math.max(marge, left), vw - largeur - marge);

    let top = rect.bottom + marge;
    if (top + hauteur > vh - marge) {
      top = Math.max(marge, rect.top - hauteur - marge);
    }

    menu.style.cssText += `;left:${left}px!important;top:${top}px!important;visibility:visible!important;`;
  }

  let ancreVisits = null;

  function normaliserURL(url) {
    const propre = String(url || '').trim();
    if (!propre) return '#';
    return /^https?:\/\//i.test(propre) ? propre : 'https://' + propre;
  }

  function formaterDate(valeur) {
    if (typeof valeur === 'number') {
      return new Date(valeur).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
      });
    }
    return valeur;
  }

  function ouvrirVisits(dots) {
    ancreVisits = dots;

    const bouton = dots.closest('.Dots');
    currentURL = bouton ? bouton.dataset.url || '' : '';

    visi.href = normaliserURL(currentURL);
    visi.target = '_blank';
    visi.rel = 'noopener noreferrer';

    visit.classList.add('open');
    positionnerMenu(visit, dots);
  }

  function fermerVisits() {
    visit.classList.remove('open');
    visit.style.cssText = 'display:none!important';
    ancreVisits = null;
  }

  fermerVisits();

  test.addEventListener('click', (e) => {
    const dots = e.target.closest('.Dots');
    if (!dots) return;
    e.stopPropagation();
    fermerSelect();
    visit.classList.contains('open') ? fermerVisits() : ouvrirVisits(dots);
  });

  visit.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  btnSort.addEventListener('click', (e) => {
    e.stopPropagation();
    fermerVisits();
    selections.classList.toggle('open');
  });

  selections.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.addEventListener('click', () => {
    fermerSelect();
    fermerVisits();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      fermerSelect();
      fermerVisits();
    }
  });

  ['resize', 'scroll'].forEach((evt) =>
    window.addEventListener(
      evt,
      () => {
        if (visit.classList.contains('open') && ancreVisits) {
          positionnerMenu(visit, ancreVisits);
        }
      },
      true,
    ),
  );

  /* ---------- Dialog d'ajout / édition ---------- */
  btnAdd.addEventListener('click', (e) => {
    e.preventDefault();
    editIndex = null;
    btnSave.textContent = 'Create Bookmark';
    formAdd.reset();
    dialogAdd.showModal();
    dialogAdd.style.display = 'flex';
  });

  function fermerDialog() {
    editIndex = null;
    btnSave.textContent = 'Create Bookmark';
    formAdd.reset();
    dialogAdd.close();
    dialogAdd.style.display = 'none';
  }

  btnClose.addEventListener('click', fermerDialog);
  cancel1.addEventListener('click', fermerDialog);

  function rafraichirCartes() {
    test.querySelectorAll('.card').forEach((c) => c.remove());
    bookMarks.forEach((b) => createCard(b));
  }

  formAdd.addEventListener('submit', (e) => {
    e.preventDefault();

    const donnees = {
      title: titre.value,
      url: urlInput.value,
      description: desc.value,
      tags: tag.value
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t !== ''),
    };

    if (editIndex === null) {
      bookMarks.push({
        ...donnees,
        views: 0,
        lastVisited: 'Never',
        created: Date.now(),
        pinned: false,
      });
      createCard(bookMarks[bookMarks.length - 1]);
      afficherNotification('Bookmark added successfully.');
    } else {
      const cible = bookMarks[editIndex];
      cible.title = donnees.title;
      cible.url = donnees.url;
      cible.description = donnees.description;
      cible.tags = donnees.tags;
      editIndex = null;
      btnSave.textContent = 'Create Bookmark';
      rafraichirCartes();
      afficherNotification('Bookmark updated successfully.');
    }

    localStorage.setItem('bookmarks', JSON.stringify(bookMarks));

    dialogAdd.close();
    dialogAdd.style.display = 'none';
    formAdd.reset();
  });

  edit.addEventListener('click', (e) => {
    e.preventDefault();
    editIndex = bookMarks.findIndex((b) => b.url === currentURL);
    if (editIndex === -1) {
      editIndex = null;
      return;
    }

    const cible = bookMarks[editIndex];
    titre.value = cible.title;
    urlInput.value = cible.url;
    bookMarks.create = Date.now();
    desc.value = cible.description;
    tag.value = (cible.tags || []).join(', ');
    btnSave.textContent = 'Save Bookmark';

    dialogAdd.showModal();
    dialogAdd.style.display = 'flex';
  });

  visi.addEventListener('click', () => {
    const index = bookMarks.findIndex((b) => b.url === currentURL);
    if (index === -1) return;

    bookMarks[index].lastVisited = Date.now();
    bookMarks[index].views = (bookMarks[index].views || 0) + 1;

    localStorage.setItem('bookmarks', JSON.stringify(bookMarks));
    rafraichirCartes();
  });

  function createCard(bookMark) {
    const card = document.createElement('div');
    const Sect = document.createElement('div');
    const left1 = document.createElement('div');
    const img1 = document.createElement('img');
    const titles = document.createElement('div');
    const h3 = document.createElement('h3');
    const h6 = document.createElement('h6');
    const btnDots = document.createElement('button');
    const img2 = document.createElement('img');
    const hr = document.createElement('hr');
    const para1 = document.createElement('p');
    const Tags = document.createElement('div');

    const end = document.createElement('div');
    const Span = document.createElement('div');
    const img3 = document.createElement('img');
    const span1 = document.createElement('p');
    const img4 = document.createElement('img');
    const span2 = document.createElement('p');
    const img5 = document.createElement('img');
    const span3 = document.createElement('p');
    const pin = document.createElement('img');

    card.classList.add('card');

    img1.setAttribute('alt', 'logo');
    img1.classList.add('Logo-img');
    img2.setAttribute('alt', 'dots');

    left1.classList.add('left');
    titles.classList.add('titles');

    btnDots.classList.add('Dots');
    btnDots.setAttribute('type', 'button');
    img2.classList.add('dots');

    h3.textContent = bookMark.title;
    h6.textContent = bookMark.url;
    para1.textContent = bookMark.description;

    end.classList.add('end');
    Span.classList.add('Span');

    span1.textContent = bookMark.views;
    span2.textContent = formaterDate(bookMark.lastVisited);
    span3.textContent = formaterDate(bookMark.created);

    img3.src = './bookMarks/eye.svg';
    img4.src = './bookMarks/clock.svg';
    img5.src = './bookMarks/calendar.svg';

    img3.classList.add('img-end');
    img4.classList.add('img-end');
    img5.classList.add('img-end');

    pin.classList.add('pin');

    img1.src =
      'https://www.google.com/s2/favicons?domain=' +
      encodeURIComponent(bookMark.url) +
      '&sz=64';

    bookMark.tags.forEach((texte) => {
      const p = document.createElement('p');
      p.textContent = texte;
      Tags.append(p);
    });

    Sect.classList.add('sect1');
    Tags.classList.add('Tag');

    img2.src = './assets/dots-vertical.svg';
    pin.src = './bookMarks/Pinned.svg';

    btnDots.appendChild(img2);
    btnDots.dataset.url = bookMark.url;

    if (bookMark.pinned) {
      end.append(Span, pin);
    } else {
      end.append(Span);
    }

    Span.append(img3, span1, img4, span2, img5, span3);
    left1.append(img1, titles);

    Sect.append(left1, btnDots);
    titles.append(h3, h6);
    card.append(Sect, hr, para1, Tags, end);

    test.append(card);
  }

  function updateTagCount() {
    const counts = {};
    bookMarks.forEach((b) => {
      (b.tags || []).forEach((t) => {
        const key = t.toLowerCase();
        counts[key] = (counts[key] || 0) + 1;
      });
    });
    document.querySelectorAll('.tag-count').forEach((el) => {
      el.textContent = counts[el.dataset.tag] || 0;
    });
  }

  bookMarks.forEach((b) => createCard(b));
  updateTagCount();

  function copy() {
    navigator.clipboard.writeText(normaliserURL(currentURL));
  }

  const add = document.querySelector('.add1');
  const navHome = document.querySelector('.H');
  const navArchive = document.querySelector('#archiv');

  function setVue(actif, libelle) {
    [navHome, navArchive].forEach((btn) => {
      btn.classList.toggle('active', btn === actif);
    });
    add.textContent = libelle;
    fermerSelect();
    fermerVisits();
  }

  const btnCopy = document.querySelector('#copy');
  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      copy();
      afficherNotification('Copy successfuly');
    });
  }

  navHome.classList.add('active');

  navHome.addEventListener('click', () => setVue(navHome, 'All bookmarks'));
  navArchive.addEventListener('click', () =>
    setVue(navArchive, 'Archived bookmarks'),
  );
});
