const email = document.querySelector("#email");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const nascimento = document.querySelector("#nascimento");
const btnSalvar = document.querySelector("#btn-salvar");

const db_dados = localStorage.getItem("Clientes")
  ? JSON.parse(localStorage.getItem("Clientes"))
  : [];

btnSalvar.addEventListener("click", (e) => {
  e.preventDefault();

  if (!nome.value || !email.value || !telefone.value || !nascimento.value) {
    return console.log("Campos não pode ser vazios!");
  }

  if (!nome.value || !email.value || !telefone.value || !nascimento.value) {
    return console.log("Campos não pode ser vazios!");
  }

  const dados = {
    nome: nome.value,
    email: email.value,
    telefone: telefone.value,
    nascimento: nascimento.value,
  };

  db_dados.push(dados);
  localStorage.setItem("Clientes", JSON.stringify(db_dados));

  nome.value = "";
  email.value = "";
  telefone.value = "";
  nascimento.value = "";
});

nome.addEventListener("input", () => {
  if (nome.value.length < 3) {
    return console.log("Nome precisa no minimo 3 caracteres");
  }
});

email.addEventListener("input", () => {});

telefone.addEventListener("input", () => {});
