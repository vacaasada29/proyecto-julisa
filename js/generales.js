const menu = document.getElementById('menu')
const openMenu = document.getElementById('openMenu')
const closeMenu = document.getElementById('closeMenu')

openMenu.addEventListener('click', () => {
  menu.style.right = '0';
});

closeMenu.addEventListener('click', () => {
  menu.style.right = '-300px';
});

const links = menu.querySelectorAll('a');
links.forEach(link => {
  link.addEventListener('click', () => {
    menu.style.right = '-300px';
  });
});

document.addEventListener('click', e => {
  if(!menu.contains(e.target) && !openMenu.contains(e.target)) {
    menu.style.right = '-300px';
  }
});
/* fin de la seccion de navegacion */





/* seccion donde va la animacion de entrada*/
document.body.classList.add('animacion-activa');

setTimeout(() => {
  const animacion = document.querySelector('.animacion-entrada');
  animacion.classList.add('oculta');
  document.body.classList.remove('animacion-activa');
}, 1500);

document.addEventListener('click', e => {
  const customSelect = document.querySelector('.custom-select');
  if (customSelect && !customSelect.contains(e.target)) {
    customSelect.classList.remove('active');
  }
});
/* fin de la seccion de la animacuin de entrada */





/* seccion de animacion de botones */
document.querySelector('.ver-mas a').addEventListener('click', function(e) {
  e.preventDefault();
  const url = this.getAttribute('href');

  setTimeout(() => {

    window.location.href = url;
  }, 500)
});
/* fin de seccion de las animaciones de botones */





/* seccion donde va la animacion de whatsapp con position fixed */
const whatsapp = document.querySelector('#whatsapp a'); // apunta al <a>
const whatsappSpan = document.getElementById('whatsappMensaje');

let primerClick = true;

whatsapp.addEventListener('click', (e) => {
  if (primerClick) {
    e.preventDefault();
    whatsappSpan.classList.add('whatsapp');
    primerClick = false;
  } else {
    whatsappSpan.classList.remove('whatsapp');
    window.open(whatsapp.href, '_blank');
    primerClick = true;
  }
});

// 👇 Detecta clics en toda la pantalla
document.addEventListener('click', (e) => {
  // Si el clic NO fue sobre el botón ni su texto
  if (!whatsapp.contains(e.target) && !whatsappSpan.contains(e.target)) {
    whatsappSpan.classList.remove('whatsapp'); // oculta el mensaje
    primerClick = true; // resetea el estado
  }
});
/* fin de la seccion de donde va la animacion de whaatsapp */





/* inicion de la seccion de mapa */
const mapa = document.getElementById('mapa');
const contentMapa = document.getElementById('content-mapa');

contentMapa.addEventListener('click', () => {
  mapa.style.pointerEvents = 'auto';
});