const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
const more = menu.querySelector('details');

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  more.open = false;
}
toggle.onclick = () => {
  toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') !== 'true');
};
document.addEventListener('click', event => {
  if (!event.target.closest('#toggle, nav summary')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (toggle.getAttribute('aria-expanded') === 'true') toggle.focus();
    else if (more.open) more.querySelector('summary').focus();
    closeMenu();
  }
});

const links = [...menu.querySelectorAll(':scope > a')];
const sections = [...document.querySelectorAll('main section')];
function updateNavigation() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= 115).pop();
  for (const link of links) {
    if (link.hash === '#' + current?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, {passive:true});
updateNavigation();

const photo = document.querySelector('.scene');
const title = document.querySelector('h1');
const copy = document.querySelector('.stage p');
if (document.querySelector('.controls')) {
const slides = [
  [photo.getAttribute('src'), title.innerHTML, copy.textContent],
  ['assets/img/ads1.webp', 'Build the skills<br><em>to lead your team.</em>', 'Learn how to manage daily operations, plan for growth and stay compliant through our business training sessions.'],
  ['assets/img/about.png', 'Plan ahead for<br><em>your next move.</em>', 'Work with our team to prepare a business plan and gather the documents you need for a loan or grant application.']
];
let slide = 0;
document.querySelectorAll('.controls button').forEach((button, index) => {
  button.onclick = () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    const [src, headline, description] = slides[slide];
    photo.src = src;
    title.innerHTML = headline;
    copy.textContent = description;
    document.querySelector('#count').textContent = '0' + (slide + 1);
    document.querySelector('.track').style.setProperty('--progress', (slide + 1) * 100 / slides.length + '%');
  };
});

}

const booking = document.querySelector('#booking');
const request = document.querySelector('#request');
const {service, day, client, period} = request.elements;
const lagosDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Africa/Lagos'});
document.querySelectorAll('[data-book]').forEach(button => {
  button.onclick = () => {
    service.value = button.dataset.book || 'General consultation';
    day.min = lagosDate.format(new Date());
    booking.showModal();
  };
});
booking.querySelector('.dismiss').onclick = () => booking.close();
booking.onclick = event => {
  if (event.target === booking && !booking.matches(':hover')) booking.close();
};
request.onsubmit = event => {
  event.preventDefault();
  day.min = lagosDate.format(new Date());
  if (!request.reportValidity()) return;
  const greeting = client.value.trim() ? ' My name is ' + client.value.trim() + '.' : '';
  const message = [
    'Hello Tajir!' + greeting + ' I would like a free consultation.',
    'Service: ' + service.value,
    'Preferred date: ' + (day.value || 'Flexible'),
    'Time in Nigeria: ' + period.value,
    'Please confirm a suitable time. Thank you.'
  ].join('\n');
  const encoded = encodeURIComponent(message);
  if (event.submitter?.value === 'email') {
    location.href = 'mailto:nafiuhabibu@tajir.com.ng?subject=Consultation%20request&body=' + encoded;
  } else {
    window.open('https://wa.me/2348034808770?text=' + encoded, '_blank', 'noopener,noreferrer');
  }
};
