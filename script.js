// ===== BOTÃO VOLTAR AO TOPO =====

// pega o botão pelo id e guarda numa variável
const botaoTopo = document.getElementById("botao-topo");

// toda vez q rola a pág, roda isso
window.addEventListener("scroll", function () {
  // rolou + de 400px? mostra o botão
  if (window.scrollY > 400) {
    botaoTopo.classList.add("visivel");
  } else {
    // tá lá em cima, esconde
    botaoTopo.classList.remove("visivel");
  }
});

// clicou no botão = sobe suave até o topo
botaoTopo.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ===== CALCULADORA: QUAL A FASE DO MEU BEBÉ? =====

const campoIdade = document.getElementById("idade-bebe");
const botaoFase = document.getElementById("botao-fase");
const resultadoFase = document.getElementById("resultado-fase");

// clicou em "Descobrir" = roda isso
botaoFase.addEventListener("click", function () {
  // .value = o que foi digitado (vem como texto)
  // Number() transforma o texto em número, pra poder comparar
  const meses = Number(campoIdade.value);

  // let = variável que pode mudar de valor (const não pode)
  let mensagem;
  // id do cartão que vai brilhar; "" (vazio) = nenhum
  let idCartao = "";

  // campo vazio ou número fora de 0 a 36? pede de novo
  if (campoIdade.value === "" || meses < 0 || meses > 36) {
    mensagem = "Escreva uma idade entre 0 e 36 meses.";
  } else if (meses < 6) {
    mensagem = "0 a 6 meses: fase de descobrir as mãos, os rostos e os sons. 🤲";
    idCartao = "fase-1";
  } else if (meses < 12) {
    mensagem = "6 a 12 meses: fase de rastejar, gatinhar e explorar objetos. 🧸";
    idCartao = "fase-2";
  } else if (meses < 24) {
    mensagem = "1 a 2 anos: fase dos primeiros passos e de querer participar em tudo. 👣";
    idCartao = "fase-3";
  } else {
    mensagem = "2 a 3 anos: fase de falar muito e de querer fazer tudo sozinho. 💬";
    idCartao = "fase-4";
  }

  // escreve a mensagem dentro do parágrafo vazio
  resultadoFase.textContent = mensagem;

  // apaga o brilho de antes (se algum cartão já estava a brilhar)
  // querySelector = procura o 1º elemento que tem essa classe
  const cartaoAntigo = document.querySelector(".fase-destaque");
  if (cartaoAntigo) {
    cartaoAntigo.classList.remove("fase-destaque");
  }

  // acende o cartão novo (se a idade era válida)
  if (idCartao !== "") {
    document.getElementById(idCartao).classList.add("fase-destaque");
  }
});

// carregou numa tecla dentro do campo = roda isso
// event = informações sobre o que aconteceu (por exemplo, qual tecla foi)
campoIdade.addEventListener("keydown", function (event) {
  // foi o Enter? finge um clique no botão, e o código de cima faz o resto
  if (event.key === "Enter") {
    botaoFase.click();
  }
});
