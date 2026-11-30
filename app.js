const btnAdd = document.querySelector('.add');
const dialogAdd = document.querySelector('.dialog1');
const btnClose = document.querySelector('.btn-close');
const cancel1 = document.querySelector('.btn-cancel');
const btncCeate = document.querySelector('form');

const bookMarks = [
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
      'Improve your front-end coding skills by building real projects. Solve real-world HTML, CSS and JavaScript challenges whilst working to professional designs.',
    tags: ['Practice', 'Learning', 'Community'],
    views: 47,
    lastVisited: '23 Sep',
    created: '15 Jan',
    pinned: true,
  },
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
];

let count = 0;

const test = document.getElementById('bookMarks');

const titre = document.querySelector('#titre');
const desc = document.querySelector('#description');
const URL = document.querySelector('#url');
const tags = document.querySelector('#tag');

btnAdd.addEventListener('click', (e) => {
  e.preventDefault();
  dialogAdd.showModal();
  dialogAdd.style.display = 'flex';
});

btnClose.addEventListener('click', () => {
  dialogAdd.close();
  dialogAdd.style.display = 'none';
});

cancel1.addEventListener('click', () => {
  dialogAdd.close();
  dialogAdd.style.display = 'none';
});

btncCeate.addEventListener('submit', () => {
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
  const spans = document.createElement('div');
  const spanDiv = document.createElement('div');
  const img3 = document.createElement('img');
  const span1 = document.createElement('p');
  const img4 = document.createElement('img');
  const span2 = document.createElement('p');
  const img5 = document.createElement('img');
  const span3 = document.createElement('p');
  const pin = document.createElement('img');
  const spanMonth = document.createElement('span');

  img1.setAttribute('alt', 'logo');
  img2.setAttribute('alt', 'dots');

  left1.setAttribute('id', 'left');

  btnDots.classList.add('Dots');
  img2.classList.add('dots');

  h3.textContent = titre.value;
  h6.textContent = URL.value;
  para1.textContent = desc.value;

  end.classList.add('end');
  Span.classList.add('Span');

  span1.textContent = count;
  span2.textContent = 'Never';

  img3.src = './bookMarks/eye.svg';
  img4.src = './bookMarks/clock.svg';
  img5.src = './bookMarks/calendar.svg';

  img3.classList.add('img-end');
  img4.classList.add('img-end');
  img5.classList.add('img-end');

  pin.classList.add('pin');
  pin.classList.add('pinned');

  img1.src = 'https://www.google.com/s2/favicons?domain=' + URL.value;

  tags.textContent = tags.value
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t !== '')
    .forEach((texte) => {
      const p = document.createElement('p');
      p.textContent = texte;
      Tags.append(p);
    });

  Sect.classList.add('sect1');
  Tags.classList.add('Tag');

  img2.src = './assets/dots-vertical.svg';
  pin.src = './bookMarks/Pinned.svg';

  btnDots.appendChild(img2);

  end.append(Span);
  Span.append(img3, span1, img4, span2, img5);
  left1.append(img1, titles);

  Sect.append(left1, btnDots);
  titles.append(h3, h6);
  card.append(Sect, hr, para1, Tags, end);
  test.appendChild(card);

  dialogAdd.close();
  dialogAdd.style.display = 'none';

  btncCeate.reset();
});

const btnVisit = document.querySelector('.Dots');

btnVisit.addEventListener('click', () => {});
