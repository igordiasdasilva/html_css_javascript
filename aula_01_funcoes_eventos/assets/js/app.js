const campo_input = document.querySelector("#campo-input");
const btn_Enviar = document.querySelector("#btn-enviar");
const Form_Simples = document.querySelector("#form-simples");
const resultado = document.querySelector("#resultado");

/*
Enventos:

click, focus, input, change,
focusin, focusout, keyup,
keydown
*/

function mostrar_mensagem(valorInput){
  const msg = `
    Nome do Cliente é: ${valorInput}
  `;

  return resultado.innerHTML = msg;
}

btn_Enviar.addEventListener("click", (e) => {
  e.preventDefault();
  const campo_input_valor = campo_input.value;
  // innerHTNL => Coloca informação no html;
  // resultado.innerHTML = campo_input_valor;
  mostrar_mensagem(campo_input_valor);
});