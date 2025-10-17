const productos = [
  { nombre: 'Aceite Primor', vendidos: 120,precio: 10.99, img: './img/mas vendido 01.jpg' },
  { nombre: 'Arroz Costeño', vendidos: 200,precio:15.99, img: './img/mas vendido 02.webp' },
  { nombre: 'Azúcar Rubia', vendidos: 90,precio:20.99, img: './img/mas vendido 03.webp' },
  { nombre: 'Galletas Oreo', vendidos: 150,precio:25.99, img: './img/mas vendido 04.jpeg' },
  { nombre: 'Leche Gloria', vendidos: 180,precio:30.99, img: './img/mas vendido 05.jpeg' },
  { nombre: 'Atún Real', vendidos: 70,precio:35.99, img: './img/mas vendido 06.jpg' },
  { nombre: 'Fideos Don Vittorio', vendidos: 140,precio:40.99, img: './img/mas vendido 07.jpg' },
  { nombre: 'Mermelada Fanny', vendidos: 110,precio:45.99, img: './img/mas vendido 08.webp' },
];

// Referencias
const contenedor = document.querySelector('.destacados-productos');

// Función para mostrar los productos
function mostrarProductos(lista) {
  contenedor.innerHTML = ''; // limpia los productos anteriores
  lista.forEach(p => {
    const div = document.createElement('div');
    div.classList.add('producto');
    div.innerHTML = `
      <img id="destacado-img" src="${p.img}" alt="${p.nombre}">
      <p>${p.nombre}</p>
      <p>S/ ${p.precio}</p>
    `;
    contenedor.appendChild(div);
  });
}

// Mostrar productos por defecto (Recomendados)
mostrarProductos(productos);

// Abrir/cerrar el filtro
selected.addEventListener('click', () => {
  customSelect.classList.toggle('open');
});

// Cuando se selecciona una opción
options.forEach(option => {
  option.addEventListener('click', () => {
    selected.textContent = option.textContent;
    customSelect.classList.remove('open');

    let listaOrdenada = [...productos];

    switch (option.dataset.value) {
      case 'az':
        listaOrdenada.sort((a, b) => a.nombre.localeCompare(b.nombre));
        break;
      case 'za':
        listaOrdenada.sort((a, b) => b.nombre.localeCompare(a.nombre));
        break;
      case 'mas':
        listaOrdenada.sort((a, b) => b.vendidos - a.vendidos);
        break;
      case 'menos':
        listaOrdenada.sort((a, b) => a.vendidos - b.vendidos);
        break;
      case 'precioAsc':
        listaOrdenada.sort((a, b) => a.precio - b.precio);
        break;
      case 'precioDes':
        listaOrdenada.sort((a, b) => b.precio - a.precio);
        break;
      case 'recomendados':
        listaOrdenada = productos; // vuelve al orden original
        break;
    }

    mostrarProductos(listaOrdenada);
  });
});

// Cerrar el menú al hacer clic fuera
document.addEventListener('click', e => {
  if (!customSelect.contains(e.target)) {
    customSelect.classList.remove('open');
  }
});
