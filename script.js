
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

const curiosidades = [
  'A Inteligência Artificial já consegue criar músicas e pinturas.',
  'O termo Inteligência Artificial surgiu em 1956.',
  'A IA é usada em diagnósticos médicos avançados.',
  'Assistentes virtuais utilizam IA para entender comandos.',
  'A Netflix usa IA para recomendar filmes e séries.'
];

const factBtn = document.getElementById('fact-btn');
const factBox = document.getElementById('fact-box');

factBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * curiosidades.length);

  factBox.style.opacity = '0';

  setTimeout(() => {
    factBox.innerText = curiosidades[randomIndex];
    factBox.style.opacity = '1';
  }, 300);
});

const reveals = document.querySelectorAll('.reveal');

function revealElements() {
  reveals.forEach(element => {
    const windowHeight = window.innerHeight;
    const revealTop = element.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealElements);
revealElements();

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
  const updateCounter = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;

    const increment = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCounter, 30);
    } else {
      counter.innerText = target;
    }
  };

  updateCounter();
});

