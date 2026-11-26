document.addEventListener('DOMContentLoaded', function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('billForm');
  const message = document.getElementById('formMessage');
  if (form && message) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      message.textContent = 'A consulta de facturas ainda não está disponível nesta demonstração. Contacte directamente a EPAS Namibe.';
    });
  }
});
