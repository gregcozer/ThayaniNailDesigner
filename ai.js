// Sempre voltar para o topo quando recarregar a página
window.addEventListener("load", function () {
  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }
});

window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};


document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  // Alterna o menu ao clicar
  btn.addEventListener('click', () => {
    sidebar.classList.toggle('ativo');
  });

  // Mostra o menu apenas na primeira tela (rolagem menor que a altura da janela)
  function verificarScroll() {
    if (window.scrollY > window.innerHeight * 0.8) {
      document.body.classList.remove('primeira-tela');
    } else {
      document.body.classList.add('primeira-tela');
    }
  }

  window.addEventListener('scroll', verificarScroll);
  verificarScroll(); // Chama ao carregar a página
});

const carousel = document.querySelector('#depoimentos .carousel');
const originalCards = Array.from(carousel.children);
const gap = 20;

// duplicar cards
originalCards.forEach(card => carousel.appendChild(card.cloneNode(true)));

let x = 0;
let totalWidth = (originalCards.length) * (originalCards[0].offsetWidth + gap);
let paused = false; // variável para pausar a rolagem

function moveCarousel() {
  if (!paused) {   // só move se não estiver pausado
    x -= 0.3; // velocidade
    if (x <= -totalWidth) x = 0;
    carousel.style.transform = `translateX(${x}px)`;
  }
  requestAnimationFrame(moveCarousel);
}

// recalcular largura quando redimensionar
window.addEventListener('resize', () => {
  totalWidth = (originalCards.length) * (originalCards[0].offsetWidth + gap);
});

moveCarousel();

// ───── Pausar ao interagir ─────

// para desktop (mouse)
carousel.addEventListener('mouseenter', () => paused = true);
carousel.addEventListener('mouseleave', () => paused = false);

// para mobile (toque)
carousel.addEventListener('touchstart', () => paused = true);
carousel.addEventListener('touchend', () => paused = false);



// Função para enviar mensagem via WhatsApp
function enviarWhatsApp(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const pais = document.getElementById('pais').value.replace('+', '');
  const ddd = document.getElementById('ddd').value.trim();
  const motivo = document.getElementById('motivo').value.trim();
  let whatsapp = document.getElementById('whatsapp').value.trim();

  whatsapp = whatsapp.replace(/\D/g, '');

  if (!nome || !email || !pais || !ddd || !whatsapp || !motivo) {
    alert('Por favor, preencha todos os campos.');
    return;
  }

  // Apenas para Brasil:
  if (pais === '55' && !whatsapp.startsWith('9')) {
    alert('O número de WhatsApp deve começar com 9.');
    return;
  }

  const numeroCompleto = "5547992909257";

  const mensagem = `Olá! Me chamo ${nome}.
Email: ${email}
Número para contato: +${pais} (${ddd}) ${whatsapp}
Motivo do contato: ${motivo}`;

  const mensagemFormatada = encodeURIComponent(mensagem);

  // Forma mais universal:
  window.open(
    `https://wa.me/${numeroCompleto}?text=${mensagemFormatada}`,
    "_blank"
  );
}

// Controle do menu hambúrguer e menu lateral flutuante
document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.querySelector("nav.nav-flutuante");
  let menuAberto = false;

  menuToggle.addEventListener("click", function () {
    menuAberto = !menuAberto;

    if (menuAberto) {
      navMenu.style.transform = "translateX(0)";
      navMenu.style.opacity = "1";
    } else {
      navMenu.style.transform = "translateX(-90%)";
      navMenu.style.opacity = "0.7";
    }
  });
});

