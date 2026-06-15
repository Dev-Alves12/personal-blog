// tamanho fonte
let fonte = 100;

// Modo escuro
function toggleDarkMode() {
  document.body.classList.toggle('dark');
}
// Alterar o tamanho da fonte
function alterarFonte(valor) {
  fonte += valor;
  if (fonte < 80) fonte = 80;
  if (fonte > 150) fonte = 150;
  document.body.style.fontSize = fonte + '%';
}
// validar o formulário (contato)
function validarFormulario() {
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg = document.getElementById('mensagem').value.trim();

  if (nome === '' || email === '' || msg === '') {
    alert('Preencha todos os campos!');
    return false;
  }

  alert('Mensagem enviada com sucesso!');
  return true;
}
// Menu de acessibilidade
function toggleAcessibilidade() {
    const menu = document.getElementById("menu-acessibilidade");

    if(menu.style.display === "flex"){
        menu.style.display = "none";
    }else{
        menu.style.display = "flex";
    }
}