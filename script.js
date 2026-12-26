// 1. Menu no telemóvel
const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});
menu.addEventListener("click", () => {
  menu.classList.remove("aberto");
  btnMenu.setAttribute("aria-expanded", false);
});

// 2. Mudar a cor néon
const cores = ["#00e5ff", "#4d7cff", "#ff2e4d", "#ffffff"];
let posicao = 0;

document.getElementById("btnCor").addEventListener("click", () => {
  posicao = (posicao + 1) % cores.length;
  document.documentElement.style.setProperty("--neon", cores[posicao]);
});

// 3. Formulário
document.getElementById("form").addEventListener("submit", (evento) => {
  evento.preventDefault(); // não recarrega a página
  const nome = document.getElementById("nome").value.trim();
  document.getElementById("resposta").textContent =
    nome ? `Olá, ${nome}! O seu JavaScript está a funcionar.` : "Escreva o seu nome primeiro.";
});
