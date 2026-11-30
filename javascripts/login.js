document.addEventListener('DOMContentLoaded', function () {
  var formulario = document.querySelector('#form-login');
  var mensagem = document.querySelector('#mensagem-login');

  formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    mensagem.textContent = 'Demonstração: formulário validado. Redirecionando para o painel...';
    window.location.href = 'painel.html';
  });
});
