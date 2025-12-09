// --------------------- CADASTRO ---------------------------
function cadastrar(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
    const confirma = document.getElementById("confirma").value;

    if (senha !== confirma) {
        alert("As senhas não coincidem!");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.find(u => u.email === email)) {
        alert("Este e-mail já está cadastrado!");
        return;
    }

    usuarios.push({ nome, email, senha });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Cadastro realizado com sucesso!");
    window.location.href = "login.html";
}


// --------------------- LOGIN ---------------------------
function login(event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const senha = document.getElementById("loginSenha").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuario = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuario) {
        alert("Credenciais inválidas!");
        return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    window.location.href = "dashboard.html";
}


// --------------------- LOGOUT ---------------------------
function logout() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
}


// --------------------- ENTRADA DE VEÍCULOS ---------------------------
function registrarEntrada(event) {
    event.preventDefault();

    const placa = document.getElementById("placa").value.toUpperCase();
    const modelo = document.getElementById("modelo").value;

    let vagas = JSON.parse(localStorage.getItem("vagas")) || [];

    vagas.push({
        placa,
        modelo,
        entrada: new Date().toLocaleString()
    });

    localStorage.setItem("vagas", JSON.stringify(vagas));

    alert("Entrada registrada!");
    carregarTabela();
}


// --------------------- CARREGAR TABELA ---------------------------
function carregarTabela() {
    if (!document.getElementById("tabelaVagas")) return;

    const tabela = document.querySelector("#tabelaVagas tbody");
    tabela.innerHTML = "";

    let vagas = JSON.parse(localStorage.getItem("vagas")) || [];

    vagas.forEach((v, index) => {
        tabela.innerHTML += `
            <tr>
                <td>${v.placa}</td>
                <td>${v.modelo}</td>
                <td>${v.entrada}</td>
                <td><button class="btn" onclick="registrarSaida(${index})">Registrar Saída</button></td>
            </tr>
        `;
    });
}


// --------------------- REGISTRAR SAÍDA ---------------------------
function registrarSaida(i) {
    let vagas = JSON.parse(localStorage.getItem("vagas")) || [];

    let v = vagas[i];

    let saida = new Date();
    let entrada = new Date(v.entrada);

    let tempo = Math.ceil((saida - entrada) / 1000 / 60); // minutos
    let valor = (tempo * 0.20).toFixed(2); // R$0,20 por minuto

    alert(`Veículo: ${v.placa}\nTempo: ${tempo} min\nValor a pagar: R$ ${valor}`);

    vagas.splice(i, 1);
    localStorage.setItem("vagas", JSON.stringify(vagas));

    carregarTabela();
}

window.onload = carregarTabela;
