const email = document.querySelector("#email");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const nascimento = document.querySelector("#nascimento");
const btnSalvar = document.querySelector("#btn-salvar");

btnSalvar.addEventListener("click", (e) => {
  e.preventDefault();

  const dados = {
    nome: nome.value,
    email: email.value,
    telefone: telefone.value,
    nascimento: nascimento.value,
  };

  if (!nome.value || !email.value || !telefone.value || !nascimento.value) {
    return console.log("Campos não pode ser vazios!");
  }

  console.log(dados);
});

nome.addEventListener("input", () => {});

email.addEventListener("input", () => {});

telefone.addEventListener("input", () => {});
