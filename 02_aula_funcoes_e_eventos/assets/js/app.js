const email = Document.querySelector("#email");
const nome = Document.querySelector("#nome");
const telefone = Document.querySelector("#telefone");
const data_de_nascimento = Document.querySelector("#data-de-nascimento");
const btnSalvar = Document.querySelector("#btn_Salvar");


const nomeValor = nome.value
const emailValor = email.value
const telefoneValor = telefone.value
const btnSalvarValor = btn_Salvar.value

btn_Salvar.addEventlistenear("click", (e) =>{
  console.log(btn_SalvarValor);
  e.preventDefault(e);
});

email.addEventlistenear("input", () => {
    console.log(emailValor)
   
})
nome.addEventlistenear("input", () => {
    console.log(nomeValor)
    
})
telefone.addEventlistenear("input", () => {
    console.log(telefoneValor)
    
})
