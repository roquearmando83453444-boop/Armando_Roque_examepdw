// 1. Simulador de orçamento (servicos.html): evento submit
const formOrcamento = document.getElementById("formOrcamento");
if (formOrcamento) {
  formOrcamento.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const preco = Number(document.getElementById("servico").value);
    const area = Number(document.getElementById("area").value);
    const resultado = document.getElementById("resultado");

    if (preco === 0) {
      resultado.textContent = "Escolha um serviço.";
      resultado.style.color = "red";
    } else if (area <= 0) {
      resultado.textContent = "Indique uma área maior que zero.";
      resultado.style.color = "red";
    } else {
      resultado.textContent = "Total estimado: " + preco * area + " MT";
      resultado.style.color = "green";
    }
  });
}

// 2. Tabela (servicos.html): eventos mouseover e mouseout
const tabela = document.getElementById("tabelaServicos");
if (tabela) {
  tabela.addEventListener("mouseover", function () {
    tabela.style.backgroundColor = "#ffe8a3";
  });
  tabela.addEventListener("mouseout", function () {
    tabela.style.backgroundColor = "white";
  });
}

// 3. Validação do formulário de contacto (contacto.html): evento submit
const formContacto = document.getElementById("formContacto");
if (formContacto) {
  formContacto.addEventListener("submit", function (evento) {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const tipo = document.getElementById("tipo").value;
    const data = document.getElementById("data").value;
    const mensagem = document.getElementById("mensagem").value.trim();
    let erro = "";

    if (nome === "") {
      erro = "Escreva o seu nome.";
    } else if (email === "" || !email.includes("@") || !email.includes(".")) {
      erro = "Escreva um email válido.";
    } else if (telefone.length !== 9 || isNaN(Number(telefone))) {
      erro = "O telefone deve ter 9 dígitos.";
    } else if (tipo === "") {
      erro = "Escolha o tipo de obra.";
    } else if (data === "") {
      erro = "Escolha a data.";
    } else if (mensagem === "") {
      erro = "Escreva uma mensagem.";
    }

    if (erro !== "") {
      evento.preventDefault();   // só quando há erros
      document.getElementById("erro").textContent = erro;
    } else {
      alert("Pedido enviado com sucesso!");
    }
  });
}
