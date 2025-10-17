/* seccion de filtro de productos destacados */
const customSelect = document.querySelector('.custom-select');
const selected = customSelect.querySelector('.selected');
const options = customSelect.querySelectorAll('.options li');

selected.addEventListener('click', () => {
  customSelect.classList.toggle('active');
});

options.forEach(option => {
  option.addEventListener('click', () => {
    selected.textContent = option.textContent;
    customSelect.classList.remove('active');
    // Aquí aplicarías el filtro:
    console.log('Seleccionado:', option.dataset.value);
  });
});

document.addEventListener('click', e => {
  if (!customSelect.contains(e.target)) {
    customSelect.classList.remove('active');
  }
});

/* seccion de donde se ven los productos destacados */
// Datos de ejemplo