(() => {
  const container = document.querySelector('#galeria-aulas');
  if (!container) return;

  const slides = container.querySelector('.slides');
  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');
  const slider = container.querySelector('.slider');

  const totalImages = slides.children.length;
  const imagesVisible = 3;
  const maxIndex = totalImages - imagesVisible;

  let currentIndex = 0;
  let autoSlideInterval;

  function updateSlidePosition() {
    const slideWidth = slides.children[0].offsetWidth + 20; // largura + margem
    slides.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  function nextSlide() {
    currentIndex = (currentIndex < maxIndex) ? currentIndex + 1 : 0;
    updateSlidePosition();
  }

  function prevSlide() {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : maxIndex;
    updateSlidePosition();
  }

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 3000); // tempo em ms
  }

  function stopAutoSlide() {
    clearInterval(autoSlideInterval);
  }

  slider.addEventListener('mouseenter', stopAutoSlide);
  slider.addEventListener('mouseleave', startAutoSlide);

  window.addEventListener('resize', updateSlidePosition);

  // Inicialização
  updateSlidePosition();
  startAutoSlide();
})();

  // Atualiza posição inicial caso necessário
  window.addEventListener('resize', updateSlidePosition);
  updateSlidePosition();
 
document.addEventListener('DOMContentLoaded', () => {
  const slidesContainer = document.querySelector('#galeria-aulas .slides-container');
  const slides = document.querySelectorAll('#galeria-aulas .slides img');
  const prevBtn = document.querySelector('#galeria-aulas .prev');
  const nextBtn = document.querySelector('#galeria-aulas .next');

  if (!slidesContainer || slides.length === 0 || !prevBtn || !nextBtn) return;

  const slidesVisible = 3;
  const slideStyle = window.getComputedStyle(slides[0]);
  const slideWidth = slides[0].offsetWidth + parseInt(slideStyle.marginRight);
  let currentIndex = 0;
  const maxIndex = slides.length - slidesVisible;

  let isScrolling = false;

  function updateScroll() {
    slidesContainer.style.scrollBehavior = 'smooth';
    slidesContainer.scrollLeft = currentIndex * slideWidth;
  }

  function moveToSlide(direction) {
    if (isScrolling) return;
    isScrolling = true;

    if (direction === 'next') {
      currentIndex++;
      if (currentIndex > maxIndex) currentIndex = 0;
    } else if (direction === 'prev') {
      currentIndex--;
      if (currentIndex < 0) currentIndex = maxIndex;
    }

    updateScroll();

    setTimeout(() => {
      isScrolling = false;
    }, 400);
  }

  prevBtn.addEventListener('click', () => moveToSlide('prev'));
  nextBtn.addEventListener('click', () => moveToSlide('next'));

  // Teclado
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveToSlide('next');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveToSlide('prev');
    }
  });

  // Swipe (mobile)
  let touchStartX = 0;
  let touchEndX = 0;

  slidesContainer.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  slidesContainer.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const delta = touchStartX - touchEndX;
    if (Math.abs(delta) > 50) {
      if (delta > 0) {
        moveToSlide('next'); // swipe para a esquerda
      } else {
        moveToSlide('prev'); // swipe para a direita
      }
    }
  }
});


 //CARROCEL DAS APOSTILAS//
 
function wrapImagesInItems() {
  if (window.innerWidth <= 480) {
    const capas = document.querySelector('#apostilas .capas');
    if (!capas) return;

    // Evita duplicar wrappers
    if (!capas.querySelector('.item')) {
      const imgs = Array.from(capas.querySelectorAll('img'));
      imgs.forEach(img => {
        const wrapper = document.createElement('div');
        wrapper.classList.add('item');
        img.parentNode.insertBefore(wrapper, img);
        wrapper.appendChild(img);
      });
    }
  } else {
    // Opcional: desenvuelve as imagens no desktop para voltar ao estado original
    const capas = document.querySelector('#apostilas .capas');
    if (!capas) return;

    const itens = Array.from(capas.querySelectorAll('.item'));
    itens.forEach(item => {
      const img = item.querySelector('img');
      if (img) {
        capas.insertBefore(img, item);
        capas.removeChild(item);
      }
    });
  }
}

window.addEventListener('load', wrapImagesInItems);
window.addEventListener('resize', wrapImagesInItems);