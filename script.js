const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  toggle.setAttribute('aria-label', open ? 'Abrir menú' : 'Cerrar menú');
  nav.classList.toggle('open', !open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    nav.classList.remove('open');
  });
});

// Agregar el número real con código de país, solo dígitos (ej.: 54911XXXXXXXX).
const WHATSAPP_NUMBER = '';
const orderForm = document.querySelector('#order-form');
const formStatus = document.querySelector('#form-status');
const formSubmit = orderForm.querySelector('.form-submit');
const inquiryType = new URLSearchParams(window.location.search).get('tipo');
const occasionField = orderForm.elements.namedItem('ocasion');

if (inquiryType && [...occasionField.options].some((option) => option.value === inquiryType)) {
  occasionField.value = inquiryType;
}

if (WHATSAPP_NUMBER) {
  formSubmit.disabled = false;
  formSubmit.textContent = 'Preparar pedido en WhatsApp';
  formStatus.textContent = 'Al continuar, se abrirá WhatsApp con el mensaje listo para revisar y enviar.';
}

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    formStatus.textContent = 'Todavía falta configurar el número real de WhatsApp para poder enviar la consulta.';
    return;
  }

  const data = new FormData(orderForm);
  const fields = [
    ['Nombre', data.get('nombre')],
    ['Teléfono', data.get('telefono')],
    ['Correo', data.get('email')],
    ['Ocasión', occasionField.selectedOptions[0].textContent],
    ['Fecha deseada', data.get('fecha')],
    ['Porciones', data.get('porciones')],
    ['Sabores', data.get('sabor')],
    ['Detalles', data.get('detalles')],
  ].filter(([, value]) => value?.trim());
  const message = `Hola, quiero consultar por un pedido de Miel y Canela:\n${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
