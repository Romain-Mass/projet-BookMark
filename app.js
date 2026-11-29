const btnAdd = document.querySelector('.add');
const dialogAdd = document.querySelector('.dialog1');
const btnClose = document.querySelector('.btn-close');
const cancel1 = document.querySelector('.btn-cancel');
const btncCeate = document.querySelector('form');

const test = document.getElementById('bookMarks');

const titre = document.querySelector('#titre');
const desc = document.querySelector('#description');
const URL = document.querySelector('#url');
const tags = document.querySelector('#tag');

btnAdd.addEventListener('click', (e) => {
  e.preventDefault();
  dialogAdd.showModal();
});

btnClose.addEventListener('click', () => {
  dialogAdd.close();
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
  const tag1 = document.createElement('p');
  const tag2 = document.createElement('p');
  const tag3 = document.createElement('p');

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

  btnDots.classList.add('Dots');
  img2.classList.add('dots');

  h3.textContent = titre.value;
  h6.textContent = URL.value;
  para1.textContent = desc.value;

  tag1.textContent = tags.value;

  Sect.classList.add('sect1');
  Tags.classList.add('Tag');

  img2.src = './assets/dots-vertical.svg';

  btnDots.appendChild(img2);

  Sect.append(img1, titles, btnDots);
  titles.append(h3, h6);
  Tags.append(tag1);
  card.append(Sect, hr, para1, Tags);
  test.appendChild(card);

  return test;
});

// <div class="book9">
//   <div class="sect1">
//     <div id="left">
//       <img src="bookMarks/Logo copy.svg" alt="10" />
//       <div class="titles">
//         <h3>Flexbox Froggy</h3>
//         <h6>flexboxfroggy.com</h6>
//       </div>
//     </div>
//     <button class="Dots">
//       <img class="dots" src="assets/dots-vertical.svg" alt="" />
//     </button>
//   </div>
//   <hr />
//   <p>A game where you help Froggy and friends by writing CSS flexbox code.</p>
//   <div class="Tag">
//     <p>CSS</p>
//     <p>Practice</p>
//     <p>Layout</p>
//   </div>
//
//   <div class="end">
//     <div class="Span">
//       <div class="spans">
//         <img class="img-end" src="bookMarks/eye.svg" alt="views" />
//         <p>12</p>
//       </div>
//       <div class="spans">
//         <img class="img-end" src="bookMarks/clock.svg" alt="time" />
//         <p>
//           12 <span>Jun</span>
//         </p>
//       </div>
//       <div class="spans">
//         <img class="img-end" src="bookMarks/calendar.svg" alt="calendar" />
//         <p>
//           01 <span>Feb</span>
//         </p>
//       </div>
//     </div>
//   </div>
// </div>
