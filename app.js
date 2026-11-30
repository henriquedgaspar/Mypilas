var alternador = document.querySelector('.js-botao-chaveador');

if (alternador) {
  alternador.onclick = function () {
    var menu = document.querySelector('.js-menu');
    if (menu) menu.classList.toggle('menu--exibindo');
  };
}
