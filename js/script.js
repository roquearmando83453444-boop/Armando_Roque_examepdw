// ===== Guardar e ler os registos dos clientes (localStorage do navegador) =====
function lerRegistos() {
  const texto = localStorage.getItem("registos");
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

function guardarRegisto(registo) {
  const registos = lerRegistos();
  registos.push(registo);
  localStorage.setItem("registos", JSON.stringify(registos));
}

// Telefone válido: 9 dígitos (só algarismos 0 a 9), começado por 82, 83, 84, 85, 86 ou 87
function telefoneValido(texto) {
  if (texto.length !== 9) {
    return false;
  }
  for (let i = 0; i < texto.length; i++) {
    if (texto[i] < "0" || texto[i] > "9") {
      return false;
    }
  }
  if (texto[0] !== "8" || texto[1] < "2" || texto[1] > "7") {
    return false;
  }
  return true;
}

// ===== 1. Simulador de orçamento (servicos.html): evento submit =====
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

// ===== 2. Pedido de serviço do cliente (servicos.html): evento submit =====
const formPedido = document.getElementById("formPedido");
if (formPedido) {
  formPedido.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nome = document.getElementById("pNome").value.trim();
    const telefone = document.getElementById("pTelefone").value.trim();
    const servico = document.getElementById("pServico").value;
    const area = Number(document.getElementById("pArea").value);
    const mensagem = document.getElementById("resultadoPedido");

    if (nome === "") {
      mensagem.textContent = "Escreva o seu nome.";
      mensagem.style.color = "red";
    } else if (!telefoneValido(telefone)) {
      mensagem.textContent = "Telefone inválido: use 9 dígitos, começados por 82, 83, 84, 85, 86 ou 87.";
      mensagem.style.color = "red";
    } else if (servico === "") {
      mensagem.textContent = "Escolha o serviço pretendido.";
      mensagem.style.color = "red";
    } else if (area <= 0) {
      mensagem.textContent = "Indique uma área maior que zero.";
      mensagem.style.color = "red";
    } else {
      guardarRegisto({
        origem: "Pedido",
        nome: nome,
        telefone: telefone,
        servico: servico,
        detalhes: "Área: " + area + " m²",
        dataRegisto: new Date().toLocaleString("pt-PT")
      });
      mensagem.textContent = "Pedido registado, " + nome + "! Serviço: " + servico + ", " + area + " m². Entraremos em contacto pelo " + telefone + ".";
      mensagem.style.color = "green";
      formPedido.reset();
    }
  });
}

// ===== 3. Tabela de serviços (servicos.html): eventos mouseover e mouseout =====
const tabela = document.getElementById("tabelaServicos");
if (tabela) {
  tabela.addEventListener("mouseover", function () {
    tabela.style.backgroundColor = "#ffe8a3";
  });
  tabela.addEventListener("mouseout", function () {
    tabela.style.backgroundColor = "white";
  });
}

// ===== 4. Validação do formulário de contacto (contacto.html): evento submit =====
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
    } else if (!telefoneValido(telefone)) {
      erro = "Telefone inválido: use 9 dígitos, começados por 82, 83, 84, 85, 86 ou 87.";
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
      guardarRegisto({
        origem: "Contacto",
        nome: nome,
        telefone: telefone,
        servico: tipo,
        detalhes: "Email: " + email + " | Data prevista: " + data + " | Mensagem: " + mensagem,
        dataRegisto: new Date().toLocaleString("pt-PT")
      });
      alert("Pedido enviado com sucesso!");
    }
  });
}

// ===== 5. Painel administrativo (admin.html) =====
// Mostra os registos na tabela
function mostrarRegistos() {
  const corpo = document.getElementById("corpoRegistos");
  const registos = lerRegistos();
  corpo.textContent = "";   // limpa a tabela

  for (let i = 0; i < registos.length; i++) {
    const r = registos[i];
    const linha = document.createElement("tr");
    const campos = [i + 1, r.dataRegisto, r.origem, r.nome, r.telefone, r.servico, r.detalhes];

    for (let j = 0; j < campos.length; j++) {
      const celula = document.createElement("td");
      celula.textContent = campos[j];   // textContent: não interpreta HTML
      linha.appendChild(celula);
    }

    const celulaBotao = document.createElement("td");
    const botao = document.createElement("button");
    botao.textContent = "Eliminar";
    botao.addEventListener("click", function () {   // evento click
      registos.splice(i, 1);
      localStorage.setItem("registos", JSON.stringify(registos));
      mostrarRegistos();
    });
    celulaBotao.appendChild(botao);
    linha.appendChild(celulaBotao);
    corpo.appendChild(linha);
  }

  document.getElementById("total").textContent = "Total de registos: " + registos.length;
  if (registos.length === 0) {
    document.getElementById("semRegistos").style.display = "block";
  } else {
    document.getElementById("semRegistos").style.display = "none";
  }
}

const formLogin = document.getElementById("formLogin");
if (formLogin) {
  // Entrar (utilizador: admin | senha: 1234)
  formLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const utilizador = document.getElementById("utilizador").value.trim();
    const senha = document.getElementById("senha").value;

    if (utilizador === "admin" && senha === "1234") {
      document.getElementById("login").style.display = "none";
      document.getElementById("painel").style.display = "block";
      document.getElementById("erroLogin").textContent = "";
      mostrarRegistos();
    } else {
      document.getElementById("erroLogin").textContent = "Utilizador ou senha incorretos.";
    }
  });

  // Sair
  document.getElementById("btnSair").addEventListener("click", function () {
    document.getElementById("painel").style.display = "none";
    document.getElementById("login").style.display = "flex";
    formLogin.reset();
  });

  // Eliminar todos os registos
  document.getElementById("btnLimpar").addEventListener("click", function () {
    if (confirm("Eliminar todos os registos?")) {
      localStorage.removeItem("registos");
      mostrarRegistos();
    }
  });
}
